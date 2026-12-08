import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EmptyState, PageHero, Section, cn } from '@/components/ui'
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
                      ? 'bg-deep-navy text-on-secondary border-deep-navy'
                      : 'bg-surface text-deep-navy border-border-subtle hover:border-deep-navy',
                  )}
                >
                  {x.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <EmptyState
          title={`[${c.title} articles to be supplied]`}
          body="[Approved articles will appear here with headline, standfirst, author, publication date, category and sources.]"
        />
      </Section>
    </>
  )
}
