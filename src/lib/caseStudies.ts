import type { CaseStudy as CaseStudyDoc } from '@/payload-types'

export type CaseStudy = {
  id: string
  title: string
  sector: string
  role: string
  period: string
  location: string
  client: string
  challenge: string
  approach: string
  outputs: string[]
  outcome: string
  limitations: string
}

const toCaseStudy = (d: CaseStudyDoc): CaseStudy => ({
  id: String(d.id),
  title: d.title,
  sector: d.sector,
  role: d.role,
  period: d.period,
  location: d.location,
  client: d.client,
  challenge: d.challenge,
  approach: d.approach,
  outputs: (d.outputs ?? []).map((o) => o.item),
  outcome: d.outcome,
  limitations: d.limitations,
})

/** Published case studies in order. Returns [] if the CMS is unreachable. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ])
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'case-studies',
      where: { published: { equals: true } },
      sort: 'order',
      depth: 0,
      pagination: false,
    })
    return res.docs.map(toCaseStudy)
  } catch (err) {
    console.error('[case-studies] Could not load case studies from Payload:', err)
    return []
  }
}
