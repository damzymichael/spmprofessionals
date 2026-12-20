import type { ResearchSection } from '@/content/research'
import { getPublications, getResearchFilters } from '@/lib/research'

import { ResearchLibrary } from './ResearchLibrary'
import { CtaBand, EmptyState, PageHero, Section } from './ui'

/** Listing page for one research section (Reports, or Working Papers & Policy Briefs) with search and filters. */
export async function ResearchPage({
  section,
  title,
  crumbs,
  standfirst,
  emptyTitle,
  emptyBody,
}: {
  section: ResearchSection
  title: string
  crumbs: { label: string; href?: string }[]
  standfirst: string
  emptyTitle: string
  emptyBody: string
}) {
  const [records, filters] = await Promise.all([getPublications({ section }), getResearchFilters(section)])
  return (
    <>
      <PageHero title={title} crumbs={crumbs} standfirst={standfirst} />
      <Section>
        {records.length ? (
          <ResearchLibrary records={records} types={filters.types} topics={filters.topics} />
        ) : (
          <EmptyState title={emptyTitle} body={emptyBody} />
        )}
      </Section>
      <CtaBand />
    </>
  )
}
