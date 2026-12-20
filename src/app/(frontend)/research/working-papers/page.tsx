import type { Metadata } from 'next'

import { ResearchPage } from '@/components/ResearchPage'

export const metadata: Metadata = {
  title: 'Working Papers & Policy Briefs │ Research',
  description: 'Working papers and policy briefs communicate emerging analysis, research findings and policy implications.',
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default function WorkingPapersPage() {
  return (
    <ResearchPage
      section="working-papers"
      title="Working Papers & Policy Briefs"
      crumbs={[{ label: 'Research', href: '/research' }, { label: 'Working Papers & Policy Briefs' }]}
      standfirst="Working papers and policy briefs communicate emerging analysis, research findings and policy implications. Working papers may present ongoing or preliminary research and are identified as such. Policy briefs translate evidence into concise findings and options for decision-makers."
      emptyTitle="Working papers and policy briefs are being prepared"
      emptyBody="Published working papers and policy briefs will be listed here with their series, authors and date."
    />
  )
}
