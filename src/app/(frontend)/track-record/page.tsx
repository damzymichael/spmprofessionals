import type { Metadata } from 'next'

import { TestimonialCard } from '@/components/Testimonials'
import { ArrowLink, CardLink, CtaBand, Icon, PageHero, Section, SectionHeading } from '@/components/ui'
import { experienceFacts, trackRecordSections } from '@/content/site'
import { partnerRelationships } from '@/collections/Partners'
import { getTestimonials } from '@/lib/testimonials'

export const metadata: Metadata = {
  title: 'Projects, Case Studies & Impact │ SPM Professionals',
  description:
    "Track Record demonstrates SPM Professionals' experience through documented assignments, research outputs, collaborations and results.",
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default async function TrackRecordPage() {
  const [testimonial] = await getTestimonials()
  return (
    <>
      <PageHero
        title="Track Record"
        crumbs={[{ label: 'Track Record' }]}
        standfirst="Track Record demonstrates SPM Professionals' experience through documented assignments, research outputs, collaborations and results. The purpose of this section is to provide visitors with a clear and verifiable understanding of the organisation's work."
      />

      <Section id="our-experience">
        <div className="flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">Our experience</h2>
              <p className="font-body text-body-lg text-text-primary">
                SPM Professionals brings together experience across economic and financial analysis, research, policy
                advisory, organisational development, capacity building and development-focused assignments. Our
                multidisciplinary approach allows us to work across sectors and engage with challenges that require both
                technical analysis and practical understanding.
              </p>
            </div>
            <p className="lg:col-span-5 flex gap-gutter-sm items-start font-body text-body-sm text-text-secondary bg-porcelain-slate border border-border-subtle rounded-md p-gutter-md">
              <Icon name="verified" className="text-[20px] text-deep-navy shrink-0 mt-0.5" />
              <span>
                Every figure states the period it covers and how it was counted, so it can be checked against our
                records.
              </span>
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {experienceFacts.map((f) => (
              <div
                key={f.label}
                className="group bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine/40"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-label text-label-md text-text-primary">{f.label}</dt>
                  <span className="w-10 h-10 rounded-full bg-spm-tangerine/10 text-spm-tangerine inline-flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-spm-tangerine group-hover:text-on-primary">
                    <Icon name={f.icon} className="text-[20px]" />
                  </span>
                </div>
                <dd className="font-display text-headline-md lg:text-headline-lg text-deep-navy leading-tight">
                  {f.value}
                </dd>
                <dd className="mt-auto pt-gutter-sm border-t border-border-subtle flex flex-col gap-1">
                  <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">{f.period}</span>
                  <span className="font-body text-body-sm text-text-secondary text-pretty">{f.method}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <section id="impact-snapshot" className="bg-midnight-navy text-on-midnight-navy py-section border-b border-mid-navy">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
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
            <CardLink key={t.slug} href={`/track-record/${t.slug}`} icon={t.icon} title={t.title} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">What clients say</h2>
            {testimonial ? (
              <TestimonialCard t={testimonial} />
            ) : (
              <div className="bg-soft-tint border border-dashed border-placeholder-border rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
                <Icon name="format_quote" className="text-[28px] text-deep-navy/30" />
                <p className="font-body text-body-md text-text-secondary">
                  Client feedback will appear here once testimonials are approved for publication.
                </p>
              </div>
            )}
            <ArrowLink href="/track-record/testimonials" className="self-start">
              View all testimonials
            </ArrowLink>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-deep-navy">How we label relationships</h2>
            <ul className="flex flex-wrap gap-gutter-sm">
              {partnerRelationships.map(({ label: l }) => (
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
