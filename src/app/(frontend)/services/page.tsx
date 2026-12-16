import type { Metadata } from 'next'

import Link from 'next/link'

import { CtaBand, Icon, PageHero, Section, cn } from '@/components/ui'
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine active:scale-[0.99]"
            >
              <span
                className={cn(
                  'w-14 h-14 rounded-md inline-flex items-center justify-center transition-colors duration-300 group-hover:bg-spm-tangerine! group-hover:text-white!',
                  s.iconClass ?? 'bg-tangerine-glow text-spm-tangerine',
                )}
              >
                <Icon name={s.icon} className="text-[28px]" />
              </span>
              <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy group-hover:text-spm-tangerine">
                {s.title}
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-text-primary text-pretty grow">{s.summary}</p>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-deep-navy group-hover:text-spm-tangerine">
                Learn more
                <Icon name="arrow_forward" className="text-[18px] transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  )
}
