import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Editorial Board — SPM-JARD',
  description: 'Editorial leadership and board members for SPM-JARD.',
}

export default async function EditorialBoardPage() {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'editorial-board' as never,
    where: { consentConfirmed: { equals: true } } as never,
    sort: 'order',
    limit: 50,
    depth: 1,
  })
  const members = (res.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-porcelain-slate border-b border-border-subtle py-12">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: 'SPM Journal', href: '/journal' },
              { label: 'Editorial Board' },
            ]}
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-navy">
            Editorial Board
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            The editorial board provides scholarly oversight, editorial direction and stewardship
            for SPM-JARD. Board members are listed only after formal appointment and consent to
            publish.
          </p>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container">
          {members.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((m) => (
                <article
                  key={String(m.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 space-y-2"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                    {String(m.role || '')}
                  </span>
                  <h2 className="font-title text-lg font-bold text-deep-navy">
                    {String(m.name || '')}
                  </h2>
                  <p className="text-sm text-text-secondary">
                    {[m.affiliation, m.country].filter(Boolean).join(', ')}
                  </p>
                  {Boolean(m.expertise) && (
                    <p className="text-xs text-text-secondary pt-1">{String(m.expertise)}</p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-6 max-w-2xl">
              <p className="text-sm text-text-primary">
                Confirmed editorial board members will be published here once appointments and
                consents are finalised.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
