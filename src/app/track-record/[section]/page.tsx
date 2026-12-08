import type { ComponentType } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Chip, CtaBand, EmptyState, Icon, PageHero, Placeholder, Section } from '@/components/ui'
import { indices, partnerLabels, trackRecordSections } from '@/content/site'

type Props = { params: Promise<{ section: string }> }

export function generateStaticParams() {
  return trackRecordSections.map((t) => ({ section: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params
  const t = trackRecordSections.find((x) => x.slug === section)
  if (!t) return {}
  return { title: `${t.title} │ Track Record`, description: t.intro }
}

const caseStudySections = [
  'Title and sector',
  'The challenge',
  'Context and objectives',
  "SPM's role",
  'Approach and methodology',
  'Key activities',
  'Deliverables',
  'Outcomes and supporting evidence',
  'Lessons and limitations',
  'Related work',
]

function Projects() {
  return (
    <>
      <div className="flex flex-wrap gap-gutter-sm" aria-label="Project filters">
        {['Sector', 'Location', 'Status', 'Year'].map((f) => (
          <span key={f} className="inline-flex items-center gap-1 min-h-[40px] px-gutter-md rounded-sm bg-porcelain-slate border border-border-subtle font-label text-label-sm text-text-secondary">
            {f}: [All]
          </span>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {[1, 2, 3, 4].map((n) => (
          <article key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <Chip className="bg-status-success-bg text-status-success">[Completed / Ongoing]</Chip>
              <span className="font-mono text-caption text-text-secondary">[Implementation period]</span>
            </div>
            <h2 className="font-headline text-headline-sm text-text-primary">[Project title]</h2>
            <span className="font-caption text-caption text-text-secondary">
              [Sector] · [Country/location] · SPM role: [Role]
            </span>
            <p className="font-body text-body-sm text-text-secondary">[Short summary]</p>
            <Link href="/track-record/case-studies" className="inline-flex items-center gap-1 font-label text-label-sm text-deep-navy hover:text-spm-tangerine">
              Read case study <Icon name="arrow_forward" className="text-[16px]" />
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}

function CaseStudies() {
  return (
    <>
      <p className="font-body text-body-lg text-text-secondary max-w-prose">
        Each case study follows a consistent structure. Where client confidentiality applies, the case study is
        anonymised and identifying details are withheld.
      </p>
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
        {caseStudySections.map((s, i) => (
          <li key={s} className="flex items-start gap-gutter-sm bg-soft-tint border border-border-subtle rounded-sm p-gutter-md">
            <span className="w-7 h-7 shrink-0 rounded-full bg-deep-navy text-on-secondary inline-flex items-center justify-center font-mono text-label-sm">
              {i + 1}
            </span>
            <div className="flex flex-col">
              <span className="font-label text-label-md text-deep-navy">{s}</span>
              <span className="font-mono text-caption text-text-secondary">[To be supplied]</span>
            </div>
          </li>
        ))}
      </ol>
      <EmptyState title="[Published case studies to be supplied]" body="[Approved case studies will be listed here.]" />
    </>
  )
}

function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
      {[1, 2, 3].map((n) => (
        <blockquote key={n} className="bg-soft-tint border border-border-subtle rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <Icon name="format_quote" className="text-[28px] text-deep-navy/30" />
            <p className="font-headline text-body-lg text-text-primary">“[Approved exact testimonial text.]”</p>
          </div>
          <footer className="font-body text-body-sm text-text-secondary pt-gutter-md border-t border-border-subtle">
            <span className="block font-bold text-text-primary">[Full name]</span>
            <span>[Position], [Organisation]</span>
          </footer>
        </blockquote>
      ))}
    </div>
  )
}

function Impact() {
  const indicators = [
    'Research outputs completed',
    'Policy or strategy documents delivered',
    'People trained',
    'Institutions supported',
    'Evaluations completed',
    'Datasets or dashboards developed',
    'Geographic coverage',
    'Recommendations adopted (independently verified)',
  ]
  return (
    <>
      <div className="bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm max-w-3xl">
        <h2 className="font-headline text-headline-sm text-deep-navy">Impact framework</h2>
        <p className="font-body text-body-md text-text-secondary">
          We report inputs, activities, outputs and outcomes separately, with indicator definitions, baseline and endline
          where available, reporting period, source, methodology and limitations.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {indicators.map((i) => (
          <div key={i} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-display text-headline-md text-spm-tangerine">[Figure]</span>
            <span className="font-label text-label-md text-deep-navy">{i}</span>
            <span className="font-mono text-caption text-text-secondary">[Definition, period, source]</span>
          </div>
        ))}
      </div>
      <p className="font-body text-body-lg text-text-secondary max-w-prose">
        Impact is not measured by activity alone. We seek to understand whether the work produced useful outputs,
        strengthened decisions or contributed to meaningful and sustainable change.
      </p>
    </>
  )
}

function Partnerships() {
  return (
    <>
      <ul className="flex flex-wrap gap-gutter-sm">
        {partnerLabels.map((l) => (
          <li key={l} className="px-gutter-sm py-gutter-xs rounded-sm bg-porcelain-slate border border-border-subtle font-label text-label-sm text-deep-navy">
            {l}
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs">
            <Placeholder className="min-h-[80px]">[Logo]</Placeholder>
            <span className="font-title text-title-lg text-deep-navy">[Organisation name]</span>
            <span className="font-mono text-caption text-text-secondary">[Relationship label] · [Period]</span>
          </div>
        ))}
      </div>
    </>
  )
}

function Clients() {
  return (
    <>
      <p className="font-body text-body-lg text-text-secondary max-w-prose">
        Where confidentiality applies, engagements are described in anonymised form without details that could identify
        the client.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {[1, 2, 3].map((n) => (
          <div key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-text-secondary">[Client category]</span>
            <span className="font-title text-title-lg text-deep-navy">[Client name or anonymised description]</span>
            <span className="font-mono text-caption text-text-secondary">[Engagement type] · [Period]</span>
          </div>
        ))}
      </div>
    </>
  )
}

function EconomicIntelligence() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
      {indices.map((i) => (
        <Link
          key={i.code}
          href={`/research/indices/${i.slug}`}
          className={`bg-soft-tint border border-border-subtle border-t-4 ${i.accent} rounded p-gutter-lg flex flex-col gap-gutter-xs hover:border-deep-navy`}
        >
          <span className="font-mono text-mono-lg text-deep-navy">{i.code}</span>
          <span className="font-mono text-body-sm text-text-secondary">[Full index name]</span>
        </Link>
      ))}
    </div>
  )
}

function Publications() {
  return (
    <>
      <div className="flex flex-wrap gap-gutter-sm">
        {['Publication type', 'Topic', 'Year', 'Author', 'Sector', 'Geography'].map((f) => (
          <span key={f} className="inline-flex items-center min-h-[40px] px-gutter-md rounded-sm bg-porcelain-slate border border-border-subtle font-label text-label-sm text-text-secondary">
            {f}: [All]
          </span>
        ))}
      </div>
      <EmptyState
        title="[Research and publication records to be supplied]"
        body={
          <>
            Browse current outputs in{' '}
            <Link className="underline hover:text-spm-tangerine" href="/research/reports">
              Reports
            </Link>{' '}
            and{' '}
            <Link className="underline hover:text-spm-tangerine" href="/research/working-papers">
              Working Papers &amp; Policy Briefs
            </Link>
            .
          </>
        }
      />
    </>
  )
}

const bodies: Record<string, ComponentType> = {
  projects: Projects,
  'research-publications': Publications,
  'economic-intelligence': EconomicIntelligence,
  'client-engagements': Clients,
  partnerships: Partnerships,
  'case-studies': CaseStudies,
  testimonials: Testimonials,
  impact: Impact,
}

export default async function TrackSectionPage({ params }: Props) {
  const { section } = await params
  const t = trackRecordSections.find((x) => x.slug === section)
  if (!t) notFound()
  const Body = bodies[t.slug]

  return (
    <>
      <PageHero title={t.title} crumbs={[{ label: 'Track Record', href: '/track-record' }, { label: t.title }]} standfirst={t.intro} />
      <Section>
        <Body />
      </Section>
      <CtaBand />
    </>
  )
}
