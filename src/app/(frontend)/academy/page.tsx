import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RenderBlocks } from '@/blocks/RenderBlocks'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'SPM-Academy',
  description: 'SPM-Academy — Knowledge & Engagement.',
}

export default async function AcademyLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; status?: string }>
}) {
  const sp = await searchParams
  const payload = await getPayload({ config: configPromise })

  const whereProg: Array<Record<string, unknown>> = [{ _status: { equals: 'published' } }]
  if (sp.category) whereProg.push({ category: { contains: sp.category } })
  if (sp.status) whereProg.push({ status: { equals: sp.status } })

  const [pageRes, progRes] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'academy' } },
      limit: 1,
    }),
    payload.find({
      collection: 'academy-programmes' as never,
      where: { and: whereProg } as never,
      limit: 24,
    }),
  ])

  const pageDoc = pageRes.docs?.[0] as unknown as
    | { title?: string; layout?: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }> }
    | undefined
  const programmes = (progRes.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-3">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: pageDoc?.title || 'SPM-Academy' },
            ]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            {pageDoc?.title || 'SPM-Academy'}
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

      {/* Programmes list — auto-hides when empty */}
      {programmes.length > 0 && (
        <section className="py-12 bg-porcelain-slate border-t border-border-subtle">
          <div className="container space-y-6">
            <h2 className="font-display text-2xl font-bold text-deep-navy">Programmes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programmes.map((p) => (
                <article
                  key={String(p.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 space-y-3"
                >
                  <div className="flex flex-wrap gap-2 text-xs">
                    {Boolean(p.category) && (
                      <span className="font-bold uppercase tracking-wider text-spm-tangerine">
                        {String(p.category)}
                      </span>
                    )}
                    {Boolean(p.status) && (
                      <span className="rounded bg-porcelain-slate px-2 py-0.5 capitalize font-bold text-deep-navy">
                        {String(p.status)}
                      </span>
                    )}
                  </div>
                  <h3 className="font-title text-lg font-bold text-deep-navy">
                    <Link href={`/academy/${p.slug}`} className="hover:text-spm-tangerine">
                      {String(p.title)}
                    </Link>
                  </h3>
                  {Boolean(p.description) && (
                    <p className="text-sm text-text-secondary line-clamp-3">
                      {String(p.description)}
                    </p>
                  )}
                  <p className="text-xs text-text-secondary">
                    {[p.deliveryMode, p.duration, p.dates].filter(Boolean).join(' • ')}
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
