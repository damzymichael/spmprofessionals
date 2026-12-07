import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Search as SearchIcon } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search research, reports, insights, projects and pages across SPM Professionals.',
}

type SearchResultItem = {
  id: string
  type: string
  title: string
  excerpt?: string
  date?: string
  href: string
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const query = q.trim()
  const results: SearchResultItem[] = []

  if (query.length >= 2) {
    const payload = await getPayload({ config: configPromise })

    const searches = await Promise.allSettled([
      payload.find({
        collection: 'pages',
        where: {
          and: [{ _status: { equals: 'published' } }, { title: { contains: query } }],
        },
        limit: 10,
      }),
      payload.find({
        collection: 'services' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { or: [{ title: { contains: query } }, { overview: { contains: query } }] },
          ],
        } as never,
        limit: 10,
      }),
      payload.find({
        collection: 'publications' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { or: [{ title: { contains: query } }, { abstract: { contains: query } }] },
          ],
        } as never,
        limit: 10,
      }),
      payload.find({
        collection: 'insights' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { or: [{ title: { contains: query } }, { standfirst: { contains: query } }] },
          ],
        } as never,
        limit: 10,
      }),
      payload.find({
        collection: 'indices' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { or: [{ acronym: { contains: query } }, { fullName: { contains: query } }] },
          ],
        } as never,
        limit: 5,
      }),
      payload.find({
        collection: 'projects' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { confidentiality: { not_equals: 'hidden' } },
            { or: [{ title: { contains: query } }, { summary: { contains: query } }] },
          ],
        } as never,
        limit: 10,
      }),
      payload.find({
        collection: 'case-studies' as never,
        where: {
          and: [
            { _status: { equals: 'published' } },
            { or: [{ title: { contains: query } }, { challenge: { contains: query } }] },
          ],
        } as never,
        limit: 10,
      }),
      payload.find({
        collection: 'colloquium-editions' as never,
        where: {
          and: [{ _status: { equals: 'published' } }, { title: { contains: query } }],
        } as never,
        limit: 5,
      }),
      payload.find({
        collection: 'academy-programmes' as never,
        where: {
          and: [{ _status: { equals: 'published' } }, { title: { contains: query } }],
        } as never,
        limit: 5,
      }),
    ])

    const pushDocs = (
      res: PromiseSettledResult<{ docs: unknown[] }>,
      type: string,
      prefix: string,
      excerptKey: string,
    ) => {
      if (res.status !== 'fulfilled') return
      for (const raw of res.value.docs) {
        const doc = raw as Record<string, unknown>
        const slug = String(doc.slug || '')
        const href =
          type === 'Page'
            ? slug === 'home'
              ? '/'
              : `/${slug}`
            : `${prefix}/${slug}`
        results.push({
          id: `${type}-${doc.id}`,
          type,
          title: String(doc.title || doc.fullName || doc.acronym || 'Untitled'),
          excerpt: doc[excerptKey] ? String(doc[excerptKey]) : undefined,
          date: doc.publicationDate
            ? String(doc.publicationDate)
            : doc.publishedAt
              ? String(doc.publishedAt)
              : undefined,
          href,
        })
      }
    }

    pushDocs(searches[0] as PromiseSettledResult<{ docs: unknown[] }>, 'Page', '', '')
    pushDocs(searches[1] as PromiseSettledResult<{ docs: unknown[] }>, 'Service', '/services', 'overview')
    pushDocs(searches[2] as PromiseSettledResult<{ docs: unknown[] }>, 'Publication', '/research', 'abstract')
    pushDocs(searches[3] as PromiseSettledResult<{ docs: unknown[] }>, 'Insight', '/insight', 'standfirst')
    pushDocs(searches[4] as PromiseSettledResult<{ docs: unknown[] }>, 'Index', '/research/indices', 'purpose')
    pushDocs(searches[5] as PromiseSettledResult<{ docs: unknown[] }>, 'Project', '/track-record/projects', 'summary')
    pushDocs(searches[6] as PromiseSettledResult<{ docs: unknown[] }>, 'Case Study', '/track-record/case-studies', 'challenge')
    pushDocs(searches[7] as PromiseSettledResult<{ docs: unknown[] }>, 'Colloquium', '/colloquium', 'theme')
    pushDocs(searches[8] as PromiseSettledResult<{ docs: unknown[] }>, 'Academy', '/academy', 'description')
  }

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
        <div className="container max-w-4xl space-y-6">
          <Breadcrumbs items={[{ label: 'Search' }]} dark />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Search SPM Professionals</h1>
          <form method="GET" action="/search" className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="site-search-input" className="sr-only">
              Search research, reports, insights, projects and pages
            </label>
            <input
              id="site-search-input"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search research, reports, insights, projects and pages…"
              className="flex-1 rounded bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember cursor-pointer"
            >
              <SearchIcon className="h-4 w-4" aria-hidden="true" />
              <span>Search</span>
            </button>
          </form>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-4xl">
          {!query ? (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 space-y-3">
              <p className="text-base font-bold text-deep-navy">Enter a search term above</p>
              <p className="text-sm text-text-secondary">
                You can search across Services, Research Reports, Economic Intelligence Indices,
                Insights, Track Record Projects, Case Studies, Knowledge & Engagement, and Pages.
              </p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">
                Found <strong>{results.length}</strong> result{results.length === 1 ? '' : 's'} for “
                {query}”.
              </p>
              <ul className="space-y-4">
                {results.map((r) => (
                  <li
                    key={r.id}
                    className="bg-white rounded-lg border border-border-subtle p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-tangerine-glow text-spm-tangerine px-2 py-0.5 font-bold uppercase tracking-wider">
                        {r.type}
                      </span>
                      {r.date && (
                        <span className="text-text-secondary">
                          {new Date(r.date).toLocaleDateString('en-GB')}
                        </span>
                      )}
                    </div>
                    <h2 className="font-title text-lg font-bold text-deep-navy">
                      <Link href={r.href} className="hover:text-spm-tangerine">
                        {r.title}
                      </Link>
                    </h2>
                    {r.excerpt && (
                      <p className="text-sm text-text-secondary line-clamp-2">{r.excerpt}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 space-y-4">
              <p className="text-base font-bold text-deep-navy">No results found for “{query}”</p>
              <p className="text-sm text-text-secondary">
                We could not find a result matching your search. Try another keyword or browse our
                Services, Research and Insights sections.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/services" className="text-sm font-bold text-spm-tangerine hover:underline">
                  Browse Services →
                </Link>
                <Link href="/research" className="text-sm font-bold text-spm-tangerine hover:underline">
                  Browse Research →
                </Link>
                <Link href="/insight" className="text-sm font-bold text-spm-tangerine hover:underline">
                  Browse Insights →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
