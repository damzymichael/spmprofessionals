import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getServerSideURL } from '@/utilities/getURL'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getServerSideURL()
  const now = new Date()

  const staticRoutes = [
    '/',
    '/services',
    '/research',
    '/research/economic-intelligence',
    '/research/reports',
    '/research/working-papers',
    '/research/projects',
    '/knowledge-engagement',
    '/journal',
    '/journal/editorial-board',
    '/colloquium',
    '/academy',
    '/insight',
    '/track-record',
    '/track-record/projects',
    '/track-record/case-studies',
    '/about/leadership',
    '/contact',
    '/search',
  ]

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
  }))

  try {
    const payload = await getPayload({ config: configPromise })

    const addCollection = async (collection: string, prefix: string) => {
      const res = await payload.find({
        collection: collection as never,
        where: { _status: { equals: 'published' } } as never,
        limit: 500,
        pagination: false,
      })
      for (const raw of res.docs || []) {
        const doc = raw as { slug?: string; updatedAt?: string; breadcrumbs?: Array<{ url?: string }> }
        if (!doc.slug || doc.slug === 'home') continue
        let path = `${prefix}/${doc.slug}`
        if (collection === 'pages' && Array.isArray(doc.breadcrumbs) && doc.breadcrumbs.length > 0) {
          const last = doc.breadcrumbs[doc.breadcrumbs.length - 1]
          if (last?.url) path = last.url
        }
        entries.push({
          url: `${baseUrl}${path}`,
          lastModified: doc.updatedAt ? new Date(doc.updatedAt) : now,
        })
      }
    }

    await Promise.allSettled([
      addCollection('pages', ''),
      addCollection('services', '/services'),
      addCollection('publications', '/research'),
      addCollection('indices', '/research/indices'),
      addCollection('insights', '/insight'),
      addCollection('projects', '/track-record/projects'),
      addCollection('case-studies', '/track-record/case-studies'),
      addCollection('colloquium-editions', '/colloquium'),
      addCollection('academy-programmes', '/academy'),
    ])
  } catch {
    // Return static routes if DB is unavailable at build time
  }

  return entries
}
