import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LinkButton } from '@/components/LinkButton'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import RichText from '@/components/RichText'
import type { LinkFieldValue } from '@/utilities/resolveLink'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'academy-programmes' as never,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
    limit: 1,
  })
  const doc = res.docs?.[0] as { title?: string; description?: string } | undefined
  return { title: doc?.title || 'Academy Programme', description: doc?.description || undefined }
}

export default async function AcademyProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'academy-programmes' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    depth: 2,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
  })
  const prog = res.docs?.[0] as Record<string, unknown> | undefined
  if (!prog) notFound()

  const objectives =
    (prog.learningObjectives as Array<{ objective: string }> | undefined) || []
  const trainers = ((prog.trainers as Array<{ name?: string; title?: string; consentToPublish?: boolean }>) || []).filter(
    (t) => t?.consentToPublish,
  )
  const additionalDetails =
    (prog.additionalDetails as Array<{ label: string; value: unknown }> | undefined) || []
  const regLink = prog.registrationLink as LinkFieldValue

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: 'SPM-Academy', href: '/academy' },
              { label: String(prog.title || '') },
            ]}
            dark
          />
          <div className="flex flex-wrap gap-2 text-xs">
            {Boolean(prog.category) && (
              <span className="font-bold uppercase tracking-wider text-tangerine-ember">
                {String(prog.category)}
              </span>
            )}
            {Boolean(prog.status) && (
              <span className="rounded bg-white/10 px-2.5 py-0.5 capitalize">
                {String(prog.status)}
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {String(prog.title || '')}
          </h1>
          {Boolean(prog.description) && (
            <p className="text-base sm:text-lg text-white/85">{String(prog.description)}</p>
          )}
          {regLink?.label && (
            <div className="pt-2">
              <LinkButton link={regLink} variant="primary" />
            </div>
          )}
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-4xl space-y-10">
          {Boolean(prog.body) && (
            <div className="prose prose-slate max-w-none">
              <RichText data={prog.body as never} enableGutter={false} />
            </div>
          )}

          {objectives.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-deep-navy">
                Learning Objectives
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-text-secondary">
                {objectives.map((o, i) => (
                  <li key={i}>{o.objective}</li>
                ))}
              </ul>
            </div>
          )}

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Target Audience', value: prog.audience },
              { label: 'Entry Requirements', value: prog.entryRequirements },
              { label: 'Delivery Mode', value: prog.deliveryMode },
              { label: 'Duration', value: prog.duration },
              { label: 'Scheduled Dates', value: prog.dates },
              { label: 'Fees', value: prog.fees },
              { label: 'Certificate Arrangement', value: prog.certificateArrangement },
            ]
              .filter((r) => Boolean(r.value))
              .map((r) => (
                <div key={r.label} className="rounded-lg border border-border-subtle bg-white p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                    {r.label}
                  </dt>
                  <dd className="text-sm text-deep-navy font-medium mt-1">{String(r.value)}</dd>
                </div>
              ))}
          </dl>

          {trainers.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-deep-navy">
                Trainers & Facilitators
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trainers.map((t, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border-subtle bg-white p-4 space-y-1"
                  >
                    <strong className="text-deep-navy block">{t.name}</strong>
                    {t.title && <span className="text-xs text-text-secondary">{t.title}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {additionalDetails.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-deep-navy">Additional Details</h2>
              <dl className="divide-y divide-border-subtle border-y border-border-subtle">
                {additionalDetails.map((row, idx) => (
                  <div key={idx} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="font-bold text-deep-navy">{row.label}</dt>
                    <dd className="sm:col-span-2 prose prose-slate prose-sm max-w-none">
                      <RichText data={row.value as never} enableGutter={false} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>
    </article>
  )
}
