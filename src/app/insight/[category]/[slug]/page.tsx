import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { NewsletterForm } from '@/components/Forms'
import { InsightCard, categoryOf } from '@/components/InsightCard'
import { ArrowLink, PageHero, Section } from '@/components/ui'
import { formatInsightDate, insightArticles, insightDisclaimer } from '@/content/insights'

type Props = { params: Promise<{ category: string; slug: string }> }

function findArticle(category: string, slug: string) {
  return insightArticles.find((a) => a.slug === slug && a.category === category)
}

export function generateStaticParams() {
  return insightArticles.map((a) => ({ category: a.category, slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params
  const a = findArticle(category, slug)
  if (!a) return {}
  return { title: `${a.title} │ SPM Insight`, description: a.standfirst }
}

export default async function InsightArticlePage({ params }: Props) {
  const { category, slug } = await params
  const article = findArticle(category, slug)
  if (!article) notFound()
  const cat = categoryOf(article.category)
  const more = insightArticles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={cat?.title}
        title={article.title}
        standfirst={article.standfirst}
        crumbs={[
          { label: 'Insight', href: '/insight' },
          ...(cat ? [{ label: cat.title, href: `/insight/${cat.slug}` }] : []),
          { label: article.title },
        ]}
      >
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-white/15 max-w-3xl">
          {[
            ['Author', article.author],
            ['Role', article.role],
            ['Published', formatInsightDate(article.date)],
            ['Reading time', article.readingTime],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1">
              <dt className="font-mono text-caption uppercase tracking-widest text-on-midnight-navy/60">{k}</dt>
              <dd className="font-label text-label-md text-on-midnight-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-surface py-section-lg border-b border-border-subtle">
        <article className="max-w-[720px] mx-auto px-gutter-md lg:px-0 flex flex-col gap-gutter-lg">
          <p className="font-body text-body-lg lg:text-standfirst text-text-primary text-pretty first-letter:font-display first-letter:text-[3.5rem] first-letter:leading-none first-letter:float-left first-letter:mr-2 first-letter:text-spm-tangerine">
            {article.intro}
          </p>
          {article.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm lg:text-headline-md text-text-primary">{s.heading}</h2>
              <p className="font-body text-body-md lg:text-body-lg text-text-primary text-pretty">{s.body}</p>
            </section>
          ))}
          <footer className="mt-gutter-md pt-gutter-lg border-t border-border-subtle flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-text-primary">
              Published by SPM Professionals · {formatInsightDate(article.date)}
            </span>
            <p className="font-body text-body-sm text-text-secondary bg-soft-tint border-l-4 border-spm-tangerine p-gutter-md">
              {insightDisclaimer}
            </p>
            <ArrowLink href="/insight" className="self-start">
              Back to all insights
            </ArrowLink>
          </footer>
        </article>
      </section>

      <Section tone="slate" label="More insight">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">More insight</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {more.map((a) => (
            <InsightCard key={a.slug} article={a} />
          ))}
        </div>
      </Section>

      <Section label="The SPM briefing">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-center">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">The SPM briefing</span>
            <h2 className="font-headline text-headline-md text-text-primary">
              Receive new analysis, index releases and journal calls once a month.
            </h2>
          </div>
          <NewsletterForm />
        </div>
      </Section>
    </>
  )
}
