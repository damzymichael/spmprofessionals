import React, { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Download } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { generateMeta } from '@/utilities/generateMeta'

export const revalidate = 60

const queryPubBySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'publications' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    depth: 2,
    where: { slug: { equals: slug } },
  })
  return (res.docs?.[0] as Record<string, unknown>) || null
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = await queryPubBySlug(decodeURIComponent(slug))
  if (!doc) return { title: 'Publication Not Found' }
  return generateMeta({ doc: doc as never })
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const pub = await queryPubBySlug(decodeURIComponent(slug))

  if (!pub) {
    notFound()
  }

  const authors = ((pub.authors as Array<{ name?: string; consentToPublish?: boolean }>) || []).filter(
    (a) => a?.consentToPublish,
  )
  const file = pub.file as {
    id?: string
    mimeType?: string
    filesize?: number
    filename?: string
  } | null

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Research', href: '/research' },
              { label: String(pub.title || '') },
            ]}
            dark
          />
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-tangerine-ember">
              {String(pub.type || '').replace('-', ' ')}
            </span>
            {pub.peerReviewed ? (
              <span className="rounded bg-white/15 px-2.5 py-0.5 font-bold text-white">
                Peer-Reviewed
              </span>
            ) : (
              <span className="rounded bg-white/10 px-2.5 py-0.5 text-white/80">
                Not Peer-Reviewed / Working Output
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{String(pub.title || '')}</h1>
          {authors.length > 0 && (
            <p className="text-sm text-white/85">
              By {authors.map((a) => a.name).join(', ')}
            </p>
          )}
          <div className="flex flex-wrap gap-4 text-xs text-white/70">
            {Boolean(pub.publicationDate) && (
              <span>
                Published:{' '}
                {new Date(String(pub.publicationDate)).toLocaleDateString('en-GB', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            )}
            {Boolean(pub.series) && <span>Series: {String(pub.series)}</span>}
            {Boolean(pub.geography) && <span>Geography: {String(pub.geography)}</span>}
            {Boolean(pub.periodCovered) && <span>Period: {String(pub.periodCovered)}</span>}
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-deep-navy">Abstract</h2>
              <p className="text-base text-text-secondary leading-relaxed whitespace-pre-line">
                {String(pub.abstract || '')}
              </p>
            </div>

            {Boolean(pub.methodologyNote) && (
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-deep-navy">Methodology</h2>
                <p className="text-base text-text-secondary leading-relaxed whitespace-pre-line">
                  {String(pub.methodologyNote)}
                </p>
              </div>
            )}

            {Boolean(pub.citation) && (
              <div className="rounded-lg bg-porcelain-slate border border-border-subtle p-5 space-y-2">
                <h2 className="font-title text-sm font-bold uppercase tracking-wider text-deep-navy">
                  Recommended Citation
                </h2>
                <p className="text-sm font-mono text-text-primary">{String(pub.citation)}</p>
              </div>
            )}

            {Boolean(pub.disclaimer) && (
              <p className="text-xs text-text-secondary italic border-t border-border-subtle pt-4">
                {String(pub.disclaimer)}
              </p>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-4">
            {file?.id && (
              <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-4">
                <h2 className="font-title text-base font-bold text-deep-navy">Download File</h2>
                <div className="text-xs text-text-secondary space-y-1 font-mono">
                  <p>
                    Format:{' '}
                    {file.mimeType?.includes('pdf')
                      ? 'PDF'
                      : file.filename?.split('.').pop()?.toUpperCase() || 'Document'}
                  </p>
                  {file.filesize && (
                    <p>Size: {(file.filesize / (1024 * 1024)).toFixed(2)} MB</p>
                  )}
                  {Boolean(pub.version) && <p>Version: {String(pub.version)}</p>}
                  {Boolean(pub.licence) && <p>Licence: {String(pub.licence)}</p>}
                  {Boolean(pub.doi) && <p>DOI: {String(pub.doi)}</p>}
                </div>
                <a
                  href={`/api/download/${file.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-spm-tangerine px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-tangerine-ember"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Full Document</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>
    </article>
  )
}
