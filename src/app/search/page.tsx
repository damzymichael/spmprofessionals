import type { Metadata } from 'next'
import { Suspense } from 'react'

import { PageHero, Section } from '@/components/ui'
import { SearchResults } from './SearchResults'

export const metadata: Metadata = { title: 'Search', robots: { index: false } }

export default function SearchPage() {
  return (
    <>
      <PageHero title="Search" crumbs={[{ label: 'Search' }]} />
      <Section>
        <Suspense>
          <SearchResults />
        </Suspense>
      </Section>
    </>
  )
}
