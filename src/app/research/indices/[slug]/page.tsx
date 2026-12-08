import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Icon, PageHero, Placeholder, Section } from '@/components/ui'
import { indices, site } from '@/content/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return indices.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const index = indices.find((i) => i.slug === slug)
  if (!index) return {}
  return {
    title: `${index.code} │ SPM Economic Intelligence`,
    description: `Index profile for the ${index.code}, part of SPM Economic Intelligence.`,
  }
}

export default async function IndexPage({ params }: Props) {
  const { slug } = await params
  const index = indices.find((i) => i.slug === slug)
  if (!index) notFound()

  return (
    <>
      <PageHero
        eyebrow={index.code}
        title="[Full approved index name]"
        crumbs={[
          { label: 'Research', href: '/research' },
          { label: 'Economic Intelligence', href: '/research/economic-intelligence' },
          { label: index.code },
        ]}
        standfirst="[One-line purpose of the index]"
      />

      <Section id="what-it-measures">
        <div className="flex flex-col gap-gutter-md max-w-prose">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">What it measures</h2>
          <p className="font-body text-body-lg text-text-primary">
            The <span className="font-mono">[full approved index name]</span> measures{' '}
            <span className="font-mono">[define the concept and intended use]</span>. It is designed to help{' '}
            <span className="font-mono">[identify users]</span> understand <span className="font-mono">[the issue or performance area]</span>{' '}
            across <span className="font-mono">[geographic or institutional coverage]</span> and over{' '}
            <span className="font-mono">[time period or release frequency]</span>.
          </p>
          <p className="font-body text-body-lg text-text-secondary">
            The index is constructed using <span className="font-mono">[approved dimensions and indicators]</span>, drawing on{' '}
            <span className="font-mono">[documented data sources]</span>. The methodology explains data selection, treatment of
            missing observations, transformations, normalisation, weighting, aggregation and interpretation. The latest
            approved release is <span className="font-mono">[release period/date]</span>.
          </p>
        </div>
      </Section>

      <Section id="latest-release" tone="slate" label="Latest release">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-deep-navy">Latest release</h2>
          <dl className="flex flex-wrap gap-x-gutter-xl gap-y-gutter-xs font-caption text-caption text-text-secondary">
            {['Period covered', 'Release date', 'Version', 'Unit'].map((k) => (
              <div key={k} className="flex gap-gutter-xs">
                <dt>{k}:</dt>
                <dd className="font-mono">[{k}]</dd>
              </div>
            ))}
          </dl>
        </div>
        <Placeholder icon="show_chart" className="min-h-[320px] bg-surface">
          [Approved latest result and chart — estimates, projections and missing data clearly labelled]
        </Placeholder>
        <p className="font-mono text-caption text-text-secondary">Source: [Source note]</p>
      </Section>

      <Section id="framework">
        <h2 className="font-headline text-headline-md text-deep-navy">Framework and dimensions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-text-secondary">Dimension {n}</span>
              <h3 className="font-title text-title-lg text-deep-navy">[Dimension name]</h3>
              <p className="font-mono text-body-sm text-text-secondary">[Indicators, definitions and weights]</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="slate">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">Historical releases</h2>
            <Placeholder>[Previous releases with dates and versions]</Placeholder>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">Downloads</h2>
            {['Technical report', 'Dataset'].map((d) => (
              <div key={d} className="flex items-center justify-between gap-gutter-md bg-surface border border-border-subtle rounded-sm p-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <Icon name="description" className="text-[22px] text-deep-navy" />
                  <span className="font-label text-label-md text-deep-navy">{d}</span>
                </div>
                <span className="font-mono text-caption text-text-secondary">[File type, size, date — when approved]</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {[
            ['Methodology', '[Approved methodology link and technical notes]'],
            ['Limitations', '[Limitations, missing-data treatment and revisions history]'],
            ['How to cite', '[Citation instructions]'],
          ].map(([h, p]) => (
            <div key={h} className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-deep-navy">{h}</h2>
              <p className="font-mono text-body-sm text-text-secondary">{p}</p>
            </div>
          ))}
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-navy">Data and media enquiries</h2>
            <p className="font-body text-body-md text-text-secondary">
              Email: <span className="font-mono">{site.contact.email}</span>
            </p>
            <Link href="/contact" className="inline-flex items-center gap-1 font-label text-label-md text-deep-navy hover:text-spm-tangerine">
              Contact our team <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
