import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { NewsletterSignupForm } from '@/components/NewsletterSignupForm'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Insights is SPM Professionals’ public knowledge and commentary platform, translating research, data and professional experience into clear analysis.',
}

export default async function InsightsLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; year?: string; tag?: string }>
}) {
  const sp = await searchParams
  const payload = await getPayload({ config: configPromise })

  const conditions: Array<Record<string, unknown>> = [{ _status: { equals: 'published' } }]
  if (sp.q) {
    conditions.push({
      or: [{ title: { contains: sp.q } }, { standfirst: { contains: sp.q } }],
    })
  }
  if (sp.tag) {
    conditions.push({ 'tags.tag': { contains: sp.tag } })
  }
  if (sp.year) {
    const y = Number(sp.year)
    if (!Number.isNaN(y) && y > 1990 && y < 2100) {
      conditions.push({
        publishedAt: {
          greater_than_equal: `${y}-01-01T00:00:00.000Z`,
          less_than_equal: `${y}-12-31T23:59:59.999Z`,
        },
      })
    }
  }

  const [catRes, insightsRes] = await Promise.all([
    payload.find({
      collection: 'insight-categories' as never,
      sort: 'order',
      limit: 20,
    }),
    payload.find({
      collection: 'insights' as never,
      where: { and: conditions } as never,
      sort: '-publishedAt',
      limit: 12,
      depth: 1,
    }),
  ])

  const categories = (catRes.docs || []) as Array<{ id: string; title: string; slug: string }>
  const articles = (insightsRes.docs || []) as Array<Record<string, unknown>>
  const featured = articles.find((a) => a.featured) || articles[0]

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs items={[{ label: 'Insights' }]} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Commentary & Analysis
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">Insights</h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            Insights is SPM Professionals’ public knowledge and commentary platform. It translates
            research, data and professional experience into clear analysis for policymakers,
            business leaders, researchers, development practitioners, media and the interested
            public.
          </p>
          <p className="text-sm text-white/75 leading-relaxed">
            Our editorial content is intended to inform discussion, explain evidence and make
            complex issues more accessible. Articles identify their authors, publication dates and
            supporting sources. Commentary is distinguished from formal research findings and
            official institutional positions.
          </p>
        </div>
      </section>

      {/* Category Chips */}
      {categories.length > 0 && (
        <section className="py-6 bg-porcelain-slate border-b border-border-subtle">
          <div className="container flex flex-wrap items-center gap-2">
            <Link
              href="/insight"
              className="rounded-full bg-deep-navy text-white px-4 py-1.5 text-xs font-bold"
            >
              All Insights
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/insight/${cat.slug}`}
                className="rounded-full bg-white border border-border-subtle px-4 py-1.5 text-xs font-bold text-deep-navy hover:border-spm-tangerine hover:text-spm-tangerine transition-colors"
              >
                {cat.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Articles */}
      <section className="py-12 bg-surface">
        <div className="container space-y-10">
          {featured && (
            <article className="bg-porcelain-slate rounded-xl border border-border-subtle p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-spm-tangerine">
                    Featured •{' '}
                    {(featured.category as { title?: string } | undefined)?.title || 'Insight'}
                  </span>
                  {Boolean(featured.isOpinion) && (
                    <span className="rounded bg-status-warning-bg text-status-warning px-2 py-0.5 font-bold">
                      Opinion — not an official SPM position
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
                  <Link href={`/insight/${featured.slug}`} className="hover:text-spm-tangerine">
                    {String(featured.title)}
                  </Link>
                </h2>
                {Boolean(featured.standfirst) && (
                  <p className="text-base text-text-secondary leading-relaxed">
                    {String(featured.standfirst)}
                  </p>
                )}
                <Link
                  href={`/insight/${featured.slug}`}
                  className="inline-block text-sm font-bold text-spm-tangerine hover:underline pt-1"
                >
                  Read article →
                </Link>
              </div>
            </article>
          )}

          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <article
                  key={String(article.id)}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-spm-tangerine">
                        {(article.category as { title?: string } | undefined)?.title || 'Insight'}
                      </span>
                      {Boolean(article.isOpinion) && (
                        <span className="rounded bg-status-warning-bg text-status-warning px-2 py-0.5 font-bold">
                          Opinion
                        </span>
                      )}
                    </div>
                    <h3 className="font-title text-lg font-bold text-deep-navy">
                      <Link href={`/insight/${article.slug}`} className="hover:text-spm-tangerine">
                        {String(article.title)}
                      </Link>
                    </h3>
                    {Boolean(article.standfirst) && (
                      <p className="text-sm text-text-secondary line-clamp-3">
                        {String(article.standfirst)}
                      </p>
                    )}
                  </div>
                  <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-text-secondary">
                    <span>
                      {article.publishedAt
                        ? new Date(String(article.publishedAt)).toLocaleDateString('en-GB')
                        : ''}
                    </span>
                    <Link
                      href={`/insight/${article.slug}`}
                      className="font-bold text-spm-tangerine hover:underline"
                    >
                      Read →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border-subtle bg-porcelain-slate p-8 text-center">
              <p className="text-sm text-text-secondary">
                Published insights and commentary will appear here as they are released.
              </p>
            </div>
          )}

          {/* Newsletter Signup Box */}
          <div className="rounded-xl bg-porcelain-slate border border-border-subtle p-8 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-deep-navy mb-2">
              Subscribe to the SPM Newsletter
            </h2>
            <p className="text-sm text-text-secondary mb-4">
              Stay informed about SPM research, economic intelligence, policy analysis, journal
              publications, events and institutional updates.
            </p>
            <NewsletterSignupForm />
          </div>
        </div>
      </section>
    </div>
  )
}
