import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand, Icon, PageHero, Placeholder, Section } from '@/components/ui'
import { indices } from '@/content/site'

export const metadata: Metadata = {
  title: 'SPM Economic Intelligence │ Research, Indices & Data',
  description:
    'SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues.',
}

export default function EconomicIntelligencePage() {
  return (
    <>
      <PageHero
        title="SPM Economic Intelligence"
        crumbs={[{ label: 'Research', href: '/research' }, { label: 'SPM Economic Intelligence' }]}
        standfirst="SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues. It brings together index development, quantitative analysis, research publications and data-led communication."
      >
        <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">
          Our objective is to make important trends and performance measures easier to understand and use. Each published
          index or analytical product is supported by a clearly documented conceptual framework, transparent methodology,
          credible data sources and an explanation of its limitations.
        </p>
      </PageHero>

      <Section id="indices" label="Indices">
        <div className="flex flex-col gap-gutter-sm max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Index family</h2>
          <p className="font-body text-body-lg text-text-secondary">
            SPM Economic Intelligence includes the EMI, ESI, IAI and FSI index projects. Each index has its own page
            containing its purpose, coverage, methodology, latest release, historical results and downloadable materials
            where approved.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {indices.map((i) => (
            <Link
              key={i.code}
              href={`/research/indices/${i.slug}`}
              className={`group bg-soft-tint border border-border-subtle border-t-4 ${i.accent} rounded p-gutter-xl flex flex-col gap-gutter-md hover:border-deep-navy`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-lg text-deep-navy">{i.code}</span>
                <span className="px-gutter-xs py-0.5 rounded-sm bg-surface border border-border-subtle font-label text-label-sm text-text-secondary">
                  [Latest release]
                </span>
              </div>
              <span className="font-title text-title-lg text-text-primary">[Full approved index name]</span>
              <p className="font-mono text-body-sm text-text-secondary">[One-line purpose of the index]</p>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-deep-navy group-hover:text-spm-tangerine">
                View index profile <Icon name="arrow_forward" className="text-[18px]" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="slate" label="Schedule and methodology">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">Publication schedule</h2>
            <Placeholder tall>[Release frequency and upcoming release dates for each index]</Placeholder>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">Methodology and data sources</h2>
            <Placeholder tall>[Shared methodology principles and documented data sources]</Placeholder>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
