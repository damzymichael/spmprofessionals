import type { Metadata } from 'next'

import { IndexCard, IndicesEmptyState } from '@/components/IndexViz'
import { CtaBand, PageHero, Section } from '@/components/ui'
import { analyticalApproach, releaseCalendar } from '@/content/site'
import { getIndices } from '@/lib/indices'

export const metadata: Metadata = {
  title: 'SPM Economic Intelligence │ Research, Indices & Data',
  description:
    'SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues.',
}

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']

/** "Four constructs, four pages of method." — follows the number of published indices. */
function indexFamilyHeading(count: number) {
  if (count === 0) return 'An index family in preparation.'
  const word = NUMBER_WORDS[count] ?? String(count)
  const Word = word.charAt(0).toUpperCase() + word.slice(1)
  return count === 1
    ? `${Word} construct, ${word} page of method.`
    : `${Word} constructs, ${word} pages of method.`
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default async function EconomicIntelligencePage() {
  const indices = await getIndices()
  return (
    <>
      <PageHero
        title="SPM Economic Intelligence"
        crumbs={[{ label: 'Research', href: '/research' }, { label: 'SPM Economic Intelligence' }]}
        standfirst="SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues. It brings together index development, quantitative analysis, research publications and data-led communication."
      >
        <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">
          Our objective is to make important trends and performance measures easier to understand
          and use. Each published index or analytical product is supported by a clearly documented
          conceptual framework, transparent methodology, credible data sources and an explanation of
          its limitations.
        </p>
      </PageHero>

      <Section id="indices" label="Indices">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
            <span className="font-mono text-caption uppercase tracking-widest text-text-secondary">
              <span className="text-spm-tangerine">02</span> Index family
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
              {indexFamilyHeading(indices.length)}
            </h2>
          </div>
          <p className="lg:col-span-12 font-body text-body-lg text-text-secondary text-pretty max-w-175">
            Each index has a profile page carrying its dimensions, indicator definitions, coverage,
            release schedule and citation instructions.
          </p>
        </div>
        {indices.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {indices.map((i) => (
              <IndexCard key={i.code} index={i} />
            ))}
          </div>
        ) : (
          <IndicesEmptyState slots={2} />
        )}
      </Section>

      <Section tone="slate" label="Analytical approach">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-text-primary">Purpose</h2>
            <p className="font-body text-body-md text-text-secondary text-pretty">
              A shared reference point for public economic argument: defined, documented series that
              can be compared across periods and places. Revisions are restated and logged, gaps are
              flagged rather than silently interpolated, and index releases are not forecasts.
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
              {[
                ['Products', 'Indices · Briefings · Data notes'],
                ['Frequency', 'Quarterly and annual'],
                ['Coverage', 'National and subnational'],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1">
                  <dt className="font-mono text-caption uppercase tracking-widest text-text-secondary">
                    {k}
                  </dt>
                  <dd className="font-label text-label-md text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-text-primary">
              Analytical approach
            </h2>
            <ol className="flex flex-col gap-gutter-sm">
              {analyticalApproach.map((step, n) => (
                <li key={step} className="flex gap-gutter-sm items-start">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-spm-tangerine text-on-primary inline-flex items-center justify-center font-mono text-label-sm">
                    {n + 1}
                  </span>
                  <span className="font-body text-body-md text-text-primary pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section label="Release calendar and data sources">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-text-primary">
              Indicative release calendar
            </h2>
            <div className="overflow-x-auto border border-border-subtle rounded">
              <table className="w-full text-left font-body text-body-sm">
                <thead className="bg-soft-tint font-mono text-caption uppercase tracking-widest text-text-secondary">
                  <tr>
                    <th className="p-gutter-md">Quarter</th>
                    <th className="p-gutter-md">Indices</th>
                    <th className="p-gutter-md">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {releaseCalendar.map((r) => (
                    <tr key={r.quarter}>
                      <td className="p-gutter-md font-mono text-text-primary">{r.quarter}</td>
                      <td className="p-gutter-md text-text-primary">{r.indices}</td>
                      <td className="p-gutter-md text-text-secondary">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-text-primary">Data sources</h2>
            <p className="font-body text-body-md text-text-secondary text-pretty">
              National statistical releases, central bank and fiscal data, and SPM survey work. Each
              release lists its exact sources and data vintage.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
