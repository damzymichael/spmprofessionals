import type { Metadata } from 'next'

import { ArrowLink, CtaBand, EmptyState, PageHero, Section, SectionHeading } from '@/components/ui'
import { IndexCard, IndicesEmptyState } from '@/components/IndexViz'
import { ResearchGrid } from '@/components/ResearchCard'
import { getPublications } from '@/lib/research'
import { getIndices } from '@/lib/indices'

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
    section: 'reports' as const,
    intro:
      "Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth. Reports may be produced through commissioned assignments, collaborative research or SPM's independent research programme.",
  },
  {
    id: 'working-papers',
    title: 'Working Papers & Policy Briefs',
    href: '/research/working-papers',
    tone: 'white' as const,
    section: 'working-papers' as const,
    intro:
      'Working papers and policy briefs communicate emerging analysis, research findings and policy implications. Working papers may present ongoing or preliminary research and are identified as such. Policy briefs translate evidence into concise findings and options for decision-makers.',
  },
  // {
  //   id: 'funded-projects',
  //   title: 'Funded Projects',
  //   href: '/research/projects',
  //   tone: 'slate' as const,
  //   intro:
  //     'SPM undertakes and collaborates on research and development projects supported by institutional, public, private or development-sector partners. This section presents projects for which public disclosure has been authorised.',
  // },
]

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default async function ResearchPage() {
  const [indices, publications] = await Promise.all([getIndices(), getPublications()])
  return (
    <>
      <PageHero
        title="Research"
        crumbs={[{ label: 'Research' }]}
        standfirst="SPM Professionals conducts and supports applied research that contributes to a clearer understanding of economic, social, institutional and development challenges. Our research is designed to generate credible evidence, inform policy and strategy, and make complex findings accessible to decision-makers and the wider public."
      >
        <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">
          Explore our economic intelligence products, research reports, working papers, policy
          briefs and funded research projects.
        </p>
      </PageHero>

      <Section id="economic-intelligence">
        <SectionHeading
          title="SPM Economic Intelligence"
          intro="SPM Economic Intelligence is the research and analytical platform through which SPM develops and communicates structured evidence on economic, institutional and development issues. It brings together index development, quantitative analysis, research publications and data-led communication."
          action={
            <ArrowLink href="/research/economic-intelligence">
              Discover SPM Economic Intelligence
            </ArrowLink>
          }
        />
        {indices.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {indices.map((i) => (
              <IndexCard key={i.code} index={i} compact />
            ))}
          </div>
        ) : (
          <IndicesEmptyState compact />
        )}
      </Section>

      {collections.map((c) => (
        <Section key={c.id} id={c.id} tone={c.tone}>
          <SectionHeading
            title={c.title}
            intro={c.intro}
            action={<ArrowLink href={c.href}>Browse {c.title.toLowerCase()}</ArrowLink>}
          />
          {publications.some((r) => r.section === c.section) ? (
            <ResearchGrid
              records={publications.filter((r) => r.section === c.section).slice(0, 3)}
              tint={c.tone !== 'slate'}
            />
          ) : (
            <EmptyState
              title={`${c.title} are being prepared`}
              body="New publications will appear here as they are released."
            />
          )}
        </Section>
      ))}

      <CtaBand />
    </>
  )
}
