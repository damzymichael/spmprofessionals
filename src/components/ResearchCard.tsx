import Link from 'next/link'

import { researchHref, type ResearchRecord } from '@/content/research'

export function ResearchCard({ record, tint = false }: { record: ResearchRecord; tint?: boolean }) {
  return (
    <Link
      href={researchHref(record)}
      className={`group ${tint ? 'bg-soft-tint' : 'bg-surface'} border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm transition-colors hover:border-spm-tangerine`}
    >
      <span className="font-label text-label-sm text-text-secondary">
        {record.type} · {record.date}
      </span>
      <h3 className="font-headline text-headline-sm text-text-primary group-hover:text-spm-tangerine transition-colors">{record.title}</h3>
      <p className="font-body text-body-sm text-text-secondary flex-1">{record.summary}</p>
      <div className="flex flex-wrap items-center justify-between gap-gutter-xs pt-gutter-sm border-t border-border-subtle">
        <span className="font-caption text-caption text-text-secondary">{record.byline}</span>
        <span className="font-caption text-caption text-spm-tangerine">{record.topic}</span>
      </div>
    </Link>
  )
}

export function ResearchGrid({ records, tint }: { records: ResearchRecord[]; tint?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
      {records.map((r) => (
        <ResearchCard key={r.slug} record={r} tint={tint} />
      ))}
    </div>
  )
}
