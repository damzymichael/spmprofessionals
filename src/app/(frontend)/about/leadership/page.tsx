import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RenderBlocks } from '@/blocks/RenderBlocks'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Leadership Team',
  description:
    'Our leadership team brings together professional experience and specialist perspectives across research, economics, finance, policy, data and organisational development.',
}

export default async function LeadershipPage() {
  const payload = await getPayload({ config: configPromise })

  const [pageRes, peopleRes] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'leadership' } },
      limit: 1,
    }),
    payload.find({
      collection: 'people' as never,
      where: {
        and: [
          { consentToPublish: { equals: true } },
          { categories: { contains: 'leadership' } },
        ],
      } as never,
      sort: 'order',
      limit: 50,
      depth: 1,
    }),
  ])

  const pageDoc = pageRes.docs?.[0] as unknown as
    | { title?: string; layout?: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }> }
    | undefined
  const people = (peopleRes.docs || []) as Array<{
    id: string
    name: string
    title?: string | null
    bio?: string | null
    credentials?: string | null
    photo?: { url?: string | null; alt?: string | null; isDecorative?: boolean | null } | null
    expertise?: Array<{ area: string }> | null
  }>

  return (
    <div className="pb-16">
      <section className="bg-porcelain-slate border-b border-border-subtle py-12">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs items={[{ label: 'About', href: '/about' }, { label: 'Leadership Team' }]} />
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-navy">
            {pageDoc?.title || 'Leadership Team'}
          </h1>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
            Our leadership team brings together professional experience and specialist perspectives
            across research, economics, finance, policy, data and organisational development. The
            team provides strategic direction, technical oversight and leadership for the delivery
            of SPM’s programmes and assignments.
          </p>
        </div>
      </section>

      {Array.isArray(pageDoc?.layout) && pageDoc.layout.length > 0 && (
        <RenderBlocks blocks={pageDoc.layout} />
      )}

      {people.length > 0 ? (
        <section className="py-12 lg:py-16 bg-surface">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {people.map((person) => (
                <article
                  key={person.id}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col gap-4"
                >
                  {person.photo?.url && (
                    <img
                      src={person.photo.url}
                      alt={person.photo.isDecorative ? '' : person.photo.alt || person.name}
                      className="w-full h-56 object-cover rounded"
                    />
                  )}
                  <div className="space-y-1">
                    <h2 className="font-title text-lg font-bold text-deep-navy">{person.name}</h2>
                    {person.title && (
                      <p className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                        {person.title}
                      </p>
                    )}
                    {person.credentials && (
                      <p className="text-xs text-text-secondary">{person.credentials}</p>
                    )}
                  </div>
                  {person.bio && (
                    <p className="text-sm text-text-secondary leading-relaxed">{person.bio}</p>
                  )}
                  {Array.isArray(person.expertise) && person.expertise.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {person.expertise.map((e, i) => (
                        <span
                          key={i}
                          className="rounded bg-porcelain-slate px-2.5 py-1 text-xs text-deep-navy"
                        >
                          {e.area}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-12 bg-surface">
          <div className="container max-w-3xl">
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-6 space-y-2">
              <p className="text-sm text-text-primary">
                Verified leadership profiles will be published here once approved.
              </p>
              <Link
                href="/contact"
                className="inline-block text-sm font-bold text-spm-tangerine hover:underline"
              >
                Contact SPM Professionals →
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
