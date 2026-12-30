import config from '@payload-config'
import { getPayload } from 'payload'
import { z } from 'zod'

import { MAX_UPLOAD_BYTES, UPLOAD_TOO_LARGE } from '@/content/careerUploads'
import { isMailConfigured, sendApplicantConfirmation, sendApplicationToHr } from '@/lib/careerEmails'
import { getVacancy } from '@/lib/vacancies'

export const maxDuration = 60

const GENERAL = 'General application'
/** Stops the form being used to flood someone else's inbox with confirmations. */
const MAX_PER_EMAIL_PER_DAY = 5

const line = (max: number) => z.string().trim().max(max).transform((s) => s.replace(/\s+/g, ' '))

const schema = z.object({
  vacancy: line(200),
  name: line(120).pipe(z.string().min(1)),
  email: z.string().trim().toLowerCase().max(200).pipe(z.email()),
  telephone: line(40).pipe(z.string().min(1)),
  link: line(300),
  areaOfInterest: line(200),
  preferredLocation: line(120),
  message: z.string().trim().max(5000),
  consent: z.literal('yes'),
})

const fail = (error: string, status: number) => Response.json({ error }, { status })

/** File signatures, so a renamed file is not passed on to HR as a CV. */
const SIGNATURES: Record<string, string> = { pdf: '25504446', docx: '504b0304', doc: 'd0cf11e0' }

async function readFile(file: File) {
  const content = Buffer.from(await file.arrayBuffer())
  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!SIGNATURES[extension] || content.subarray(0, 4).toString('hex') !== SIGNATURES[extension]) return null
  return { filename: file.name.replace(/[^\w.() -]/g, '_').slice(-120), content }
}

export async function POST(request: Request) {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_UPLOAD_BYTES + 100_000) return fail(UPLOAD_TOO_LARGE, 413)

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return fail('Your application could not be read. Please try again.', 400)
  }
  if (form.get('_gotcha')) return Response.json({ ok: true }) // honeypot

  const text = (key: string) => {
    const value = form.get(key)
    return typeof value === 'string' ? value : ''
  }
  const parsed = schema.safeParse({
    vacancy: text('vacancy'),
    name: text('name'),
    email: text('email'),
    telephone: text('telephone'),
    link: text('linkedin'),
    areaOfInterest: text('area_of_interest'),
    preferredLocation: text('preferred_location'),
    message: text('message'),
    consent: text('consent'),
  })
  if (!parsed.success) return fail('Please check the form and try again.', 400)
  const data = parsed.data

  const isUpload = (f: FormDataEntryValue | null): f is File => f instanceof File && f.size > 0
  const cv = form.get('cv')
  if (!isUpload(cv)) return fail('Please attach your CV.', 400)
  const uploads = [cv, form.get('documents')].filter(isUpload)
  if (uploads.reduce((sum, f) => sum + f.size, 0) > MAX_UPLOAD_BYTES) return fail(UPLOAD_TOO_LARGE, 413)
  const files = await Promise.all(uploads.map(readFile))
  const attachments = files.filter((f) => f !== null)
  if (attachments.length !== files.length) return fail('Files must be PDF or Word documents.', 400)

  try {
    const vacancy = data.vacancy ? await getVacancy(data.vacancy) : null
    if (data.vacancy && (!vacancy?.isOpen || vacancy.googleFormUrl)) {
      return fail('This job is no longer accepting applications here.', 410)
    }
    if (vacancy && vacancy.locations.length > 1 && !vacancy.locations.includes(data.preferredLocation)) {
      return fail('Please choose your preferred location.', 400)
    }
    if (!isMailConfigured()) {
      console.error('[careers] GMAIL_USER and GMAIL_APP_PASSWORD are not set, so applications cannot be received.')
      return fail('Online applications are not available right now. Please email us your CV instead.', 503)
    }

    const payload = await getPayload({ config })
    const { totalDocs } = await payload.count({
      collection: 'job-applications',
      where: {
        email: { equals: data.email },
        createdAt: { greater_than: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
      },
    })
    if (totalDocs >= MAX_PER_EMAIL_PER_DAY) {
      return fail('You have sent several applications today. Please try again tomorrow.', 429)
    }

    const position = vacancy?.title ?? GENERAL
    const preferredLocation = vacancy ? data.preferredLocation || vacancy.locations[0] || '' : ''

    // The email carries the only copy of the CV, so the application counts only once it is sent.
    await sendApplicationToHr({
      position,
      name: data.name,
      email: data.email,
      details: [
        ['Name', data.name],
        ['Email', data.email],
        ['Telephone', data.telephone],
        ['Preferred location', preferredLocation],
        ['LinkedIn or portfolio', data.link],
        ['Area of interest', data.areaOfInterest],
      ],
      message: data.message,
      attachments,
    })

    // HR already has the application: from here, a failure must not ask the applicant to send it again.
    const results = await Promise.allSettled([
      payload.create({
        collection: 'job-applications',
        data: {
          position,
          preferredLocation,
          name: data.name,
          email: data.email,
          telephone: data.telephone,
          link: data.link,
          areaOfInterest: data.areaOfInterest,
          message: data.message,
          files: attachments.map((a) => a.filename),
          vacancy: vacancy?.id,
          status: 'new',
        },
      }),
      sendApplicantConfirmation({ name: data.name, email: data.email, position, general: !vacancy }),
    ])
    for (const r of results) if (r.status === 'rejected') console.error('[careers] After sending to HR:', r.reason)

    return Response.json({ ok: true })
  } catch (err) {
    console.error('[careers] Application failed:', err)
    return fail('Your application could not be sent. Please try again later.', 502)
  }
}
