import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { NewsletterSignupForm } from '@/components/NewsletterSignupForm'
import RichText from '@/components/RichText'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { generateMeta } from '@/utilities/generateMeta'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const decoded = decodeURIComponent(slug)
  const payload = await getPayload({ config: configPromise })

  const catRes = await payload.find({
    collection: 'insight-categories' as never,
    where: { slug: { equals: decoded } } as never,
    limit: 1,
  })
  const cat = catRes.docs?.[0] as { title?: string; description?: string } | undefined
  if (cat) {
    return { title: cat.title, description: cat.description || undefined }
  }

  const artRes = await payload.find({
    collection: 'insights' as never,
    where: { slug: { equals: decoded } } as never,
    limit: 1,
  })
  const art = artRes.docs?.[0]
  if (art) {
    return generateMeta({ doc: art as never })
  }

  return { title: 'Insight Not Found' }
}

export default async function InsightCategoryOrArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ confirmed?: string; unsubscribed?: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const sp = await searchParams
  const decoded = decodeURIComponent(slug)
  const payload = await getPayload({ config: configPromise })

  // 1. Check if slug matches an Insight Category
  const catRes = await payload.find({
    collection: 'insight-categories' as never,
    where: { slug: { equals: decoded } } as never,
    limit: 1,
  })
  const category = catRes.docs?.[0] as
    | { id: string; title: string; slug: string; description?: string }
    | undefined

  if (category) {
    const articlesRes = await payload.find({
      collection: 'insights' as never,
      where: {
        and: [
          { _status: { equals: 'published' } },
          { category: { equals: category.id } },
        ],
      } as never,
      sort: '-publishedAt',
      limit: 24,
      depth: 1,
    })
    const articles = (articlesRes.docs || []) as Array<Record<string, unknown>>

    return (
      <div className="pb-16">
        <section className="bg-midnight-navy text-white py-12 lg:py-16 border-b border-white/10">
          <div className="container max-w-4xl space-y-4">
            <Breadcrumbs
              items={[{ label: 'Insights', href: '/insight' }, { label: category.title }]}
              dark
            />
            <h1 className="font-display text-3xl sm:text-4xl font-bold">{category.title}</h1>
            {category.description && (
              <p className="text-base text-white/85 leading-relaxed">{category.description}</p>
            )}
          </div>
        </section>

        <section className="py-12 bg-surface">
          <div className="container space-y-8">
            {category.slug === 'newsletter' && (
              <div className="max-w-2xl bg-porcelain-slate rounded-xl border border-border-subtle p-6 space-y-4">
                {sp.confirmed === '1' && (
                  <div
                    role="status"
                    className="rounded bg-status-success-bg text-status-success p-3 text-sm font-bold"
                  >
                    Your subscription to the SPM Professionals newsletter is now confirmed.
                  </div>
                )}
                {sp.unsubscribed === '1' && (
                  <div
                    role="status"
                    className="rounded bg-porcelain-slate border border-border-subtle p-3 text-sm font-bold text-deep-navy"
                  >
                    You have been unsubscribed from the SPM Professionals newsletter.
                  </div>
                )}
                <h2 className="font-title text-lg font-bold text-deep-navy">
                  Subscribe to SPM Updates
                </h2>
                <NewsletterSignupForm />
              </div>
            )}

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <article
                    key={String(article.id)}
                    className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      {Boolean(article.isOpinion) && (
                        <span className="inline-block rounded bg-status-warning-bg text-status-warning px-2 py-0.5 text-xs font-bold">
                          Opinion — not an official SPM position
                        </span>
                      )}
                      <h2 className="font-title text-lg font-bold text-deep-navy">
                        <Link
                          href={`/insight/${article.slug}`}
                          className="hover:text-spm-tangerine"
                        >
                          {String(article.title)}
                        </Link>
                      </h2>
                      {Boolean(article.standfirst) && (
                        <p className="text-sm text-text-secondary line-clamp-3">
                          {String(article.standfirst)}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/insight/${article.slug}`}
                      className="text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:underline"
                    >
                      Read article →
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">
                No articles published in {category.title} yet.
              </p>
            )}
          </div>
        </section>
      </div>
    )
  }

  // 2. Otherwise check if slug matches an Insight Article
  const artRes = await payload.find({
    collection: 'insights' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    depth: 2,
    where: { slug: { equals: decoded } } as never,
  })
  const article = artRes.docs?.[0] as Record<string, unknown> | undefined
  if (!article) {
    notFound()
  }

  const artCat = article.category as { title?: string; slug?: string } | undefined
  const authors = ((article.authors as Array<{ name?: string; consentToPublish?: boolean }>) || []).filter(
    (a) => a?.consentToPublish,
  )
  const heroImage = article.heroImage as {
    url?: string
    alt?: string
    isDecorative?: boolean
    credit?: string
  } | null
  const sources = (article.sources as Array<{ citation: string; url?: string }> | undefined) || []

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      <section className="bg-midnight-navy text-white py-14 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Insights', href: '/insight' },
              ...(artCat?.title
                ? [{ label: artCat.title, href: `/insight/${artCat.slug}` }]
                : []),
              { label: String(article.title || '') },
            ]}
            dark
          />
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {artCat?.title && (
              <span className="font-bold uppercase tracking-wider text-tangerine-ember">
                {artCat.title}
              </span>
            )}
            {Boolean(article.isOpinion) && (
              <span className="rounded bg-white/15 px-2.5 py-0.5 font-bold text-white">
                Opinion — not an official SPM position
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            {String(article.title || '')}
          </h1>
          {Boolean(article.standfirst) && (
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {String(article.standfirst)}
            </p>
          )}
          <div className="flex flex-wrap gap-4 text-xs text-white/75 pt-1">
            {authors.length > 0 && <span>By {authors.map((a) => a.name).join(', ')}</span>}
            {Boolean(article.publishedAt) && (
              <span>
                Published{' '}
                {new Date(String(article.publishedAt)).toLocaleDateString('en-GB', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            )}
            {Boolean(article.readingTime) && <span>{String(article.readingTime)} min read</span>}
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface">
        <div className="container max-w-3xl space-y-8">
          {heroImage?.url && (
            <figure className="space-y-2">
              <img
                src={heroImage.url}
                alt={heroImage.isDecorative ? '' : heroImage.alt || ''}
                className="w-full h-auto rounded-lg object-cover border border-border-subtle"
              />
              {heroImage.credit && (
                <figcaption className="text-xs text-text-secondary">
                  Credit: {heroImage.credit}
                </figcaption>
              )}
            </figure>
          )}

          <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-deep-navy">
            <RichText data={article.content as never} enableGutter={false} />
          </div>

          {sources.length > 0 && (
            <div className="border-t border-border-subtle pt-6 space-y-2">
              <h2 className="font-title text-sm font-bold uppercase tracking-wider text-deep-navy">
                Sources & References
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-text-secondary">
                {sources.map((s, i) => (
                  <li key={i}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-spm-tangerine hover:underline"
                      >
                        {s.citation}
                      </a>
                    ) : (
                      s.citation
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </article>
  )
}
