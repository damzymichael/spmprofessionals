import type { InsightArticle } from '@/content/insights'
import type { Insight } from '@/payload-types'
import type { Where } from 'payload'

const toArticle = (d: Insight): InsightArticle => ({
  slug: d.slug,
  category: d.category,
  title: d.title,
  standfirst: d.standfirst,
  author: d.author,
  role: d.role,
  // Stored as a full ISO timestamp; the site works with YYYY-MM-DD.
  date: d.date.slice(0, 10),
  readingTime: d.readingTime,
  content: d.content as unknown as InsightArticle['content'],
  featured: Boolean(d.featured),
})

async function payloadClient() {
  // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
}

/** Published articles, newest first. Returns [] if the CMS is unreachable. */
export async function getInsights({
  category,
  limit,
}: { category?: string; limit?: number } = {}): Promise<InsightArticle[]> {
  try {
    const payload = await payloadClient()
    const where: Where = category
      ? { and: [{ published: { equals: true } }, { category: { equals: category } }] }
      : { published: { equals: true } }
    const res = await payload.find({
      collection: 'insights',
      where,
      sort: '-date',
      depth: 0,
      ...(limit ? { limit } : { pagination: false }),
    })
    return res.docs.map(toArticle)
  } catch (err) {
    console.error('[insights] Could not load articles from Payload:', err)
    return []
  }
}

/** One published article by category and slug, or null. */
export async function getInsight(category: string, slug: string): Promise<InsightArticle | null> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'insights',
      where: {
        and: [{ slug: { equals: slug } }, { category: { equals: category } }, { published: { equals: true } }],
      },
      depth: 0,
      limit: 1,
    })
    return res.docs[0] ? toArticle(res.docs[0]) : null
  } catch (err) {
    console.error(`[insights] Could not load article "${slug}" from Payload:`, err)
    return null
  }
}

/** The featured article: the newest one ticked "featured", else the newest overall. */
export function pickFeatured(articles: InsightArticle[]) {
  const featured = articles.find((a) => a.featured) ?? articles[0]
  return { featured, rest: articles.filter((a) => a !== featured) }
}
