import type { Metadata } from 'next'

import { PageHero, Placeholder, Section } from '@/components/ui'

export const metadata: Metadata = { title: 'Terms of Use' }

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Use" crumbs={[{ label: 'Terms of Use' }]} standfirst="[Legally reviewed terms of use to be supplied]" />
      <Section>
        <div className="max-w-3xl">
          <Placeholder tall>[Approved terms of use]</Placeholder>
        </div>
      </Section>
    </>
  )
}
