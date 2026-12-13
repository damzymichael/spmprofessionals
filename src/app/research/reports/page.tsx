import type { Metadata } from 'next'

import { CollectionPage } from '@/components/CollectionPage'
import { reports } from '@/content/research'

export const metadata: Metadata = {
  title: 'Reports │ Research',
  description:
    'Detailed research, analysis and recommendations on economic performance, public policy, institutional development and sustainable growth.',
}

export default function ReportsPage() {
  return (
    <CollectionPage
      title="Reports"
      crumbs={[{ label: 'Research', href: '/research' }, { label: 'Reports' }]}
      standfirst="Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth. Reports may be produced through commissioned assignments, collaborative research or SPM's independent research programme."
      recordFields={[
        'Summary',
        'Key findings',
        'Methodology',
        'Authors',
        'Publication date',
        'Geographic and time coverage',
        'Source notes',
        'Full report download',
      ]}
      records={reports}
      emptyTitle="[Published reports to be supplied]"
      emptyBody="[Approved reports will be listed here with title, summary, authors, publication date and download.]"
    />
  )
}
