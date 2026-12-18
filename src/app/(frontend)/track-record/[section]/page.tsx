import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CtaBand, EmptyState, Icon, PageHero, Placeholder, Section } from '@/components/ui'
import { IndexCard, IndicesEmptyState } from '@/components/IndexViz'
import { ProjectList } from '@/components/ProjectList'
import { projectsIntro } from '@/content/projects'
import { getProjects } from '@/lib/projects'
import { partnerLabels, trackRecordSections } from '@/content/site'
import { getIndices } from '@/lib/indices'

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

async function Projects() {
  const projects = await getProjects()
  return (
    <>
      <div className="flex flex-col gap-gutter-xs max-w-prose">
        <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">{projectsIntro.eyebrow}</span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">{projectsIntro.title}</h2>
        <p className="font-body text-body-md text-text-secondary">{projectsIntro.body}</p>
      </div>
      <ProjectList projects={projects} />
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

// Copy from https://spm-insight-hub.base44.app/track-record/impact
const impactIndicators = [
  {
    name: 'Projects delivered',
    value: '1,262',
    definition: 'Assignments contracted and closed by SPM since inception.',
    source: 'SPM delivery records',
    period: 'Since inception to 2025',
  },
  {
    name: 'Years of practice',
    value: '15+',
    definition: 'Continuous years of contracted advisory, research and training delivery.',
    source: 'SPM corporate record',
    period: 'To 2025',
  },
  {
    name: 'Clients worldwide',
    value: '1,200+',
    definition: 'Distinct client organisations with at least one completed engagement.',
    source: 'SPM client register',
    period: 'Since inception to 2025',
  },
  {
    name: 'Specialist practices',
    value: '8',
    definition: 'Service lines with a named practice lead and documented methods.',
    source: 'SPM practice structure',
    period: 'Current',
  },
]

const outcomeAreas = [
  {
    area: 'Public finance',
    evidence: 'Revenue diagnostics adopted into state budget processes; reform sequencing agreed with finance ministries.',
    limits: 'Adoption is documented; fiscal outcomes are affected by factors outside the assignment.',
  },
  {
    area: 'Enterprise development',
    evidence: 'Programme designs and results frameworks adopted by development finance institutions.',
    limits: 'Enterprise growth is measured over multi-year periods and cannot be attributed to design alone.',
  },
  {
    area: 'Health financing',
    evidence: 'Costing models and financing options used in state health planning cycles.',
    limits: 'Coverage and health outcomes depend on delivery capacity beyond the analytical work.',
  },
  {
    area: 'Statistical systems',
    evidence: 'Indicator dictionaries and validation frameworks in use by partner institutions.',
    limits: 'Data quality improvements require sustained institutional maintenance.',
  },
]

function Impact() {
  return (
    <>
      <div className="flex flex-col gap-gutter-xs max-w-prose">
        <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">Our impact</span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
          Indicators, with their definitions attached.
        </h2>
        <p className="font-body text-body-md text-text-secondary">
          A number without a definition is decoration. Each indicator below states what it counts, where it comes from
          and the period it covers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {impactIndicators.map((i) => (
          <article
            key={i.name}
            className="group bg-surface border border-border-subtle border-t-4 border-t-spm-tangerine rounded-md p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-tangerine-glow"
          >
            <span className="font-display text-display-lg-mobile lg:text-display-lg text-spm-tangerine tabular-nums">
              {i.value}
            </span>
            <h3 className="font-label text-label-lg text-text-primary">{i.name}</h3>
            <p className="font-body text-body-sm text-text-secondary flex-1">{i.definition}</p>
            <dl className="grid grid-cols-1 gap-gutter-xs pt-gutter-sm border-t border-border-subtle">
              {[
                ['Source', i.source],
                ['Period', i.period],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <dt className="font-mono text-caption uppercase tracking-widest text-text-secondary">{k}</dt>
                  <dd className="font-body text-body-sm text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <p className="font-body text-body-sm text-text-secondary bg-soft-tint border-l-4 border-spm-tangerine p-gutter-md max-w-3xl">
        Indicators are reviewed annually. Values are restated if the underlying record is corrected, with the revision
        noted. No traffic, conversion or outcome target is published as a commitment.
      </p>

      <h2 className="font-headline text-headline-md text-text-primary pt-gutter-lg">Outcome evidence by area</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {outcomeAreas.map((o) => (
          <article
            key={o.area}
            className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine"
          >
            <h3 className="font-title text-title-lg text-text-primary">{o.area}</h3>
            <p className="font-body text-body-md text-text-primary">{o.evidence}</p>
            <p className="mt-auto font-body text-body-sm text-text-secondary bg-porcelain-slate rounded-sm p-gutter-sm">
              <span className="font-label text-text-primary">What this does not show: </span>
              {o.limits}
            </p>
          </article>
        ))}
      </div>
      <p className="font-body text-body-md text-text-secondary max-w-prose">
        Institutions considering an engagement can request the relevant project records and references under an
        appropriate confidentiality arrangement.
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

async function EconomicIntelligence() {
  const indices = await getIndices()
  if (!indices.length) return <IndicesEmptyState compact />
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
      {indices.map((i) => (
        <IndexCard key={i.code} index={i} compact />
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

const bodies: Record<string, () => ReactNode | Promise<ReactNode>> = {
  projects: Projects,
  'research-publications': Publications,
  'economic-intelligence': EconomicIntelligence,
  'client-engagements': Clients,
  partnerships: Partnerships,
  'case-studies': CaseStudies,
  testimonials: Testimonials,
  impact: Impact,
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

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
