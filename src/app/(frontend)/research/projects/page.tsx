import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Funded Projects',
  description:
    'SPM undertakes and collaborates on research and development projects supported by institutional, public, private or development-sector partners.',
}

export default async function FundedProjectsPage() {
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'projects' as never,
    where: {
      and: [
        { _status: { equals: 'published' } },
        { fundedProject: { equals: true } },
        { confidentiality: { not_equals: 'hidden' } },
      ],
    } as never,
    limit: 24,
  })
  const projects = (res.docs || []) as Array<Record<string, unknown>>

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[{ label: 'Research', href: '/research' }, { label: 'Funded Projects' }]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Funded Projects</h1>
          <p className="text-base text-white/85 leading-relaxed">
            SPM undertakes and collaborates on research and development projects supported by
            institutional, public, private or development-sector partners. This section presents
            projects for which public disclosure has been authorised.
          </p>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <article
                  key={String(p.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 space-y-3"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                    {String(p.sector || '')}
                  </span>
                  <h2 className="font-title text-lg font-bold text-deep-navy">
                    <Link
                      href={`/track-record/projects/${p.slug}`}
                      className="hover:text-spm-tangerine"
                    >
                      {String(p.title)}
                    </Link>
                  </h2>
                  <p className="text-sm text-text-secondary line-clamp-3">{String(p.summary || '')}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 text-center">
              <p className="text-sm text-text-secondary">
                Authorised funded research projects will appear here once published.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
