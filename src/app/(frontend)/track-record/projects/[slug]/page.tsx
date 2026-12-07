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
    collection: 'projects' as never,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
    limit: 1,
  })
  const doc = res.docs?.[0] as { title?: string; summary?: string } | undefined
  return { title: doc?.title || 'Project', description: doc?.summary }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'projects' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    where: {
      and: [
        { slug: { equals: decodeURIComponent(slug) } },
        { confidentiality: { not_equals: 'hidden' } },
      ],
    } as never,
  })

  const project = res.docs?.[0] as Record<string, unknown> | undefined
  if (!project) notFound()

  const isAnonymised = project.confidentiality === 'anonymised'

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Track Record', href: '/track-record' },
              { label: 'Projects', href: '/track-record/projects' },
              { label: String(project.title || '') },
            ]}
            dark
          />
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-tangerine-ember">
              {String(project.sector || '')}
            </span>
            <span className="rounded bg-white/10 px-2.5 py-0.5 capitalize">
              {String(project.status || '')}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {String(project.title || '')}
          </h1>
          <div className="flex flex-wrap gap-4 text-xs text-white/75">
            {Boolean(project.countryLocation) && <span>Location: {String(project.countryLocation)}</span>}
            {Boolean(project.period) && <span>Period: {String(project.period)}</span>}
            {Boolean(project.spmRole) && <span>SPM Role: {String(project.spmRole)}</span>}
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-4xl space-y-8">
          {isAnonymised ? (
            <div className="rounded-lg bg-porcelain-slate border border-border-subtle p-4 text-sm text-deep-navy">
              Note: Client and identifying details for this assignment have been withheld due to
              confidentiality obligations.
            </div>
          ) : (
            Boolean(project.clientFunderDisclosure) && (
              <div className="rounded-lg bg-porcelain-slate border border-border-subtle p-4 text-sm">
                <strong className="text-deep-navy">Client / Funder:</strong>{' '}
                {String(project.clientFunderDisclosure)}
              </div>
            )
          )}

          {[
            { label: 'Summary', value: project.summary },
            { label: 'Objectives', value: project.objectives },
            { label: 'Methods & Approach', value: project.methods },
            { label: 'Outputs & Deliverables', value: project.outputs },
            { label: 'Outcomes & Evidence', value: project.outcomes },
          ]
            .filter((s) => Boolean(s.value))
            .map((s) => (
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
