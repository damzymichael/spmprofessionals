import { partnerRelationships } from '@/collections/Partners'
import type { Media, Partner as PartnerDoc } from '@/payload-types'
import type { Where } from 'payload'

export type Partner = {
  id: string
  name: string
  website: string | null
  logo: { url: string; alt: string } | null
  /** Display label, e.g. "Research collaborator". */
  relationship: string | null
  description: string | null
  period: string | null
}

const relationshipLabel = (value?: string | null) =>
  partnerRelationships.find((r) => r.value === value)?.label ?? null

const toPartner = (d: PartnerDoc): Partner => {
  const logo = typeof d.logo === 'object' && d.logo ? (d.logo as Media) : null
  return {
    id: String(d.id),
    name: d.name,
    website: d.website || null,
    logo: logo?.url ? { url: logo.url, alt: logo.alt || d.name } : null,
    relationship: relationshipLabel(d.relationship),
    description: d.description || null,
    period: d.period || null,
  }
}

/**
 * Published partners in the order they were added. `placement` picks those shown
 * in the home page logo strip or on the About page. Returns [] if the CMS is unreachable.
 */
export async function getPartners(placement: 'home' | 'about'): Promise<Partner[]> {
  try {
    // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ])
    const payload = await getPayload({ config })
    const where: Where = {
      and: [
        { published: { equals: true } },
        { [placement === 'home' ? 'showOnHome' : 'showOnAbout']: { equals: true } },
      ],
    }
    const res = await payload.find({
      collection: 'partners',
      where,
      sort: 'createdAt',
      depth: 1,
      pagination: false,
    })
    return res.docs.map(toPartner)
  } catch (err) {
    console.error('[partners] Could not load partners from Payload:', err)
    return []
  }
}
