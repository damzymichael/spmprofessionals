import type { Leadership as LeadershipDoc, Media } from '@/payload-types'

export type TeamMember = {
  id: string
  name: string
  title: string
  linkedin: string | null
  photo: { url: string; alt: string }
  /** Paragraphs; the first is the summary shown on the card. */
  bio: string[]
  expertise: string[]
}

const toMember = (d: LeadershipDoc): TeamMember | null => {
  const photo = typeof d.photo === 'object' && d.photo ? (d.photo as Media) : null
  if (!photo?.url) return null
  return {
    id: String(d.id),
    name: d.name,
    title: d.title,
    linkedin: d.linkedin || null,
    photo: { url: photo.url, alt: photo.alt || d.name },
    bio: d.bio
      .split(/\r?\n\s*\r?\n/)
      .map((p) => p.replace(/\s*\r?\n\s*/g, ' ').trim())
      .filter(Boolean),
    expertise: (d.expertise ?? []).map((e) => e.area).filter(Boolean),
  }
}

/** Published leadership profiles in the order they were added. Returns [] if the CMS is unreachable. */
export async function getLeadership(): Promise<TeamMember[]> {
  try {
    // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ])
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'leadership',
      where: { published: { equals: true } },
      sort: 'createdAt',
      depth: 1,
      pagination: false,
    })
    return res.docs.map(toMember).filter((m): m is TeamMember => m !== null)
  } catch (err) {
    console.error('[leadership] Could not load leadership from Payload:', err)
    return []
  }
}
