import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CopyButton } from '@/components/CopyButton'
import { IndexChart, IndexDownloads } from '@/components/IndexViz'
import { Icon, PageHero, Section } from '@/components/ui'
import { indexLimitations, indexMethod, site } from '@/content/site'
import { getIndex } from '@/lib/indices'

type Props = { params: Promise<{ slug: string }> }

// Content comes from Payload; edits revalidate these pages immediately (see
// collections/Indices.ts), this is a fallback refresh interval.
export const revalidate = 43200 // twice a day; admin edits refresh pages immediately
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const index = await getIndex(slug)
  if (!index) return {}
  return {
    title: `${index.code} — ${index.name} │ SPM Economic Intelligence`,
    description: index.purpose,
  }
}

export default async function IndexPage({ params }: Props) {
  const { slug } = await params
  const index = await getIndex(slug)
  if (!index) notFound()

  const year = index.releaseDate ? new Date(index.releaseDate).getFullYear() : 'year'
  const citation = [
    `SPM Professionals (${year}). ${index.code} — ${index.name}`,
    index.version ? `, ${index.version}` : '',
    '. SPM Economic Intelligence, Abuja.',
    index.releaseDate ? ` Released ${formatDate(index.releaseDate)}.` : '',
  ].join('')
  const facts: [string, string][] = [
    ['Coverage', index.coverage],
    ['Frequency', index.frequency],
  ]
  if (index.latest) {
    facts.push(['Latest', `${index.latest.period} · ${index.latest.value}`])
    if (index.latest.change) facts.push(['Change', `${index.latest.change} on previous release`])
  }

  return (
    <>
      <PageHero
        eyebrow={index.code}
        title={index.name}
        crumbs={[
          { label: 'Research', href: '/research' },
          { label: 'Economic Intelligence', href: '/research/economic-intelligence' },
          { label: index.code },
        ]}
        standfirst={index.purpose}
      >
        <span className="self-start px-gutter-sm py-1 rounded-sm border border-white/30 font-mono text-caption uppercase tracking-widest text-on-midnight-navy/80">
          Working definition — pending research-team confirmation
        </span>
      </PageHero>

      <Section id="what-it-measures">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
              What it measures
            </h2>
            <p className="font-body text-body-lg text-text-primary text-pretty">
              {index.framework}
            </p>
            <p className="font-body text-body-md text-text-secondary text-pretty">
              The full name, indicator set and weighting scheme will be published in a methodology
              document released with the first confirmed series.
            </p>
          </div>
          <dl className="lg:col-span-5 grid grid-cols-2 gap-gutter-md bg-soft-tint border border-border-subtle rounded p-gutter-lg self-start">
            {facts.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <dt className="font-mono text-caption uppercase tracking-widest text-text-secondary">
                  {k}
                </dt>
                <dd className="font-label text-label-md text-text-primary">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="latest-release" tone="slate" label="Latest release">
        <h2 className="font-headline text-headline-md text-text-primary">Series</h2>
        <IndexChart index={index} />
        {index.series.length > 1 && (
          <p className="font-mono text-caption text-text-secondary">
            Unit: index points.{index.seriesNote ? ` ${index.seriesNote}.` : ''}
          </p>
        )}
      </Section>

      <Section id="framework">
        <h2 className="font-headline text-headline-md text-text-primary">
          Framework and dimensions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {index.dimensions.map((d, n) => (
            <div
              key={d.name}
              className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-spm-tangerine"
            >
              <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">
                Dimension {n + 1}
              </span>
              <h3 className="font-title text-title-lg text-text-primary">{d.name}</h3>
              <p className="font-body text-body-sm text-text-secondary">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="slate" label="Method and limitations">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {[
            ['Method', indexMethod],
            ['Limitations', indexLimitations],
          ].map(([h, items]) => (
            <div key={h as string} className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-text-primary">{h as string}</h2>
              <ul className="flex flex-col gap-gutter-sm">
                {(items as string[]).map((t) => (
                  <li
                    key={t}
                    className="flex gap-gutter-sm items-start font-body text-body-md text-text-primary"
                  >
                    <Icon name="check" className="text-[18px] text-spm-tangerine mt-1" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="downloads">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-text-primary">Downloads</h2>
              <p className="font-body text-body-sm text-text-secondary">
                {index.version ? `Series version: ${index.version}` : 'Documents are published with each release'}
                {index.releaseDate ? ` · released ${formatDate(index.releaseDate)}` : ''}
              </p>
            </div>
            <IndexDownloads downloads={index.downloads} />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="relative bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="flex items-center gap-gutter-xs font-headline text-headline-sm text-text-primary">
                  <Icon name="format_quote" className="text-[22px] text-spm-tangerine" />
                  How to cite
                </h2>
                <CopyButton text={citation} />
              </div>
              <blockquote className="bg-surface border border-border-subtle rounded-sm p-gutter-md font-mono text-body-sm text-text-primary leading-relaxed select-all">
                {citation}
              </blockquote>
              <p className="flex items-start gap-gutter-xs font-body text-body-sm text-text-secondary">
                <Icon name="info" className="text-[16px] mt-0.5 shrink-0" />
                <span>
                  Cite the series version and release date, not the webpage. Figures may be revised
                  between versions.
                </span>
              </p>
            </div>

            <div className="bg-deep-navy text-on-midnight-navy rounded p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">
                  Data and media enquiries
                </span>
                <p className="font-body text-body-md text-on-midnight-navy/80 text-pretty">
                  Questions about the {index.code} series, custom extracts or interview requests.
                </p>
              </div>
              <a
                href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`${index.code} data enquiry`)}`}
                className="group inline-flex items-center gap-gutter-sm self-start rounded-sm bg-spm-tangerine px-gutter-md py-gutter-sm font-label text-label-md text-on-primary transition-colors hover:bg-tangerine-ember"
              >
                <Icon name="mail" className="text-[18px]" />
                <span className="break-all">{site.contact.email}</span>
                <Icon
                  name="arrow_forward"
                  className="text-[16px] transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <Link
                href="/contact"
                className="self-start font-label text-label-sm text-on-midnight-navy/80 underline underline-offset-4 hover:text-spm-tangerine"
              >
                Or use the contact form
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
