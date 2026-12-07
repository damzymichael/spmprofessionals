import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Download, Info } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { IndexChart, type DataPoint } from '@/components/IndexChart'

export const revalidate = 60

const KNOWN_ACRONYMS = ['emi', 'esi', 'iai', 'fsi']

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const lower = decodeURIComponent(slug).toLowerCase()
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'indices' as never,
    where: {
      and: [{ slug: { equals: lower } }, { _status: { equals: 'published' } }],
    } as never,
    limit: 1,
  })
  const doc = res.docs?.[0] as { acronym?: string; fullName?: string } | undefined
  if (doc?.fullName) {
    return { title: `${doc.acronym} — ${doc.fullName}` }
  }
  return { title: `${lower.toUpperCase()} — SPM Economic Intelligence` }
}

export default async function IndexDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const lower = decodeURIComponent(slug).toLowerCase()
  const payload = await getPayload({ config: configPromise })

  const idxRes = await payload.find({
    collection: 'indices' as never,
    where: {
      and: [{ slug: { equals: lower } }, { _status: { equals: 'published' } }],
    } as never,
    limit: 1,
    depth: 1,
  })

  const indexDoc = idxRes.docs?.[0] as Record<string, unknown> | undefined

  if (!indexDoc && !KNOWN_ACRONYMS.includes(lower)) {
    notFound()
  }

  // If not yet published (e.g. fullName awaiting SPM confirmation), show neutral Forthcoming page
  if (!indexDoc || !indexDoc.fullName) {
    const acronym = lower.toUpperCase()
    return (
      <div className="pb-16">
        <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
          <div className="container max-w-4xl space-y-3">
            <Breadcrumbs
              items={[
                { label: 'Research', href: '/research' },
                { label: 'Economic Intelligence', href: '/research/economic-intelligence' },
                { label: acronym },
              ]}
              dark
            />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-tangerine-ember">
              SPM Economic Intelligence
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">{acronym}</h1>
          </div>
        </section>

        <section className="py-12 bg-surface">
          <div className="container max-w-3xl">
            <div className="rounded-lg border border-deep-navy/15 bg-porcelain-slate p-6 flex items-start gap-4">
              <Info className="h-5 w-5 text-spm-tangerine shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <h2 className="font-title text-lg font-bold text-deep-navy">
                  Index Profile Forthcoming
                </h2>
                <p className="text-sm text-text-primary leading-relaxed">
                  The approved full name, methodology, indicator definitions, and initial release for{' '}
                  <strong>{acronym}</strong> will be published here once confirmed by SPM
                  leadership.
                </p>
                <Link
                  href="/research/economic-intelligence"
                  className="inline-block text-sm font-bold text-spm-tangerine hover:underline pt-1"
                >
                  ← Back to SPM Economic Intelligence
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  const releasesRes = await payload.find({
    collection: 'index-releases' as never,
    where: {
      and: [
        { index: { equals: String(indexDoc.id) } },
        { _status: { equals: 'published' } },
      ],
    } as never,
    sort: '-publicationDate',
    limit: 20,
    depth: 1,
  })

  const releases = (releasesRes.docs || []) as Array<Record<string, unknown>>
  const latest = releases[0]

  const methodologyFile = indexDoc.methodologyFile as { id?: string; url?: string } | undefined

  return (
    <article className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Research', href: '/research' },
              { label: 'Economic Intelligence', href: '/research/economic-intelligence' },
              { label: String(indexDoc.acronym) },
            ]}
            dark
          />
          <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 text-tangerine-ember">
            {String(indexDoc.acronym)}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            {String(indexDoc.fullName)}
          </h1>
          {Boolean(indexDoc.purpose) && (
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {String(indexDoc.purpose)}
            </p>
          )}
          <div className="flex flex-wrap gap-6 text-xs text-white/75 pt-2">
            {Boolean(indexDoc.coverage) && <span>Coverage: {String(indexDoc.coverage)}</span>}
            {Boolean(indexDoc.frequency) && <span>Frequency: {String(indexDoc.frequency)}</span>}
          </div>
        </div>
      </section>

      {/* Latest Approved Release & Accessible Chart */}
      {latest && (
        <section className="py-12 bg-porcelain-slate border-b border-border-subtle">
          <div className="container max-w-5xl space-y-6">
            <div className="bg-white rounded-lg border border-border-subtle p-6 lg:p-8 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                    Latest Approved Release • {String(latest.period || '')}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-deep-navy mt-1">
                    {String(latest.title || '')}
                  </h2>
                </div>
                {Boolean(latest.headlineValue) && (
                  <div className="font-mono text-3xl font-bold text-deep-navy">
                    {String(latest.headlineValue)}{' '}
                    <span className="text-sm font-normal text-text-secondary">
                      {String(latest.unit || '')}
                    </span>
                  </div>
                )}
              </div>
              {Boolean(latest.interpretation) && (
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {String(latest.interpretation)}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {Boolean((latest.technicalReport as { id?: string } | undefined)?.id) && (
                  <a
                    href={`/api/download/${(latest.technicalReport as { id: string }).id}`}
                    className="inline-flex items-center gap-2 rounded bg-deep-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-mid-navy"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Technical Report</span>
                  </a>
                )}
                {Boolean((latest.datasetFile as { id?: string } | undefined)?.id) && (
                  <a
                    href={`/api/download/${(latest.datasetFile as { id: string }).id}`}
                    className="inline-flex items-center gap-2 rounded border border-deep-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-deep-navy hover:bg-deep-navy hover:text-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Dataset</span>
                  </a>
                )}
              </div>
            </div>

            {Array.isArray(latest.dataPoints) && latest.dataPoints.length > 0 && (
              <IndexChart
                title={String(latest.chartTitle || `${indexDoc.acronym} Series`)}
                units={latest.chartUnits ? String(latest.chartUnits) : null}
                source={latest.chartSource ? String(latest.chartSource) : null}
                notes={latest.chartNotes ? String(latest.chartNotes) : null}
                dataPoints={latest.dataPoints as DataPoint[]}
              />
            )}
          </div>
        </section>
      )}

      {/* Technical Profile & Methodology */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="container max-w-4xl space-y-8">
          {[
            { label: 'What It Measures', value: indexDoc.whatItMeasures },
            { label: 'Conceptual Framework & Dimensions', value: indexDoc.framework },
            { label: 'Indicator Definitions', value: indexDoc.indicatorDefinitions },
            { label: 'Data Sources', value: indexDoc.dataSources },
            {
              label: 'Normalisation, Weighting & Aggregation',
              value: indexDoc.normalisationWeightingAggregation,
            },
            { label: 'Treatment of Missing Data', value: indexDoc.missingDataTreatment },
            { label: 'Revision Policy', value: indexDoc.revisionPolicy },
            { label: 'Limitations', value: indexDoc.limitations },
            { label: 'Citation Instructions', value: indexDoc.citation },
          ]
            .filter((s) => Boolean(s.value))
            .map((section) => (
              <div key={section.label} className="space-y-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-deep-navy">
                  {section.label}
                </h2>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed whitespace-pre-line">
                  {String(section.value)}
                </p>
              </div>
            ))}

          {methodologyFile?.id && (
            <div className="pt-2">
              <a
                href={`/api/download/${methodologyFile.id}`}
                className="inline-flex items-center gap-2 rounded bg-spm-tangerine px-5 py-2.5 text-sm font-bold text-white hover:bg-tangerine-ember"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Methodology Document</span>
              </a>
            </div>
          )}
        </div>
      </section>
    </article>
  )
}
