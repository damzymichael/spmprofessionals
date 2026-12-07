import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Research',
  description:
    'SPM Professionals conducts and supports applied research that contributes to a clearer understanding of economic, social, institutional and development challenges.',
}

export default async function ResearchLandingPage() {
  const payload = await getPayload({ config: configPromise })

  const [reportsRes, papersRes, indicesRes] = await Promise.all([
    payload.find({
      collection: 'publications' as never,
      where: {
        and: [{ _status: { equals: 'published' } }, { type: { equals: 'report' } }],
      } as never,
      sort: '-publicationDate',
      limit: 3,
    }),
    payload.find({
      collection: 'publications' as never,
      where: {
        and: [
          { _status: { equals: 'published' } },
          { type: { in: ['working-paper', 'policy-brief'] } },
        ],
      } as never,
      sort: '-publicationDate',
      limit: 3,
    }),
    payload.find({
      collection: 'indices' as never,
      where: { _status: { equals: 'published' } } as never,
      sort: 'order',
      limit: 4,
    }),
  ])

  const reports = (reportsRes.docs || []) as Array<{
    id: string
    title: string
    slug: string
    abstract?: string
    publicationDate?: string
  }>
  const papers = (papersRes.docs || []) as Array<{
    id: string
    title: string
    slug: string
    type?: string
    abstract?: string
    publicationDate?: string
  }>
  const indices = (indicesRes.docs || []) as Array<{
    id: string
    acronym: string
    fullName?: string
    slug: string
    purpose?: string
  }>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs items={[{ label: 'Research' }]} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Evidence & Knowledge Products
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">Research</h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            SPM Professionals conducts and supports applied research that contributes to a clearer
            understanding of economic, social, institutional and development challenges. Our
            research is designed to generate credible evidence, inform policy and strategy, and make
            complex findings accessible to decision-makers and the wider public.
          </p>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Explore our economic intelligence products, research reports, working papers, policy
            briefs and funded research projects. Each publication identifies its authors, publication
            date, subject area, methodology and sources so readers can understand and assess the
            evidence.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/research/economic-intelligence"
              className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors"
            >
              SPM Economic Intelligence
            </Link>
            <Link
              href="/research/reports"
              className="inline-flex items-center justify-center rounded border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors"
            >
              Browse Reports
            </Link>
          </div>
        </div>
      </section>

      {/* Flagship EI Section */}
      <section className="py-12 lg:py-16 bg-porcelain-slate border-b border-border-subtle">
        <div className="container space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                Flagship Platform
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
                SPM Economic Intelligence
              </h2>
              <p className="text-base text-text-secondary">
                Structured indices, quantitative analysis, research publications and data-led
                communication (EMI, ESI, IAI, and FSI).
              </p>
            </div>
            <Link
              href="/research/economic-intelligence"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-spm-tangerine hover:underline shrink-0"
            >
              <span>Explore Economic Intelligence</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {indices.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {indices.map((idx) => (
                <Link
                  key={idx.id}
                  href={`/research/indices/${idx.slug}`}
                  className="bg-white rounded-lg border border-border-subtle p-5 hover:border-deep-navy/40 transition-colors space-y-2"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                    {idx.acronym}
                  </span>
                  <h3 className="font-title text-base font-bold text-deep-navy">
                    {idx.fullName || idx.acronym}
                  </h3>
                  {idx.purpose && (
                    <p className="text-xs text-text-secondary line-clamp-3">{idx.purpose}</p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Research Categories Navigation */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-3">
            <h2 className="font-title text-xl font-bold text-deep-navy">Research Reports</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Detailed research, analysis and recommendations on economic performance, public policy,
              institutional development and sustainable growth.
            </p>
            <Link
              href="/research/reports"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline pt-2"
            >
              <span>View reports library</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-3">
            <h2 className="font-title text-xl font-bold text-deep-navy">
              Working Papers & Policy Briefs
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Emerging analysis, ongoing research findings and concise policy options for
              decision-makers.
            </p>
            <Link
              href="/research/working-papers"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline pt-2"
            >
              <span>Browse working papers</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-3">
            <h2 className="font-title text-xl font-bold text-deep-navy">Funded Projects</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Research and development projects supported by institutional, public, private or
              development-sector partners where disclosure is authorised.
            </p>
            <Link
              href="/research/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline pt-2"
            >
              <span>Explore funded projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Reports & Papers if published */}
      {(reports.length > 0 || papers.length > 0) && (
        <section className="py-12 bg-porcelain-slate border-t border-border-subtle">
          <div className="container space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              Latest Publications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...reports, ...papers].slice(0, 6).map((pub) => (
                <article
                  key={pub.id}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <h3 className="font-title text-lg font-bold text-deep-navy">
                      <Link href={`/research/${pub.slug}`} className="hover:text-spm-tangerine">
                        {pub.title}
                      </Link>
                    </h3>
                    {pub.abstract && (
                      <p className="text-sm text-text-secondary line-clamp-3">{pub.abstract}</p>
                    )}
                  </div>
                  <Link
                    href={`/research/${pub.slug}`}
                    className="text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline"
                  >
                    Read publication →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
