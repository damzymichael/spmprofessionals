import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CtaBand, PageHero, Section } from '@/components/ui'
import { ProjectList } from '@/components/ProjectList'
import { projectsIntro } from '@/content/projects'
import { getProjects } from '@/lib/projects'
import { trackRecordSections } from '@/content/site'
import { getTestimonials } from '@/lib/testimonials'
import { getCaseStudies } from '@/lib/caseStudies'
import { CaseStudiesEmptyState, CaseStudyList } from '@/components/CaseStudies'
import { TestimonialGrid, TestimonialsEmptyState } from '@/components/Testimonials'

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

async function CaseStudies() {
  const caseStudies = await getCaseStudies()
  return (
    <div className="flex flex-col gap-gutter-xl">
      <p className="font-body text-body-lg text-text-secondary max-w-prose">
        A case study is only useful if it is honest about attribution. Each one sets out the challenge, method, outputs
        and evidence, and states the limitation as well as the result. Where client confidentiality applies, the client
        is withheld.
      </p>
      {caseStudies.length ? <CaseStudyList caseStudies={caseStudies} /> : <CaseStudiesEmptyState />}
    </div>
  )
}

async function Testimonials() {
  const testimonials = await getTestimonials()
  return testimonials.length ? (
    <TestimonialGrid testimonials={testimonials} />
  ) : (
    <TestimonialsEmptyState />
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

const bodies: Record<string, () => ReactNode | Promise<ReactNode>> = {
  projects: Projects,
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
