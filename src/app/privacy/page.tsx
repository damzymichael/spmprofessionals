import type { Metadata } from 'next'

import { PageHero, Placeholder, Section } from '@/components/ui'

export const metadata: Metadata = { title: 'Privacy Policy' }

const topics = [
  'Data collected through this website (contact and newsletter forms)',
  'Purposes and lawful basis for processing',
  'Retention periods',
  'Processors and third-party services (form service, newsletter platform, hosting, analytics)',
  'Cookies and analytics',
  'Your rights',
  'Contact details and complaint routes',
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} standfirst="[Legally reviewed privacy notice to be supplied]" />
      <Section>
        <div className="flex flex-col gap-gutter-lg max-w-3xl">
          {topics.map((t) => (
            <div key={t} className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-deep-navy">{t}</h2>
              <Placeholder>[Approved wording]</Placeholder>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
