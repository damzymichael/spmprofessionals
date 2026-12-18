import type { Metadata } from 'next'
import Link from 'next/link'

import { NewsletterForm } from '@/components/Forms'
import { InsightCard } from '@/components/InsightCard'
import { PageHero, Section } from '@/components/ui'
import { InsightsEmptyState } from '@/components/InsightsEmptyState'
import { insightCategories } from '@/content/site'
import { getInsights, pickFeatured } from '@/lib/insights'

export const metadata: Metadata = {
  title: 'Economic Insights & Policy Perspectives │ SPM Professionals',
  description:
    "Insights is SPM Professionals' public knowledge and commentary platform, translating research, data and professional experience into clear analysis.",
}

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

export default async function InsightPage() {
  const { featured, rest } = pickFeatured(await getInsights())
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
        {featured ? (
          <InsightCard article={featured} featured />
        ) : (
          <InsightsEmptyState slots={1} />
        )}
      </Section>

      <Section id="categories" tone="slate" label="Latest articles">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Latest articles</h2>
        <nav aria-label="Insight categories">
          <ul className="flex flex-wrap gap-gutter-sm">
            <li>
              <span
                aria-current="page"
                className="inline-flex items-center min-h-10 px-gutter-md rounded-full bg-spm-tangerine text-white border border-spm-tangerine font-label text-label-sm"
              >
                All
              </span>
            </li>
            {insightCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/insight/${c.slug}`}
                  className="inline-flex items-center min-h-10 px-gutter-md rounded-full bg-surface border border-border-subtle font-label text-label-sm text-text-primary hover:border-spm-tangerine hover:text-spm-tangerine"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {rest.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {rest.map((a) => (
              <InsightCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <InsightsEmptyState
            title={featured ? 'More articles coming soon' : undefined}
            body={
              featured
                ? 'Further analysis will appear here as it is published. Browse the categories above or subscribe below.'
                : undefined
            }
          />
        )}
      </Section>

      <section id="newsletter-signup" aria-label="SPM Newsletter" className="bg-surface py-section border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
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
