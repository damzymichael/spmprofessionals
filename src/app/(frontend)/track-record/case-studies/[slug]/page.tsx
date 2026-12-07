import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'case-studies' as never,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
    limit: 1,
  })
  const doc = res.docs?.[0] as { title?: string; challenge?: string } | undefined
  return { title: doc?.title || 'Case Study', description: doc?.challenge }
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'case-studies' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
  })
  const doc = res.docs?.[0] as Record<string, unknown> | undefined
  if (!doc) notFound()

  const sections = [
    { label: 'The Challenge', value: doc.challenge },
    { label: 'Context', value: doc.context },
    { label: 'Objectives', value: doc.objectives },
    { label: 'Scope', value: doc.scope },
    { label: 'SPM’s Role', value: doc.spmRole },
    { label: 'Approach & Methodology', value: doc.methods },
    { label: 'Key Activities', value: doc.activities },
    { label: 'Deliverables', value: doc.deliverables },
    { label: 'Outcomes & Supporting Evidence', value: doc.outcomes },
    { label: 'Evidence Basis', value: doc.evidence },
    { label: 'Lessons Learned', value: doc.lessons },
    { label: 'Limitations & Caveats', value: doc.limitations },
  ].filter((s) => Boolean(s.value))

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Track Record', href: '/track-record' },
              { label: 'Case Studies', href: '/track-record/case-studies' },
              { label: String(doc.title || '') },
            ]}
            dark
          />
          {Boolean(doc.sector) && (
            <span className="text-xs font-bold uppercase tracking-wider text-tangerine-ember">
              {String(doc.sector)}
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{String(doc.title || '')}</h1>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-4xl space-y-8">
          {sections.map((s) => (
            <div key={s.label} className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-deep-navy">{s.label}</h2>
              <p className="text-base text-text-secondary leading-relaxed whitespace-pre-line">
                {String(s.value)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
