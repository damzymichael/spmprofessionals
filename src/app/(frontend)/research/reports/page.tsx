import type { Metadata } from 'next'

import { ResearchPage } from '@/components/ResearchPage'

export const metadata: Metadata = {
  title: 'Reports │ Research',
  description:
    'Detailed research, analysis and recommendations on economic performance, public policy, institutional development and sustainable growth.',
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default function ReportsPage() {
  return (
    <ResearchPage
      section="reports"
      title="Reports"
      crumbs={[{ label: 'Research', href: '/research' }, { label: 'Reports' }]}
      standfirst="Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth. Reports may be produced through commissioned assignments, collaborative research or SPM's independent research programme."
      emptyTitle="Reports are being prepared"
      emptyBody="Published reports will be listed here with their summary, authors, publication date and download."
    />
  )
}
