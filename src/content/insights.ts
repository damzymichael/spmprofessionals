import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

/**
 * Insight article types and helpers. Articles live in Payload (collection
 * `insights`); initial data is in src/seed/insights-data.ts. Categories are
 * defined in src/content/site.ts (`insightCategories`).
 */

export type InsightArticle = {
  slug: string
  /** Matches a slug in `insightCategories` (src/content/site.ts). */
  category: string
  title: string
  standfirst: string
  author: string
  role: string
  /** ISO date, used for sorting and <time dateTime>. */
  date: string
  readingTime: string
  /** The full article body (intro paragraph, then H2 sections), as rich text. */
  content: SerializedEditorState
  /** Shown as the featured article on /insight. */
  featured?: boolean
}

export const insightDisclaimer =
  'Insight pieces are editorial analysis by SPM researchers. They are not peer-reviewed journal articles and do not represent an official position of any client institution.'

export function formatInsightDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function insightHref(a: Pick<InsightArticle, 'category' | 'slug'>) {
  return `/insight/${a.category}/${a.slug}`
}
