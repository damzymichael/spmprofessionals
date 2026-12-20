import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ResearchDetail } from '@/components/ResearchDetail'
import { getPublication, getPublications } from '@/lib/research'

const SECTION = 'working-papers' as const

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 43200 // twice a day; admin edits refresh pages immediately

// Publications come from Payload and are rendered on first visit, then cached.
export const dynamicParams = true
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const record = await getPublication(SECTION, slug)
  if (!record) return {}
  return { title: `${record.title} │ Research`, description: record.summary }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const record = await getPublication(SECTION, slug)
  if (!record) notFound()
  const others = await getPublications({ section: SECTION, limit: 4 })
  return <ResearchDetail record={record} related={others.filter((r) => r.slug !== record.slug).slice(0, 3)} />
}
