import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RenderBlocks } from '@/blocks/RenderBlocks'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Paul Alaje Colloquium',
  description: 'Paul Alaje Colloquium — Knowledge & Engagement.',
}

export default async function ColloquiumLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const sp = await searchParams
  const payload = await getPayload({ config: configPromise })

  const whereEditions: Array<Record<string, unknown>> = [{ _status: { equals: 'published' } }]
  if (sp.status) whereEditions.push({ status: { equals: sp.status } })

  const [pageRes, editionsRes] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'colloquium' } },
      limit: 1,
    }),
    payload.find({
      collection: 'colloquium-editions' as never,
      where: { and: whereEditions } as never,
      limit: 24,
    }),
  ])

  const pageDoc = pageRes.docs?.[0] as unknown as
    | { title?: string; layout?: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }> }
    | undefined
  const editions = (editionsRes.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-3">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: pageDoc?.title || 'Paul Alaje Colloquium' },
            ]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            {pageDoc?.title || 'Paul Alaje Colloquium'}
          </h1>
        </div>
      </section>

      {Array.isArray(pageDoc?.layout) && pageDoc.layout.length > 0 ? (
        <RenderBlocks blocks={pageDoc.layout} />
      ) : (
        <section className="py-12 bg-surface">
          <div className="container max-w-3xl">
            <div className="rounded-lg border border-deep-navy/15 bg-porcelain-slate p-6">
              <p className="text-sm sm:text-base text-text-primary">
                Information for this section will be published soon.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Editions list — auto-hides when empty */}
      {editions.length > 0 && (
        <section className="py-12 bg-porcelain-slate border-t border-border-subtle">
          <div className="container space-y-6">
            <h2 className="font-display text-2xl font-bold text-deep-navy">Colloquium Editions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {editions.map((ed) => (
                <article
                  key={String(ed.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 space-y-3"
                >
                  {Boolean(ed.status) && (
                    <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                      {String(ed.status)}
                    </span>
                  )}
                  <h3 className="font-title text-lg font-bold text-deep-navy">
                    <Link href={`/colloquium/${ed.slug}`} className="hover:text-spm-tangerine">
                      {String(ed.title)}
                    </Link>
                  </h3>
                  {Boolean(ed.theme) && (
                    <p className="text-sm text-text-secondary">{String(ed.theme)}</p>
                  )}
                  <p className="text-xs text-text-secondary">
                    {[ed.dates, ed.venue].filter(Boolean).join(' • ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
