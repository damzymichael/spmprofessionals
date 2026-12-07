import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'SPM Economic Intelligence',
  description:
    'SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues.',
}

const INDEX_ACRONYMS = ['EMI', 'ESI', 'IAI', 'FSI']

export default async function EconomicIntelligencePage() {
  const payload = await getPayload({ config: configPromise })

  const res = await payload.find({
    collection: 'indices' as never,
    where: { _status: { equals: 'published' } } as never,
    sort: 'order',
    limit: 10,
  })

  const publishedIndices = (res.docs || []) as Array<{
    id: string
    acronym: string
    fullName?: string
    slug: string
    purpose?: string
    coverage?: string
    frequency?: string
  }>

  const byAcronym = new Map(publishedIndices.map((i) => [i.acronym.toUpperCase(), i]))

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Research', href: '/research' },
              { label: 'SPM Economic Intelligence' },
            ]}
            dark
          />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Flagship Analytical Platform
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            SPM Economic Intelligence
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            SPM Economic Intelligence is the research and analytical platform through which SPM
            develops and communicates structured evidence on economic, institutional and development
            issues. It brings together index development, quantitative analysis, research
            publications and data-led communication.
          </p>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Our objective is to make important trends and performance measures easier to understand
            and use. Each published index or analytical product is supported by a clearly documented
            conceptual framework, transparent methodology, credible data sources and an explanation of
            its limitations.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-surface">
        <div className="container space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              Index Family Overview
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              SPM Economic Intelligence includes the EMI, ESI, IAI and FSI index projects. The full
              names, constructs measured, dimensions, indicator definitions and methodology for each
              index are confirmed by SPM before publication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDEX_ACRONYMS.map((acronym) => {
              const idx = byAcronym.get(acronym)
              const slug = idx?.slug || acronym.toLowerCase()

              return (
                <article
                  key={acronym}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="space-y-2">
                    <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-tangerine-glow text-spm-tangerine">
                      {acronym}
                    </span>
                    <h3 className="font-title text-xl font-bold text-deep-navy">
                      {idx?.fullName || `${acronym} Index Profile`}
                    </h3>
                    {idx?.purpose ? (
                      <p className="text-sm text-text-secondary leading-relaxed">{idx.purpose}</p>
                    ) : (
                      <p className="text-sm text-text-secondary leading-relaxed">
                        Full index definition, methodology and approved releases for {acronym} will
                        be published once confirmed by SPM.
                      </p>
                    )}
                    {(idx?.coverage || idx?.frequency) && (
                      <p className="text-xs text-text-secondary pt-1">
                        {[idx.coverage, idx.frequency].filter(Boolean).join(' • ')}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border-subtle">
                    <Link
                      href={`/research/indices/${slug}`}
                      className="text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline"
                    >
                      View index profile →
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
