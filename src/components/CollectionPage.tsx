import type { ReactNode } from 'react'

import type { ResearchRecord } from '@/content/research'

import { ResearchGrid } from './ResearchCard'
import { CtaBand, EmptyState, Icon, PageHero, Section } from './ui'

type Crumb = { label: string; href?: string }

/** Listing page for a content collection that has optional records; shows an empty state until records exist. */
export function CollectionPage({
  title,
  crumbs,
  standfirst,
  extra,
  recordFields,
  emptyTitle,
  emptyBody,
  records,
  children,
}: {
  title: string
  crumbs: Crumb[]
  standfirst: string
  extra?: string
  recordFields?: string[]
  emptyTitle: string
  emptyBody: ReactNode
  records?: ResearchRecord[]
  children?: ReactNode
}) {
  return (
    <>
      <PageHero title={title} crumbs={crumbs} standfirst={standfirst}>
        {extra && <p className="font-body text-body-md text-on-midnight-navy/80 max-w-prose">{extra}</p>}
      </PageHero>
      <Section>
        {records?.length ? (
          <ResearchGrid records={records} />
        ) : (
          <EmptyState title={emptyTitle} body={emptyBody} />
        )}
        {recordFields && !records?.length && (
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-deep-navy">Each record includes</h2>
            <ul className="flex flex-wrap gap-gutter-xs">
              {recordFields.map((f) => (
                <li
                  key={f}
                  className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-sm bg-porcelain-slate font-body text-body-sm text-deep-navy"
                >
                  <Icon name="check" className="text-[16px] text-spm-tangerine" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
        {children}
      </Section>
      <CtaBand />
    </>
  )
}
