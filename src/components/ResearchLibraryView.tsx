import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Download, FileText } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export type LibrarySearchParams = {
  type?: string
  topic?: string
  year?: string
  sector?: string
  geography?: string
  q?: string
  sort?: string
  page?: string
}

export async function ResearchLibraryView({
  title,
  description,
  breadcrumbLabel,
  basePath,
  defaultTypes,
  searchParams,
}: {
  title: string
  description: string
  breadcrumbLabel: string
  basePath: string
  defaultTypes: string[]
  searchParams: LibrarySearchParams
}) {
  const payload = await getPayload({ config: configPromise })
  const pageNum = Math.max(1, Number(searchParams.page || 1))
  const sortParam = searchParams.sort || '-publicationDate'

  const conditions: Array<Record<string, unknown>> = [{ _status: { equals: 'published' } }]

  if (searchParams.type) {
    conditions.push({ type: { equals: searchParams.type } })
  } else if (defaultTypes.length > 0) {
    conditions.push({ type: { in: defaultTypes } })
  }

  if (searchParams.topic) {
    conditions.push({ topic: { contains: searchParams.topic } })
  }
  if (searchParams.sector) {
    conditions.push({ sector: { contains: searchParams.sector } })
  }
  if (searchParams.geography) {
    conditions.push({ geography: { contains: searchParams.geography } })
  }
  if (searchParams.q) {
    conditions.push({
      or: [{ title: { contains: searchParams.q } }, { abstract: { contains: searchParams.q } }],
    })
  }
  if (searchParams.year) {
    const y = Number(searchParams.year)
    if (!Number.isNaN(y) && y > 1990 && y < 2100) {
      conditions.push({
        publicationDate: {
          greater_than_equal: `${y}-01-01T00:00:00.000Z`,
          less_than_equal: `${y}-12-31T23:59:59.999Z`,
        },
      })
    }
  }

  const res = await payload.find({
    collection: 'publications' as never,
    where: { and: conditions } as never,
    sort: sortParam,
    limit: 12,
    page: pageNum,
    depth: 1,
  })

  const docs = (res.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[{ label: 'Research', href: '/research' }, { label: breadcrumbLabel }]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{title}</h1>
          <p className="text-base text-white/85 leading-relaxed">{description}</p>
        </div>
      </section>

      <section className="py-10 bg-porcelain-slate border-b border-border-subtle">
        <div className="container">
          <form method="GET" action={basePath} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <input
              type="search"
              name="q"
              defaultValue={searchParams.q || ''}
              placeholder="Keyword..."
              aria-label="Filter by keyword"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm lg:col-span-2"
            />
            <input
              type="text"
              name="topic"
              defaultValue={searchParams.topic || ''}
              placeholder="Topic..."
              aria-label="Filter by topic"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              name="sector"
              defaultValue={searchParams.sector || ''}
              placeholder="Sector..."
              aria-label="Filter by sector"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            />
            <select
              name="sort"
              defaultValue={sortParam}
              aria-label="Sort publications"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            >
              <option value="-publicationDate">Newest first</option>
              <option value="publicationDate">Oldest first</option>
              <option value="title">Title A–Z</option>
            </select>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded bg-deep-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-mid-navy cursor-pointer"
              >
                Filter
              </button>
              <Link
                href={basePath}
                className="rounded border border-border-subtle bg-white px-3 py-2 text-xs font-bold text-text-secondary hover:text-text-primary flex items-center"
              >
                Reset
              </Link>
            </div>
          </form>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container">
          {docs.length > 0 ? (
            <div className="space-y-5">
              {docs.map((pub) => {
                const file = pub.file as { id?: string; mimeType?: string; filesize?: number } | undefined
                return (
                  <article
                    key={String(pub.id)}
                    className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold uppercase tracking-wider text-spm-tangerine">
                          {String(pub.type || 'Publication').replace('-', ' ')}
                        </span>
                        {pub.peerReviewed ? (
                          <span className="rounded bg-status-success-bg text-status-success px-2 py-0.5 font-bold">
                            Peer-Reviewed
                          </span>
                        ) : (
                          <span className="rounded bg-porcelain-slate text-text-secondary px-2 py-0.5">
                            {pub.type === 'working-paper' ? 'Working Paper' : 'Research Output'}
                          </span>
                        )}
                        {Boolean(pub.publicationDate) && (
                          <span className="text-text-secondary">
                            {new Date(String(pub.publicationDate)).toLocaleDateString('en-GB', {
                              year: 'numeric',
                              month: 'short',
                            })}
                          </span>
                        )}
                      </div>
                      <h2 className="font-title text-xl font-bold text-deep-navy">
                        <Link href={`/research/${pub.slug}`} className="hover:text-spm-tangerine">
                          {String(pub.title)}
                        </Link>
                      </h2>
                      <p className="text-sm text-text-secondary line-clamp-2">{String(pub.abstract || '')}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <Link
                        href={`/research/${pub.slug}`}
                        className="inline-flex items-center gap-1.5 rounded border border-deep-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-deep-navy hover:bg-deep-navy hover:text-white"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Details</span>
                      </Link>
                      {file?.id && (
                        <a
                          href={`/api/download/${file.id}`}
                          className="inline-flex items-center gap-1.5 rounded bg-spm-tangerine px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-tangerine-ember"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download</span>
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}

              {res.totalPages > 1 && (
                <nav aria-label="Pagination" className="flex items-center justify-center gap-3 pt-6">
                  {pageNum > 1 && (
                    <Link
                      href={`${basePath}?page=${pageNum - 1}`}
                      className="rounded border border-border-subtle px-4 py-2 text-xs font-bold text-deep-navy hover:bg-porcelain-slate"
                    >
                      Previous
                    </Link>
                  )}
                  <span className="text-xs text-text-secondary">
                    Page {pageNum} of {res.totalPages}
                  </span>
                  {pageNum < res.totalPages && (
                    <Link
                      href={`${basePath}?page=${pageNum + 1}`}
                      className="rounded border border-border-subtle px-4 py-2 text-xs font-bold text-deep-navy hover:bg-porcelain-slate"
                    >
                      Next
                    </Link>
                  )}
                </nav>
              )}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 text-center space-y-2">
              <p className="text-sm font-bold text-deep-navy">No matching publications found</p>
              <p className="text-sm text-text-secondary">
                Approved research publications will appear here once published. Try adjusting your
                filters or check back soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
