import Link from 'next/link'

import { type InsightArticle, formatInsightDate, insightHref } from '@/content/insights'
import { insightCategories } from '@/content/site'
import { Chip, Icon, cn } from './ui'

export function categoryOf(slug: string) {
  return insightCategories.find((c) => c.slug === slug)
}

/** Whole-card link to an insight article, with lift/border/arrow hover feedback. */
export function InsightCard({ article, featured }: { article: InsightArticle; featured?: boolean }) {
  const cat = categoryOf(article.category)
  return (
    <Link
      href={insightHref(article)}
      className={cn(
        'group bg-surface border border-border-subtle rounded-md flex flex-col justify-between gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine active:scale-[0.98]',
        featured ? 'p-gutter-xl lg:p-12' : 'p-gutter-lg',
      )}
    >
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          {cat && <Chip className={cat.chip}>{cat.title}</Chip>}
          <span className="font-caption text-caption text-text-secondary">{article.readingTime} read</span>
        </div>
        <h3
          className={cn(
            'font-headline text-text-primary transition-colors group-hover:text-spm-tangerine text-balance',
            featured ? 'text-headline-md lg:text-headline-lg' : 'text-headline-sm',
          )}
        >
          {article.title}
        </h3>
        <p className={cn('font-body text-text-secondary text-pretty', featured ? 'text-body-lg' : 'text-body-sm')}>
          {article.standfirst}
        </p>
      </div>
      <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-border-subtle">
        <span className="font-caption text-caption text-text-secondary">
          <span className="text-text-primary">{article.author}</span> ·{' '}
          <time dateTime={article.date}>{formatInsightDate(article.date)}</time>
        </span>
        <span className="inline-flex items-center gap-1 font-label text-label-sm text-text-primary group-hover:text-spm-tangerine transition-colors shrink-0">
          Read
          <Icon name="arrow_forward" className="text-[16px] transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
