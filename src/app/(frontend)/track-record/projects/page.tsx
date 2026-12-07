import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Completed & Ongoing Projects',
  description:
    'Explore selected completed and ongoing assignments across research, advisory and development practice.',
}

export default async function ProjectsListingPage({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string; status?: string; country?: string; q?: string }>
}) {
  const sp = await searchParams
  const payload = await getPayload({ config: configPromise })

  const conditions: Array<Record<string, unknown>> = [
    { _status: { equals: 'published' } },
    { confidentiality: { not_equals: 'hidden' } },
  ]
  if (sp.sector) conditions.push({ sector: { contains: sp.sector } })
  if (sp.status) conditions.push({ status: { equals: sp.status } })
  if (sp.country) conditions.push({ countryLocation: { contains: sp.country } })
  if (sp.q) {
    conditions.push({
      or: [{ title: { contains: sp.q } }, { summary: { contains: sp.q } }],
    })
  }

  const res = await payload.find({
    collection: 'projects' as never,
    where: { and: conditions } as never,
    sort: '-publishedAt',
    limit: 24,
  })
  const projects = (res.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Track Record', href: '/track-record' },
              { label: 'Completed & Ongoing Projects' },
            ]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Completed & Ongoing Projects
          </h1>
          <p className="text-base text-white/85 leading-relaxed">
            Explore selected completed and ongoing assignments across research, advisory and
            development practice. Each profile explains the context, objectives, SPM’s role and the
            outputs or outcomes that can be publicly shared.
          </p>
        </div>
      </section>

      <section className="py-8 bg-porcelain-slate border-b border-border-subtle">
        <div className="container">
          <form method="GET" action="/track-record/projects" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="search"
              name="q"
              defaultValue={sp.q || ''}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              name="sector"
              defaultValue={sp.sector || ''}
              placeholder="Sector..."
              aria-label="Filter by sector"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              name="country"
              defaultValue={sp.country || ''}
              placeholder="Country / Location..."
              aria-label="Filter by country"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            />
            <select
              name="status"
              defaultValue={sp.status || ''}
              aria-label="Filter by status"
              className="rounded border border-border-subtle bg-white px-3 py-2 text-sm"
            >
              <option value="">All statuses</option>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
            </select>
            <button
              type="submit"
              className="rounded bg-deep-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-mid-navy cursor-pointer"
            >
              Filter
            </button>
          </form>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <article
                  key={String(p.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-spm-tangerine">
                        {String(p.sector || '')}
                      </span>
                      <span className="rounded bg-porcelain-slate px-2 py-0.5 capitalize text-deep-navy font-bold">
                        {String(p.status || '')}
                      </span>
                    </div>
                    <h2 className="font-title text-lg font-bold text-deep-navy">
                      <Link
                        href={`/track-record/projects/${p.slug}`}
                        className="hover:text-spm-tangerine"
                      >
                        {String(p.title)}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-secondary line-clamp-3">{String(p.summary || '')}</p>
                    <p className="text-xs text-text-secondary">
                      {[p.countryLocation, p.period].filter(Boolean).join(' • ')}
                    </p>
                  </div>
                  <Link
                    href={`/track-record/projects/${p.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline pt-3 border-t border-border-subtle"
                  >
                    View project profile →
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 text-center">
              <p className="text-sm text-text-secondary">
                Approved project records will be published here once disclosure permissions are
                confirmed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
