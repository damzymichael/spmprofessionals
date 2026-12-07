import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Our case studies provide a closer look at selected assignments and the methods used to address specific challenges.',
}

export default async function CaseStudiesListingPage() {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'case-studies' as never,
    where: { _status: { equals: 'published' } } as never,
    limit: 24,
  })
  const items = (res.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[{ label: 'Track Record', href: '/track-record' }, { label: 'Case Studies' }]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Case Studies</h1>
          <p className="text-base text-white/85 leading-relaxed">
            Our case studies provide a closer look at selected assignments and the methods used to
            address specific challenges. They explain the context, the work undertaken and the
            evidence available on outputs and outcomes.
          </p>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((c) => (
                <article
                  key={String(c.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 space-y-3"
                >
                  {Boolean(c.sector) && (
                    <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                      {String(c.sector)}
                    </span>
                  )}
                  <h2 className="font-title text-lg font-bold text-deep-navy">
                    <Link
                      href={`/track-record/case-studies/${c.slug}`}
                      className="hover:text-spm-tangerine"
                    >
                      {String(c.title)}
                    </Link>
                  </h2>
                  <p className="text-sm text-text-secondary line-clamp-3">
                    {String(c.challenge || '')}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 text-center">
              <p className="text-sm text-text-secondary">
                Approved case studies will appear here once published.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
