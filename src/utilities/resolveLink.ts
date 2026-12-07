export type LinkFieldValue = {
  type?: 'reference' | 'custom' | null
  reference?: {
    relationTo: string
    value:
      | string
      | number
      | {
          slug?: string | null
          breadcrumbs?: Array<{ url?: string | null }> | null
        }
  } | null
  url?: string | null
  label?: string | null
  newTab?: boolean | null
  appearance?: string | null
} | null | undefined

const COLLECTION_PREFIXES: Record<string, string> = {
  pages: '',
  services: '/services',
  insights: '/insight',
  posts: '/insight',
  publications: '/research',
  indices: '/research/indices',
  projects: '/track-record/projects',
  'case-studies': '/track-record/case-studies',
  'colloquium-editions': '/colloquium',
  'academy-programmes': '/academy',
}

export function resolveLinkHref(link: LinkFieldValue): string {
  if (!link) return '#'

  if (link.type === 'custom') {
    return link.url || '#'
  }

  if (link.type === 'reference' && link.reference) {
    const { relationTo, value } = link.reference
    if (typeof value === 'object' && value !== null) {
      // Nested pages have breadcrumbs with full URL path
      if (relationTo === 'pages' && Array.isArray(value.breadcrumbs) && value.breadcrumbs.length > 0) {
        const last = value.breadcrumbs[value.breadcrumbs.length - 1]
        if (last?.url) {
          return last.url === '/home' ? '/' : last.url
        }
      }

      const slug = value.slug
      if (!slug) return '#'
      if (relationTo === 'pages') {
        return slug === 'home' ? '/' : `/${slug}`
      }
      const prefix = COLLECTION_PREFIXES[relationTo] ?? ''
      return `${prefix}/${slug}`
    }
  }

  return link.url || '#'
}
