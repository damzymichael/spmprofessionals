import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ResearchDetail, relatedFor } from '@/components/ResearchDetail'
import { reports, workingPapers } from '@/content/research'

const records = workingPapers
const all = [...reports, ...workingPapers]

export function generateStaticParams() {
  return records.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const record = records.find((r) => r.slug === slug)
  if (!record) return {}
  return { title: `${record.title} │ Research`, description: record.summary }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const record = records.find((r) => r.slug === slug)
  if (!record) notFound()
  return (
    <ResearchDetail
      record={record}
      collection={{ label: 'Working Papers & Policy Briefs', href: '/research/working-papers' }}
      related={relatedFor(record, all)}
    />
  )
}
