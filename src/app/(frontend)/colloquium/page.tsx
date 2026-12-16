import type { Metadata } from 'next'

import { EngagementPage } from '@/components/EngagementPage'

export const metadata: Metadata = {
  title: 'Paul Alaje Colloquium',
  description: 'The Paul Alaje Colloquium — part of SPM Professionals Knowledge & Engagement.',
}

export default function ColloquiumPage() {
  return (
    <EngagementPage
      title="Paul Alaje Colloquium"
      standfirst="[Official name, purpose, institutional ownership and positioning of the Colloquium]"
      intro="[Introduction explaining the Colloquium's objectives, themes and intended audience]"
      modules={[
        { heading: 'Upcoming edition', placeholder: '[Date, venue, theme and registration details]', icon: 'event' },
        { heading: 'Programme and speakers', placeholder: '[Approved agenda, speakers, moderators, biographies and affiliations]', icon: 'record_voice_over' },
        { heading: 'Proceedings and resources', placeholder: '[Keynote addresses, presentations, papers, reports or proceedings]', icon: 'description' },
        { heading: 'Media gallery', placeholder: '[Photographs, videos and media coverage with captions and credits]', icon: 'photo_library' },
        { heading: 'Announcements', placeholder: '[Latest Colloquium announcements]', icon: 'campaign' },
        { heading: 'Partnership and sponsorship', placeholder: '[Contact route for partnerships, sponsorship or participation]', icon: 'handshake' },
      ]}
      cardsHeading="Previous editions"
      cards={['[Edition / Year]', '[Edition theme]', '[Date] · [Venue]', '[Status]']}
    />
  )
}
