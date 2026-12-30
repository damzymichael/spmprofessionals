import type { JobCategory, Vacancy as VacancyDoc } from '@/payload-types'

export type Vacancy = {
  id: string
  slug: string
  title: string
  category: string
  type: string
  locations: string[]
  workMode: string
  /** e.g. "₦1,200,000 – ₦1,800,000 per year". Empty when HR left it blank. */
  salary: string
  department: string
  startDate: string
  reportsTo: string
  /** YYYY-MM-DD, or null when open until filled. */
  deadline: string | null
  isOpen: boolean
  summary: string
  description: string[]
  responsibilities: string[]
  requirements: string[]
  desirable: string[]
  /** Set when applications go through a Google Form instead of the website form. */
  googleFormUrl: string | null
}

export type OpportunityCategory = { id: string; title: string; description: string; icon: string }

/** Today's date in Nigeria as YYYY-MM-DD, so jobs close at midnight Lagos time wherever the server runs. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos' }).format(new Date())

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

function formatSalary(min?: number | null, max?: number | null) {
  if (!min) return ''
  return `${naira(min)}${max && max > min ? ` – ${naira(max)}` : ''} per year`
}

const split = (text: string | null | undefined, separator: RegExp) =>
  (text ?? '')
    .split(separator)
    .map((s) => s.trim())
    .filter(Boolean)

const bullets = (text?: string | null) => split(text, /\r?\n/).map((s) => s.replace(/^[-•*]\s+/, ''))

function toVacancy(d: VacancyDoc): Vacancy {
  const deadline = d.deadline ? d.deadline.slice(0, 10) : null
  return {
    id: String(d.id),
    slug: d.slug ?? '',
    title: d.title,
    category: d.category && typeof d.category === 'object' ? d.category.title : '',
    type: d.employmentType,
    locations: d.locations,
    workMode: d.workMode,
    salary: formatSalary(d.salaryMin, d.salaryMax),
    department: d.department ?? '',
    startDate: d.startDate ?? '',
    reportsTo: d.reportsTo ?? '',
    deadline,
    isOpen: !deadline || deadline >= today(),
    summary: d.summary,
    description: split(d.description, /\r?\n\s*\r?\n/),
    responsibilities: bullets(d.responsibilities),
    requirements: bullets(d.requirements),
    desirable: bullets(d.desirable),
    googleFormUrl: d.applicationMethod === 'google-form' ? (d.googleFormUrl ?? null) : null,
  }
}

async function client() {
  // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')])
  return getPayload({ config })
}

/** Published jobs still accepting applications, newest first. Returns [] if the CMS is unreachable. */
export async function getOpenVacancies({ announced = false } = {}): Promise<Vacancy[]> {
  try {
    const payload = await client()
    const res = await payload.find({
      collection: 'vacancies',
      where: { published: { equals: true }, ...(announced && { announce: { equals: true } }) },
      sort: '-createdAt',
      depth: 1,
      pagination: false,
    })
    return res.docs.map(toVacancy).filter((v) => v.isOpen && v.slug)
  } catch (err) {
    console.error('[careers] Could not load jobs from Payload:', err)
    return []
  }
}

/** One published job, open or closed. Throws if the CMS is unreachable, so an outage is never cached as a 404. */
export async function getVacancy(slug: string): Promise<Vacancy | null> {
  const payload = await client()
  const res = await payload.find({
    collection: 'vacancies',
    where: { slug: { equals: slug }, published: { equals: true } },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ? toVacancy(res.docs[0]) : null
}

export async function getOpportunityCategories(): Promise<OpportunityCategory[]> {
  try {
    const payload = await client()
    const res = await payload.find({ collection: 'job-categories', sort: 'order', depth: 0, pagination: false })
    return res.docs.map((c: JobCategory) => ({ id: String(c.id), title: c.title, description: c.description, icon: c.icon }))
  } catch (err) {
    console.error('[careers] Could not load job categories from Payload:', err)
    return []
  }
}

export const formatDeadline = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  })

/** Short location line for lists, e.g. "Osogbo, Owerri, Asaba +9 more". */
export const shortLocations = (locations: string[]) =>
  locations.length > 4 ? `${locations.slice(0, 3).join(', ')} +${locations.length - 3} more` : locations.join(', ')
