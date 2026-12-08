import type { Metadata } from 'next'
import Link from 'next/link'

import { NewsletterForm } from '@/components/Forms'
import { Chip, PageHero, Placeholder, Section } from '@/components/ui'
import { insightCategories } from '@/content/site'

export const metadata: Metadata = {
  title: 'Economic Insights & Policy Perspectives │ SPM Professionals',
  description:
    "Insights is SPM Professionals' public knowledge and commentary platform, translating research, data and professional experience into clear analysis.",
}

export default function InsightPage() {
  return (
    <>
      <PageHero
        title="Insights"
        crumbs={[{ label: 'Insight' }]}
        standfirst="Insights is SPM Professionals' public knowledge and commentary platform. It translates research, data and professional experience into clear analysis for policymakers, business leaders, researchers, development practitioners, media and the interested public."
      >
        <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">
          Our editorial content is intended to inform discussion, explain evidence and make complex issues more accessible.
          Commentary is distinguished from formal research findings and official institutional positions.
        </p>
      </PageHero>

      <Section id="featured" label="Featured article">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Featured article</h2>
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center bg-soft-tint border border-border-subtle rounded-md overflow-hidden">
          <Placeholder icon="image" className="lg:col-span-6 rounded-none border-0 min-h-[260px] h-full">
            [Featured image with credit]
          </Placeholder>
          <div className="lg:col-span-6 p-gutter-xl flex flex-col gap-gutter-sm">
            <Chip className={insightCategories[0].chip}>[Category]</Chip>
            <h3 className="font-headline text-headline-md text-text-primary">[Featured article title to be supplied]</h3>
            <p className="font-body text-body-md text-text-secondary">[Standfirst summary to be supplied]</p>
            <span className="font-caption text-caption text-text-secondary">[Author] · [Date] · [Reading time]</span>
          </div>
        </article>
      </Section>

      <Section id="categories" tone="slate" label="Latest articles">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Latest articles</h2>
        <nav aria-label="Insight categories">
          <ul className="flex flex-wrap gap-gutter-sm">
            {insightCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/insight/${c.slug}`}
                  className="inline-flex items-center min-h-[40px] px-gutter-md rounded-full bg-surface border border-border-subtle font-label text-label-sm text-deep-navy hover:border-deep-navy hover:text-spm-tangerine"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {insightCategories.slice(0, 6).map((c) => (
            <article key={c.slug} className="bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <Chip className={c.chip}>{c.title}</Chip>
                <h3 className="font-headline text-headline-sm text-text-primary">[Article title to be supplied]</h3>
                <p className="font-body text-body-sm text-text-secondary">[Standfirst summary to be supplied]</p>
              </div>
              <span className="font-caption text-caption text-text-secondary pt-gutter-sm border-t border-border-subtle">
                [Author] · [Date] · [Reading time]
              </span>
            </article>
          ))}
        </div>
      </Section>

      <section id="newsletter-signup" aria-label="SPM Newsletter" className="bg-surface py-section border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Get research and insights that support better decisions.
            </h2>
            <p className="font-body text-body-lg text-text-secondary">
              Subscribe to the SPM newsletter for updates on economic intelligence, policy perspectives, research
              publications, journal announcements and upcoming events. You can unsubscribe at any time.
            </p>
          </div>
          <div className="lg:col-span-7 bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  )
}
