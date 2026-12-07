import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { z } from 'zod'
import configPromise from '@payload-config'
import { sendEmail } from '@/lib/email/mailer'
import { checkRateLimit } from '@/lib/rateLimit'

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  organisation: z.string().min(1, 'Please enter your organisation.'),
  phone: z.string().optional(),
  enquiryType: z.enum([
    'consulting',
    'research',
    'training',
    'me',
    'journal',
    'media',
    'partnership',
    'other',
  ]),
  subject: z.string().min(2, 'Please enter a subject.'),
  message: z.string().min(10, 'Please enter a message (at least 10 characters).'),
  consent: z.literal(true, {
    message: 'Consent to be contacted is required.',
  }),
  website: z.string().optional(), // honeypot
  captchaToken: z.string().optional(),
})

async function verifyCaptchaIfConfigured(token?: string): Promise<boolean> {
  if (process.env.TURNSTILE_SECRET_KEY) {
    if (!token) return false
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
      }),
    })
    const data = (await res.json()) as { success?: boolean }
    return Boolean(data.success)
  }

  if (process.env.HCAPTCHA_SECRET_KEY) {
    if (!token) return false
    const res = await fetch('https://hcaptcha.com/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.HCAPTCHA_SECRET_KEY,
        response: token,
      }),
    })
    const data = (await res.json()) as { success?: boolean }
    return Boolean(data.success)
  }

  return true
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!checkRateLimit(`contact:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute before trying again.' },
      { status: 429 },
    )
  }

  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Please check your form fields.' },
        { status: 400 },
      )
    }

    // Honeypot check
    if (parsed.data.website) {
      return NextResponse.json({
        message:
          'Thank you for contacting SPM Professionals. Your message has been received. A member of the relevant team will review your enquiry and respond using the contact details you provided.',
      })
    }

    const captchaOk = await verifyCaptchaIfConfigured(parsed.data.captchaToken)
    if (!captchaOk) {
      return NextResponse.json(
        { error: 'Bot verification failed. Please complete the verification and try again.' },
        { status: 400 },
      )
    }

    const payload = await getPayload({ config: configPromise })

    // Resolve recipient(s) from enquiry-routing global
    const routing = (await payload.findGlobal({
      slug: 'enquiry-routing' as never,
      overrideAccess: true,
    })) as {
      defaultRecipients?: string
      routes?: Array<{ enquiryType: string; recipients: string }>
    }

    const matchedRoute = routing?.routes?.find((r) => r.enquiryType === parsed.data.enquiryType)
    const recipientString =
      matchedRoute?.recipients ||
      routing?.defaultRecipients ||
      process.env.SMTP_FROM ||
      'enquiries@spmprofessionals.org'

    const recipients = recipientString
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    // Find seeded Contact form (or any first form) to attach submission
    const formsRes = await payload.find({
      collection: 'forms',
      where: { title: { equals: 'Contact Enquiry Form' } },
      limit: 1,
      overrideAccess: true,
    })
    const formId = formsRes.docs?.[0]?.id

    if (formId) {
      await payload.create({
        collection: 'form-submissions',
        overrideAccess: true,
        data: {
          form: formId,
          submissionData: [
            { field: 'name', value: parsed.data.name },
            { field: 'email', value: parsed.data.email },
            { field: 'organisation', value: parsed.data.organisation },
            { field: 'phone', value: parsed.data.phone || '' },
            { field: 'enquiryType', value: parsed.data.enquiryType },
            { field: 'subject', value: parsed.data.subject },
            { field: 'message', value: parsed.data.message },
            { field: 'consent', value: 'true' },
          ],
        },
      })
    }

    // Send email notification (must succeed before returning success)
    await sendEmail({
      to: recipients,
      replyTo: parsed.data.email,
      subject: `[SPM Enquiry - ${parsed.data.enquiryType}] ${parsed.data.subject}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Organisation: ${parsed.data.organisation}`,
        `Telephone: ${parsed.data.phone || 'Not provided'}`,
        `Enquiry Type: ${parsed.data.enquiryType}`,
        `Subject: ${parsed.data.subject}`,
        '',
        'Message:',
        parsed.data.message,
      ].join('\n'),
    })

    return NextResponse.json({
      message:
        'Thank you for contacting SPM Professionals. Your message has been received. A member of the relevant team will review your enquiry and respond using the contact details you provided.',
    })
  } catch (err) {
    console.error('Contact submission error:', err)
    return NextResponse.json(
      { error: 'Unable to send your enquiry right now. Please try again later.' },
      { status: 500 },
    )
  }
}
