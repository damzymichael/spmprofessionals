import type { Metadata } from 'next'

import { CardLink, CtaBand, PageHero, Section } from '@/components/ui'
import { services } from '@/content/site'

export const metadata: Metadata = {
  title: 'Our Services │ Economic Research, Policy & Development Consulting',
  description:
    'SPM Professionals provides research, advisory and development services to help organisations understand complex issues, strengthen performance and make informed decisions.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        crumbs={[{ label: 'Services' }]}
        standfirst="SPM Professionals provides research, advisory and development services to help organisations understand complex issues, strengthen performance and make informed decisions. Our multidisciplinary approach connects analysis with practical recommendations, institutional capability and measurable learning."
      />
      <Section id="services-grid" label="Services">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {services.map((s) => (
            <CardLink key={s.slug} href={`/services/${s.slug}`} icon={s.icon} iconClass={s.iconClass} title={s.title} body={s.summary} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  )
}
