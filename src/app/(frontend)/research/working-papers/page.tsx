import type { Metadata } from 'next'

import { CollectionPage } from '@/components/CollectionPage'
import { workingPapers } from '@/content/research'

export const metadata: Metadata = {
  title: 'Working Papers & Policy Briefs │ Research',
  description: 'Working papers and policy briefs communicate emerging analysis, research findings and policy implications.',
}

export default function WorkingPapersPage() {
  return (
    <CollectionPage
      title="Working Papers & Policy Briefs"
      crumbs={[{ label: 'Research', href: '/research' }, { label: 'Working Papers & Policy Briefs' }]}
      standfirst="Working papers and policy briefs communicate emerging analysis, research findings and policy implications. Working papers may present ongoing or preliminary research and are identified as such. Policy briefs translate evidence into concise findings and options for decision-makers."
      recordFields={['Series', 'Author(s)', 'Date', 'Version', 'Abstract', 'Keywords', 'References', 'Disclaimer']}
      records={workingPapers}
      emptyTitle="[Working papers and policy briefs to be supplied]"
      emptyBody="[Approved working papers and policy briefs will be listed here with series, authors, date and version.]"
    />
  )
}
