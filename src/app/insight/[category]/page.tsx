import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EmptyState, PageHero, Section, cn } from '@/components/ui'
import { InsightCard } from '@/components/InsightCard'
import { insightArticles } from '@/content/insights'
import { insightCategories } from '@/content/site'

type Props = { params: Promise<{ category: string }> }

export function generateStaticParams() {
  return insightCategories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const c = insightCategories.find((x) => x.slug === category)
  if (!c) return {}
  return { title: `${c.title} │ Insights`, description: c.description }
}

export default async function InsightCategoryPage({ params }: Props) {
  const { category } = await params
  const c = insightCategories.find((x) => x.slug === category)
  if (!c) notFound()
  const articles = insightArticles.filter((a) => a.category === c.slug)

  return (
    <>
      <PageHero title={c.title} crumbs={[{ label: 'Insight', href: '/insight' }, { label: c.title }]} standfirst={c.description} />
      <Section>
        <nav aria-label="Insight categories">
          <ul className="flex flex-wrap gap-gutter-sm">
            {insightCategories.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/insight/${x.slug}`}
                  aria-current={x.slug === c.slug ? 'page' : undefined}
                  className={cn(
                    'inline-flex items-center min-h-[40px] px-gutter-md rounded-full border font-label text-label-sm',
                    x.slug === c.slug
                      ? 'bg-spm-tangerine text-white border-spm-tangerine'
                      : 'bg-surface text-text-primary border-border-subtle hover:border-spm-tangerine hover:text-spm-tangerine',
                  )}
                >
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {articles.map((a) => (
              <InsightCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <EmptyState
            className="py-16 lg:py-24"
            title={`No ${c.title.toLowerCase()} published yet`}
            body="New articles in this category will appear here. In the meantime, browse all insights."
          />
        )}
      </Section>
    </>
  )
}
