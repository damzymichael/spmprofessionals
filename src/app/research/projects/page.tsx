import type { Metadata } from 'next'

import { CollectionPage } from '@/components/CollectionPage'

export const metadata: Metadata = {
  title: 'Funded Projects │ Research',
  description:
    'Research and development projects supported by institutional, public, private or development-sector partners.',
}

export default function FundedProjectsPage() {
  return (
    <CollectionPage
      title="Funded Projects"
      crumbs={[{ label: 'Research', href: '/research' }, { label: 'Funded Projects' }]}
      standfirst="SPM undertakes and collaborates on research and development projects supported by institutional, public, private or development-sector partners. This section presents projects for which public disclosure has been authorised."
      recordFields={[
        'Research or development question',
        'Objectives',
        'Geographic scope',
        'Implementation period',
        "SPM's role",
        'Partners or funders (where approved)',
        'Methods',
        'Outputs and public deliverables',
      ]}
      emptyTitle="[Funded project profiles to be supplied]"
      emptyBody="[Projects approved for public disclosure will be listed here.]"
    />
  )
}
