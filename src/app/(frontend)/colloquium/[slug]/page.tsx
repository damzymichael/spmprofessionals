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
    collection: 'colloquium-editions' as never,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
    limit: 1,
  })
  const doc = res.docs?.[0] as { title?: string; theme?: string } | undefined
  return { title: doc?.title || 'Colloquium Edition', description: doc?.theme || undefined }
}

export default async function ColloquiumEditionPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'colloquium-editions' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    depth: 2,
    where: { slug: { equals: decodeURIComponent(slug) } } as never,
  })
  const ed = res.docs?.[0] as Record<string, unknown> | undefined
  if (!ed) notFound()

  const speakers = ((ed.speakers as Array<{ name?: string; title?: string; consentToPublish?: boolean }>) || []).filter(
    (s) => s?.consentToPublish,
  )
  const additionalDetails =
    (ed.additionalDetails as Array<{ label: string; value: unknown }> | undefined) || []
  const regLink = ed.registrationLink as LinkFieldValue

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: 'Paul Alaje Colloquium', href: '/colloquium' },
              { label: String(ed.title || '') },
            ]}
            dark
          />
          {Boolean(ed.status) && (
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-tangerine-ember">
              {String(ed.status)}
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{String(ed.title || '')}</h1>
          {Boolean(ed.theme) && <p className="text-lg text-white/85">{String(ed.theme)}</p>}
          {Boolean(ed.dates || ed.venue) && (
            <p className="text-sm text-white/75">
              {[ed.dates, ed.venue].filter(Boolean).map(String).join(' • ')}
            </p>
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
          {Boolean(ed.body) && (
            <div className="prose prose-slate max-w-none">
              <RichText data={ed.body as never} enableGutter={false} />
            </div>
          )}

          {Boolean(ed.programme) && (
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-deep-navy">Programme</h2>
              <div className="prose prose-slate max-w-none">
                <RichText data={ed.programme as never} enableGutter={false} />
              </div>
            </div>
          )}

          {speakers.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-deep-navy">Speakers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {speakers.map((s, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-border-subtle bg-white p-4 space-y-1"
                  >
                    <strong className="text-deep-navy block">{s.name}</strong>
                    {s.title && <span className="text-xs text-text-secondary">{s.title}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {additionalDetails.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-deep-navy">Details</h2>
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
