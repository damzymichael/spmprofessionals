import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { IndexChart } from '@/components/IndexViz'
import { ArrowLink, Icon, PageHero, Section } from '@/components/ui'
import { indexLimitations, indexMethod, indices, site } from '@/content/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return indices.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const index = indices.find((i) => i.slug === slug)
  if (!index) return {}
  return {
    title: `${index.code} — ${index.name} │ SPM Economic Intelligence`,
    description: index.purpose,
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
            {[
              ['Coverage', index.coverage],
              ['Frequency', index.frequency],
              ['Latest (illustrative)', `${index.latest.period} · ${index.latest.value}`],
              ['Change', `${index.latest.change} on previous release`],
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
      </Section>

      <Section id="latest-release" tone="slate" label="Latest release">
        <h2 className="font-headline text-headline-md text-text-primary">Series</h2>
        <IndexChart index={index} />
        <p className="font-mono text-caption text-text-secondary">
          Values are illustrative and shown for layout only. Unit: index points.
        </p>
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

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-text-primary">Downloads</h2>
            {['Methodology document', 'Technical data file', 'Release briefing'].map((d) => (
              <div
                key={d}
                className="flex items-center justify-between gap-gutter-md bg-surface border border-border-subtle rounded-sm p-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <Icon name="description" className="text-[22px] text-text-primary" />
                  <span className="font-label text-label-md text-text-primary">{d}</span>
                </div>
                <span className="font-mono text-caption text-text-secondary">Pending release</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-text-primary">How to cite</h2>
              <p className="font-mono text-body-sm text-text-secondary">
                SPM Professionals (year). {index.code} — {index.name}. SPM Economic Intelligence,
                Abuja. Series version and release date must be quoted.
              </p>
              <p className="font-body text-body-sm text-text-secondary">
                Cite the version, not the webpage.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-text-primary">
                Data and media enquiries
              </h2>
              <p className="font-body text-body-md text-text-secondary">
                Email: <span className="font-mono">{site.contact.email}</span>
              </p>
              <ArrowLink href="/contact" className="self-start">
                Contact our team
              </ArrowLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
