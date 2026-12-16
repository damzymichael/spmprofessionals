import type { Metadata } from 'next'

import { EngagementPage } from '@/components/EngagementPage'

export const metadata: Metadata = {
  title: 'SPM-Academy',
  description: 'SPM-Academy — part of SPM Professionals Knowledge & Engagement.',
}

export default function AcademyPage() {
  return (
    <EngagementPage
      title="SPM-Academy"
      standfirst="[Purpose of SPM-Academy, target learners and relationship to SPM Professionals]"
      intro="[Introduction to the Academy's operating model and approved learning areas]"
      modules={[
        { heading: 'Learning areas', placeholder: '[Approved learning areas and programme categories]', icon: 'school' },
        { heading: 'Trainers and facilitators', placeholder: '[Approved biographies, expertise and photographs]', icon: 'person' },
        { heading: 'Registration', placeholder: '[Registration, payment (if applicable), attendance and assessment arrangements]', icon: 'how_to_reg' },
        { heading: 'Certificates', placeholder: '[Certificate arrangements — only as confirmed]', icon: 'workspace_premium' },
        { heading: 'Learning resources', placeholder: '[Resources approved for public access]', icon: 'menu_book' },
        { heading: 'Enquiries and applications', placeholder: '[Enquiry/application process and who manages submissions]', icon: 'contact_mail' },
      ]}
      cardsHeading="Programmes"
      cards={['[Programme category]', '[Programme title]', '[Delivery mode] · [Duration] · [Dates]', '[Fees where applicable]']}
    />
  )
}
