import type { Metadata } from 'next'

import { CtaBand, Icon, PageHero, Placeholder, Section, SectionHeading } from '@/components/ui'
import { partnerLabels } from '@/content/site'

export const metadata: Metadata = {
  title: 'About SPM Professionals │ Our Mission, Vision & Team',
  description:
    'SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance.',
}

const values = [
  ['Hard Work', 'We approach assignments with diligence, discipline and commitment to delivering work of appropriate quality.'],
  ['Excellence', 'We pursue high standards in analysis, professional conduct, communication and service delivery.'],
  ['Leverage', 'We use knowledge, partnerships, technology and available resources intelligently to create value.'],
  ['Professionalism', 'We act with competence, accountability, respect and integrity in our relationships and work.'],
  ['Enthusiasm', 'We bring energy, curiosity and a constructive attitude to challenges and opportunities.'],
  ['Respect', 'We value people, institutions, diverse perspectives and the contexts in which our partners operate.'],
  ['Stewardship', 'We use entrusted resources responsibly and seek to create sustainable value.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SPM Professionals"
        crumbs={[{ label: 'About' }]}
        standfirst="SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance. Our work spans economic research and analysis, policy advisory, development consulting, public health, environment and climate, data and statistics, capacity building, and monitoring and evaluation."
      />

      <section id="who-we-are" className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">Who we are</h2>
            <p className="font-body text-body-lg text-text-primary text-pretty">
              We bring together professional expertise and analytical methods to support assignments that require clear
              thinking, reliable evidence and practical implementation. We work with public institutions, private
              organisations and development stakeholders to examine problems, assess options and design context-sensitive
              responses. Our work may involve research and diagnostics, policy and strategy development, programme design,
              data analysis, institutional strengthening, training, and evaluation.
            </p>
            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
              <h3 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">How we work</h3>
              <p className="font-body text-body-lg text-text-secondary text-pretty">
                We begin by understanding the client&apos;s objectives, operating environment and constraints. We then
                define the questions that need to be answered, select appropriate methods, engage relevant stakeholders and
                develop outputs that are useful for decision-making. We value clarity, professional integrity, collaboration
                and solutions that are appropriate to the context.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <Icon name="balance" className="text-[28px] text-deep-navy" />
              <p className="font-standfirst text-body-md lg:text-standfirst text-deep-navy text-pretty">
                At SPM, we believe that good decisions depend on credible evidence, capable institutions and the effective
                application of knowledge. We seek to connect these elements through research, advisory services and
                development practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="vision-mission" aria-label="Vision and mission" className="bg-porcelain-slate py-section-lg border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div className="bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">Our vision</h2>
            <p className="font-headline text-headline-sm text-text-primary text-pretty">
              To become Africa&apos;s leading developer of human capacity, businesses, economies and financial systems,
              empowering growth across the public and private sectors.
            </p>
          </div>
          <div className="bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">Our mission</h2>
            <p className="font-headline text-headline-sm text-text-primary text-pretty">
              To help governments, institutions, businesses and individuals build excellent, high-performing and
              self-sustaining systems through sound strategies, professional expertise and recognised good practices.
            </p>
          </div>
        </div>
      </section>

      <Section id="values" label="Values">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">Our values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {values.map(([title, body], i) => (
            <article
              key={title}
              className={`bg-soft-tint border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-sm ${
                i === values.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <h3 className="font-title text-title-lg text-deep-navy">{title}</h3>
              <p className="font-body text-body-md text-text-secondary max-w-prose text-pretty">{body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="leadership-team" tone="slate">
        <SectionHeading
          title="Leadership team"
          intro="Our leadership team brings together professional experience and specialist perspectives across research, economics, finance, policy, data and organisational development. The team provides strategic direction, technical oversight and leadership for the delivery of SPM's programmes and assignments."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {[1, 2, 3].map((n) => (
            <article key={n} className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col">
              <div className="bg-placeholder-bg border-b border-placeholder-border min-h-[220px] flex flex-col items-center justify-center gap-gutter-xs">
                <Icon name="person" className="text-[40px] text-text-secondary" />
                <span className="font-mono text-label-sm text-text-secondary">[Headshot]</span>
              </div>
              <div className="p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-deep-navy">[Full name]</h3>
                  <span className="font-label text-label-sm text-text-secondary">[Official title]</span>
                  <p className="font-body text-body-sm text-text-secondary pt-gutter-sm text-pretty">
                    [100–150-word approved biography covering professional focus, relevant qualifications, experience,
                    selected assignments or publications, and role at SPM]
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-border-subtle">
                  <span className="font-caption text-caption text-deep-navy">[Expertise]</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="institutional-partnerships">
        <SectionHeading
          title="Institutional partnerships"
          intro="Complex economic and development challenges require collaboration across disciplines and institutions. SPM Professionals values partnerships that strengthen research, technical delivery, knowledge exchange and institutional capacity."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <div className="bg-soft-tint border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-deep-navy">Partnership approach</h3>
            <p className="font-body text-body-md text-text-secondary">
              We seek to work with universities, research institutions, public agencies, professional organisations,
              development partners, civil-society organisations and private-sector institutions where shared objectives and
              complementary expertise create value.
            </p>
          </div>
          <div className="bg-soft-tint border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-deep-navy">Collaboration areas</h3>
            <p className="font-body text-body-md text-text-secondary">
              Potential areas of collaboration include joint research, commissioned studies, policy dialogue, technical
              assistance, training, data initiatives, programme evaluation and knowledge dissemination.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {[0, 1, 2, 3].map((n) => (
            <article key={n} className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col">
              <Placeholder className="rounded-none border-0 border-b min-h-[120px]">[Partner logo]</Placeholder>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="self-start px-gutter-xs py-0.5 rounded-sm bg-porcelain-slate font-label text-label-sm text-deep-navy">
                  {partnerLabels[n]}
                </span>
                <h3 className="font-title text-title-lg text-deep-navy">[Partner name]</h3>
                <p className="font-body text-body-sm text-text-secondary">[Relationship description and collaboration period]</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
