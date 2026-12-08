import type { Metadata } from 'next'
import Link from 'next/link'

import { ArrowLink, CtaBand, Icon, PageHero, Section, SectionHeading } from '@/components/ui'
import { indices } from '@/content/site'

export const metadata: Metadata = {
  title: 'Research & Publications │ SPM Professionals',
  description:
    'SPM Professionals conducts and supports applied research that contributes to a clearer understanding of economic, social, institutional and development challenges.',
}

const collections = [
  {
    id: 'reports',
    title: 'Reports',
    href: '/research/reports',
    tone: 'slate' as const,
    intro:
      "Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth. Reports may be produced through commissioned assignments, collaborative research or SPM's independent research programme.",
  },
  {
    id: 'working-papers',
    title: 'Working Papers & Policy Briefs',
    href: '/research/working-papers',
    tone: 'white' as const,
    intro:
      'Working papers and policy briefs communicate emerging analysis, research findings and policy implications. Working papers may present ongoing or preliminary research and are identified as such. Policy briefs translate evidence into concise findings and options for decision-makers.',
  },
  {
    id: 'funded-projects',
    title: 'Funded Projects',
    href: '/research/projects',
    tone: 'slate' as const,
    intro:
      'SPM undertakes and collaborates on research and development projects supported by institutional, public, private or development-sector partners. This section presents projects for which public disclosure has been authorised.',
  },
]

export default function ResearchPage() {
  return (
    <>
      <PageHero
        title="Research"
        crumbs={[{ label: 'Research' }]}
        standfirst="SPM Professionals conducts and supports applied research that contributes to a clearer understanding of economic, social, institutional and development challenges. Our research is designed to generate credible evidence, inform policy and strategy, and make complex findings accessible to decision-makers and the wider public."
      >
        <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">
          Explore our economic intelligence products, research reports, working papers, policy briefs and funded research
          projects.
        </p>
      </PageHero>

      <Section id="economic-intelligence">
        <SectionHeading
          title="SPM Economic Intelligence"
          intro="SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues. It brings together index development, quantitative analysis, research publications and data-led communication."
          action={<ArrowLink href="/research/economic-intelligence">Discover SPM Economic Intelligence</ArrowLink>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {indices.map((i) => (
            <Link
              key={i.code}
              href={`/research/indices/${i.slug}`}
              className={`group bg-soft-tint border border-border-subtle border-t-4 ${i.accent} rounded p-gutter-lg flex flex-col gap-gutter-sm hover:border-deep-navy`}
            >
              <span className="font-mono text-mono-lg text-deep-navy">{i.code}</span>
              <span className="font-mono text-body-sm text-text-secondary">[Full index name to be confirmed]</span>
              <span className="inline-flex items-center gap-1 font-label text-label-sm text-deep-navy group-hover:text-spm-tangerine pt-gutter-sm">
                View profile <Icon name="arrow_forward" className="text-[16px]" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {collections.map((c) => (
        <Section key={c.id} id={c.id} tone={c.tone}>
          <SectionHeading title={c.title} intro={c.intro} action={<ArrowLink href={c.href}>Browse {c.title.toLowerCase()}</ArrowLink>} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {[1, 2, 3].map((n) => (
              <article
                key={n}
                className={`${c.tone === 'slate' ? 'bg-surface' : 'bg-soft-tint'} border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm`}
              >
                <span className="font-label text-label-sm text-text-secondary">[Type] · [Date]</span>
                <h3 className="font-headline text-headline-sm text-text-primary">[Title]</h3>
                <p className="font-body text-body-sm text-text-secondary">[Summary]</p>
                <span className="font-caption text-caption text-text-secondary pt-gutter-sm border-t border-border-subtle">
                  [Author(s)]
                </span>
              </article>
            ))}
          </div>
        </Section>
      ))}

      <CtaBand />
    </>
  )
}
