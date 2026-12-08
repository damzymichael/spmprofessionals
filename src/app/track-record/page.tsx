import type { Metadata } from 'next'

import { CardLink, CtaBand, Icon, PageHero, Section, SectionHeading } from '@/components/ui'
import { partnerLabels, trackRecordSections } from '@/content/site'

export const metadata: Metadata = {
  title: 'Projects, Case Studies & Impact │ SPM Professionals',
  description:
    "Track Record demonstrates SPM Professionals' experience through documented assignments, research outputs, collaborations and results.",
}

export default function TrackRecordPage() {
  return (
    <>
      <PageHero
        title="Track Record"
        crumbs={[{ label: 'Track Record' }]}
        standfirst="Track Record demonstrates SPM Professionals' experience through documented assignments, research outputs, collaborations and results. The purpose of this section is to provide visitors with a clear and verifiable understanding of the organisation's work."
      />

      <Section id="our-experience">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">Our experience</h2>
            <p className="font-body text-body-lg text-text-primary">
              SPM Professionals brings together experience across economic and financial analysis, research, policy
              advisory, organisational development, capacity building and development-focused assignments. Our
              multidisciplinary approach allows us to work across sectors and engage with challenges that require both
              technical analysis and practical understanding.
            </p>
          </div>
          <div className="lg:col-span-5 bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
            <Icon name="verified" className="text-[28px] text-deep-navy" />
            <p className="font-mono text-body-sm text-text-secondary">
              [Verified years of operation, number of completed assignments, geographic reach, sectors served, team
              capability and client categories — with the period and method used to calculate each figure]
            </p>
          </div>
        </div>
      </Section>

      <section id="impact-snapshot" className="bg-midnight-navy text-on-midnight-navy py-section border-b border-mid-navy">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg">Impact snapshot</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            {['Research outputs completed', 'People trained', 'Institutions supported', 'Evaluations completed'].map((k) => (
              <div key={k} className="flex flex-col gap-gutter-xs border-t border-on-midnight-navy/20 pt-gutter-md">
                <span className="font-display text-display-lg-mobile text-spm-tangerine">[Figure]</span>
                <span className="font-title text-title-lg">{k}</span>
                <span className="font-mono text-caption text-on-midnight-navy/70">[Period, source and method]</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="our-impact">
        <SectionHeading
          title="Our impact"
          intro="We assess our contribution through the quality and usefulness of our research, the relevance of our advice, the capabilities strengthened through training and the results documented through project monitoring and evaluation. Our impact reporting focuses on evidence, transparency and learning."
        />
        <p className="font-body text-body-lg text-text-secondary max-w-prose">
          Impact is not measured by activity alone. We seek to understand whether the work produced useful outputs,
          strengthened decisions or contributed to meaningful and sustainable change.
        </p>
      </Section>

      <Section tone="slate" label="Track record sections">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Explore our track record</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {trackRecordSections.map((t) => (
            <CardLink key={t.slug} href={`/track-record/${t.slug}`} icon={t.icon} iconClass="bg-porcelain-slate text-deep-navy" title={t.title} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">What clients say</h2>
            <blockquote className="bg-soft-tint border border-border-subtle rounded-sm p-gutter-xl flex flex-col gap-gutter-md">
              <Icon name="format_quote" className="text-[28px] text-deep-navy/30" />
              <p className="font-headline text-body-lg text-text-primary">[Approved exact testimonial text]</p>
              <footer className="font-body text-body-sm text-text-secondary pt-gutter-md border-t border-border-subtle">
                <span className="block font-bold text-text-primary">[Full name]</span>
                <span>[Position], [Organisation]</span>
              </footer>
            </blockquote>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">How we label relationships</h2>
            <ul className="flex flex-wrap gap-gutter-sm">
              {partnerLabels.map((l) => (
                <li key={l} className="px-gutter-sm py-gutter-xs rounded-sm bg-porcelain-slate border border-border-subtle font-label text-label-sm text-deep-navy">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
