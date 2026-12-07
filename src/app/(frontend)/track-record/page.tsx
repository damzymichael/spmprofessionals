import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Track Record',
  description:
    'Track Record demonstrates SPM Professionals’ experience through documented assignments, research outputs, collaborations and results.',
}

const SUBPAGES = [
  { label: 'Our experience', href: '/track-record/experience' },
  { label: 'Completed & ongoing projects', href: '/track-record/projects' },
  { label: 'Research & publications', href: '/track-record/research-publications' },
  { label: 'Economic intelligence', href: '/track-record/economic-intelligence' },
  { label: 'Client engagements', href: '/track-record/client-engagements' },
  { label: 'Partnerships & collaborations', href: '/track-record/partnerships' },
  { label: 'Case studies', href: '/track-record/case-studies' },
  { label: 'Testimonials', href: '/track-record/testimonials' },
  { label: 'Our impact', href: '/track-record/impact' },
]

export default async function TrackRecordLandingPage() {
  const payload = await getPayload({ config: configPromise })

  const [impactRes, projectsRes, casesRes] = await Promise.all([
    payload.find({
      collection: 'impact-indicators' as never,
      where: { verified: { equals: true } } as never,
      sort: 'order',
      limit: 4,
    }),
    payload.find({
      collection: 'projects' as never,
      where: {
        and: [
          { _status: { equals: 'published' } },
          { confidentiality: { not_equals: 'hidden' } },
        ],
      } as never,
      limit: 3,
    }),
    payload.find({
      collection: 'case-studies' as never,
      where: { _status: { equals: 'published' } } as never,
      limit: 3,
    }),
  ])

  const indicators = (impactRes.docs || []) as Array<Record<string, unknown>>
  const projects = (projectsRes.docs || []) as Array<Record<string, unknown>>
  const cases = (casesRes.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs items={[{ label: 'Track Record' }]} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Evidence & Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">Track Record</h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            Track Record demonstrates SPM Professionals’ experience through documented assignments,
            research outputs, collaborations and results. The purpose of this section is to provide
            visitors with a clear and verifiable understanding of the organisation’s work. All
            project descriptions, figures, logos and testimonials are supported by evidence and
            approved for public disclosure.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors"
            >
              Discuss a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Verified Impact Snapshot (auto-hides if none verified) */}
      {indicators.length > 0 && (
        <section className="py-12 bg-porcelain-slate border-b border-border-subtle">
          <div className="container space-y-6">
            <h2 className="font-display text-2xl font-bold text-deep-navy">
              Verified Impact Snapshot
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {indicators.map((ind, idx) => (
                <div
                  key={String(ind.id || idx)}
                  className="bg-white rounded-lg border border-border-subtle p-5 space-y-1.5"
                >
                  <div className="font-mono text-2xl font-bold text-deep-navy">
                    {String(ind.value || '')}
                  </div>
                  <div className="text-sm font-bold text-text-primary">
                    {String(ind.label || '')}
                  </div>
                  <div className="text-xs text-text-secondary">
                    {String(ind.period || '')} • {String(ind.source || '')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation Grid to all 9 Track Record areas */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="container space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
            Explore Our Track Record
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUBPAGES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white rounded-lg border border-border-subtle p-5 flex items-center justify-between hover:border-spm-tangerine transition-colors group"
              >
                <span className="font-title font-bold text-deep-navy group-hover:text-spm-tangerine">
                  {item.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-text-secondary group-hover:text-spm-tangerine"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects & Case Studies if published */}
      {(projects.length > 0 || cases.length > 0) && (
        <section className="py-12 bg-porcelain-slate border-t border-border-subtle">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-deep-navy">
                  Selected Projects
                </h2>
                <div className="space-y-4">
                  {projects.map((p) => (
                    <article
                      key={String(p.id)}
                      className="bg-white rounded-lg border border-border-subtle p-5 space-y-2"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                        {String(p.sector || '')} • {String(p.status || '')}
                      </span>
                      <h3 className="font-title text-lg font-bold text-deep-navy">
                        <Link
                          href={`/track-record/projects/${p.slug}`}
                          className="hover:text-spm-tangerine"
                        >
                          {String(p.title)}
                        </Link>
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-2">
                        {String(p.summary || '')}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {cases.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-deep-navy">Case Studies</h2>
                <div className="space-y-4">
                  {cases.map((c) => (
                    <article
                      key={String(c.id)}
                      className="bg-white rounded-lg border border-border-subtle p-5 space-y-2"
                    >
                      {Boolean(c.sector) && (
                        <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                          {String(c.sector)}
                        </span>
                      )}
                      <h3 className="font-title text-lg font-bold text-deep-navy">
                        <Link
                          href={`/track-record/case-studies/${c.slug}`}
                          className="hover:text-spm-tangerine"
                        >
                          {String(c.title)}
                        </Link>
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-2">
                        {String(c.challenge || '')}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}
