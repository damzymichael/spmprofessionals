import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/Breadcrumbs'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const pages = await payload.find({
      collection: 'pages',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
        breadcrumbs: true,
      } as never,
    })

    return (pages.docs as Array<{ slug?: string; breadcrumbs?: Array<{ url?: string }> }>)
      ?.filter((doc) => doc.slug !== 'home')
      .map((doc) => {
        const lastBreadcrumb = Array.isArray(doc.breadcrumbs)
          ? doc.breadcrumbs[doc.breadcrumbs.length - 1]
          : null
        const url = lastBreadcrumb?.url || `/${doc.slug}`
        const segments = url.split('/').filter(Boolean)
        return { slug: segments }
      })
      .filter((p) => p.slug.length > 0)
  } catch {
    return []
  }
}

type Args = {
  params: Promise<{
    slug?: string[]
  }>
}

export default async function NestedPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = [] } = await paramsPromise
  const segments = slug.map((s) => decodeURIComponent(s))
  const urlPath = '/' + segments.join('/')
  const leafSlug = segments[segments.length - 1] || 'home'

  const page = await queryPageByUrlOrSlug({ urlPath, leafSlug })

  if (!page) {
    return <PayloadRedirects url={urlPath} />
  }

  const { hero, layout, breadcrumbs } = page as unknown as {
    hero?: { type?: string | null; [key: string]: unknown }
    layout?: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }>
    breadcrumbs?: Array<{ url?: string | null; label?: string | null }>
    title?: string
  }

  const breadcrumbItems: BreadcrumbItem[] = Array.isArray(breadcrumbs) && breadcrumbs.length > 0
    ? breadcrumbs.map((b) => ({
        label: b.label || '',
        href: b.url || undefined,
      }))
    : [{ label: (page as { title?: string }).title || leafSlug }]

  const hasHeroBlock = Array.isArray(layout) && layout.some((b) => b.blockType === 'hero' && !b.hidden)

  return (
    <article className="pb-16">
      <PageClient />
      <PayloadRedirects disableNotFound url={urlPath} />

      {draft && <LivePreviewListener />}

      {hero?.type && hero.type !== 'none' && <RenderHero {...(hero as unknown as Parameters<typeof RenderHero>[0])} />}

      {!hasHeroBlock && (!hero?.type || hero.type === 'none') && (
        <div className="bg-porcelain-slate border-b border-border-subtle py-10">
          <div className="container">
            <Breadcrumbs items={breadcrumbItems} />
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-deep-navy">
              {(page as { title?: string }).title}
            </h1>
          </div>
        </div>
      )}

      {Array.isArray(layout) && <RenderBlocks blocks={layout} />}
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = [] } = await paramsPromise
  const segments = slug.map((s) => decodeURIComponent(s))
  const urlPath = '/' + segments.join('/')
  const leafSlug = segments[segments.length - 1] || 'home'

  const page = await queryPageByUrlOrSlug({ urlPath, leafSlug })
  return generateMeta({ doc: page as never })
}

const queryPageByUrlOrSlug = cache(
  async ({ urlPath, leafSlug }: { urlPath: string; leafSlug: string }) => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    // Prefer exact breadcrumb URL match for nested pages
    const byBreadcrumb = await payload.find({
      collection: 'pages',
      draft,
      limit: 1,
      pagination: false,
      overrideAccess: draft,
      where: {
        'breadcrumbs.url': {
          equals: urlPath,
        },
      },
    })

    if (byBreadcrumb.docs?.[0]) {
      return byBreadcrumb.docs[0]
    }

    // Fallback to leaf slug when single-segment
    if (urlPath === `/${leafSlug}`) {
      const bySlug = await payload.find({
        collection: 'pages',
        draft,
        limit: 1,
        pagination: false,
        overrideAccess: draft,
        where: {
          slug: {
            equals: leafSlug,
          },
        },
      })
      return bySlug.docs?.[0] || null
    }

    return null
  },
)
