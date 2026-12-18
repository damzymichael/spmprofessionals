import type { Media, Testimonial as TestimonialDoc } from '@/payload-types'
import type { Where } from 'payload'

export type Testimonial = {
  id: string
  name: string
  /** Role and organisation, ready to display. */
  role: string
  quote: string
  rating: number | null
  photo: { url: string; alt: string } | null
}

const toTestimonial = (d: TestimonialDoc): Testimonial => {
  const photo = typeof d.photo === 'object' && d.photo ? (d.photo as Media) : null
  return {
    id: String(d.id),
    name: d.name,
    role: [d.role, d.organisation].filter(Boolean).join(', '),
    quote: d.quote,
    rating: typeof d.rating === 'number' ? d.rating : null,
    photo: photo?.url ? { url: photo.url, alt: photo.alt || d.name } : null,
  }
}

/** Published testimonials in order; `home` limits to the three shown on the home page. Returns [] if the CMS is unreachable. */
export async function getTestimonials({ home = false }: { home?: boolean } = {}): Promise<Testimonial[]> {
  try {
    // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
    const [{ getPayload }, { default: config }] = await Promise.all([
      import('payload'),
      import('@payload-config'),
    ])
    const payload = await getPayload({ config })
    const where: Where = home
      ? { and: [{ published: { equals: true } }, { showOnHome: { equals: true } }] }
      : { published: { equals: true } }
    const res = await payload.find({
      collection: 'testimonials',
      where,
      sort: 'order',
      depth: 1,
      ...(home ? { limit: 3 } : { pagination: false }),
    })
    return res.docs.map(toTestimonial)
  } catch (err) {
    console.error('[testimonials] Could not load testimonials from Payload:', err)
    return []
  }
}
