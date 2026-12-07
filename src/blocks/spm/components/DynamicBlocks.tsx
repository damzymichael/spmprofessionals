import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { SectionWrapper } from '@/components/SectionWrapper'
import { LinkButton } from '@/components/LinkButton'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { LinkFieldValue } from '@/utilities/resolveLink'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'

const COLLECTION_LINK_PREFIX: Record<string, string> = {
  services: '/services',
  insights: '/insight',
  publications: '/research',
  projects: '/track-record/projects',
  'case-studies': '/track-record/case-studies',
  people: '/about/leadership',
  partners: '/about/partners',
  testimonials: '/track-record/testimonials',
  'colloquium-editions': '/colloquium',
  'academy-programmes': '/academy',
}

export async function CollectionFeedComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  surface?: 'white' | 'slate' | null
  heading?: string | null
  intro?: string | null
  collection: string
  layout?: 'grid' | 'list' | null
  limit?: number | null
  featuredOnly?: boolean | null
  filterValue?: string | null
  viewAllLink?: LinkFieldValue
}) {
  let docs: Array<Record<string, unknown>> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const where: Record<string, unknown> = {}

    if (block.collection !== 'partners' && block.collection !== 'testimonials' && block.collection !== 'people') {
      where._status = { equals: 'published' }
    }
    if (block.collection === 'people') {
      where.consentToPublish = { equals: true }
    }
    if (block.collection === 'partners') {
      where.permissionConfirmed = { equals: true }
    }
    if (block.collection === 'testimonials') {
      where.consentConfirmed = { equals: true }
    }
    if (block.collection === 'projects') {
      where.confidentiality = { not_equals: 'hidden' }
    }
    if (block.featuredOnly) {
      where.featured = { equals: true }
    }

    const res = await payload.find({
      collection: block.collection as never,
      where: where as never,
      limit: block.limit || 6,
      depth: 1,
    })
    docs = (res.docs || []) as Array<Record<string, unknown>>
  } catch {
    return null
  }

  // Auto-hide when empty
  if (docs.length === 0) return null

  const prefix = COLLECTION_LINK_PREFIX[block.collection] || ''
  const isList = block.layout === 'list'

  return (
    <SectionWrapper
      anchorId={block.anchorId}
      spacing={block.spacing}
      surface={block.surface === 'slate' ? 'slate' : 'white'}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="max-w-3xl space-y-2">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && (
            <p className="text-base text-text-secondary leading-relaxed">{block.intro}</p>
          )}
        </div>
        {block.viewAllLink?.label && <LinkButton link={block.viewAllLink} variant="text" />}
      </div>

      <div
        className={
          isList
            ? 'space-y-4'
            : block.collection === 'services'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
        }
      >
        {docs.map((doc, idx) => {
          const title = String(doc.title || doc.headline || doc.name || 'Untitled')
          const summary = String(
            doc.cardSummary || doc.standfirst || doc.summary || doc.abstract || doc.overview || '',
          )
          const slug = doc.slug ? String(doc.slug) : ''
          const href = slug && prefix ? `${prefix}/${slug}` : prefix || '#'

          return (
            <article
              key={String(doc.id || idx)}
              className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between shadow-xs hover:border-deep-navy/30 transition-colors"
            >
              <div className="space-y-2.5">
                {Boolean(doc.sector || doc.type || doc.status) && (
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                    {String(doc.sector || doc.type || doc.status)}
                  </span>
                )}
                <h3 className="font-title text-lg font-bold text-deep-navy">
                  <Link href={href} className="hover:text-spm-tangerine transition-colors">
                    {title}
                  </Link>
                </h3>
                {summary && (
                  <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed">
                    {summary}
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-border-subtle">
                <Link
                  href={href}
                  className="text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:text-tangerine-ember"
                >
                  Read more →
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export async function StatsStripComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  intro?: string | null
  limit?: number | null
}) {
  let indicators: Array<Record<string, unknown>> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'impact-indicators' as never,
      where: {
        verified: { equals: true },
      } as never,
      limit: block.limit || 4,
    })
    indicators = (res.docs || []) as Array<Record<string, unknown>>
  } catch {
    return null
  }

  if (indicators.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="slate">
      {(block.heading || block.intro) && (
        <div className="max-w-3xl mb-8 space-y-2">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && <p className="text-base text-text-secondary">{block.intro}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {indicators.map((item, idx) => (
          <div
            key={String(item.id || idx)}
            className="bg-white rounded-lg border border-border-subtle p-6 space-y-2"
          >
            <div className="font-mono text-3xl font-bold text-deep-navy">
              {String(item.value || '')}
            </div>
            <div className="font-bold text-sm text-text-primary">{String(item.label || '')}</div>
            {Boolean(item.period || item.source) && (
              <div className="text-xs text-text-secondary">
                {[item.period, item.source].filter(Boolean).join(' • ')}
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export async function LogoStripComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  intro?: string | null
  limit?: number | null
}) {
  let partners: Array<Record<string, unknown>> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'partners' as never,
      where: {
        permissionConfirmed: { equals: true },
      } as never,
      limit: block.limit || 12,
      depth: 1,
    })
    partners = (res.docs || []) as Array<Record<string, unknown>>
  } catch {
    return null
  }

  if (partners.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      {(block.heading || block.intro) && (
        <div className="max-w-3xl mb-8 space-y-2">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && <p className="text-base text-text-secondary">{block.intro}</p>}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {partners.map((partner, idx) => {
          const logo = partner.logo as { url?: string; alt?: string } | undefined
          return (
            <div
              key={String(partner.id || idx)}
              className="bg-soft-tint rounded-lg border border-border-subtle p-4 flex flex-col items-center justify-center text-center gap-2 min-h-[100px]"
            >
              {logo?.url ? (
                <img
                  src={logo.url}
                  alt={logo.alt || String(partner.name || '')}
                  className="max-h-12 w-auto object-contain"
                />
              ) : (
                <span className="text-xs font-bold text-deep-navy">
                  {String(partner.name || '')}
                </span>
              )}
              {Boolean(partner.relationshipType) && (
                <span className="text-[11px] text-text-secondary">
                  {String(partner.relationshipType)}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export async function TestimonialsBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  intro?: string | null
  limit?: number | null
}) {
  let testimonials: Array<Record<string, unknown>> = []

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'testimonials' as never,
      where: {
        consentConfirmed: { equals: true },
      } as never,
      limit: block.limit || 3,
      depth: 1,
    })
    const now = new Date()
    testimonials = ((res.docs || []) as Array<Record<string, unknown>>).filter((t) => {
      if (!t.reviewBy) return true
      return new Date(String(t.reviewBy)) >= now
    })
  } catch {
    return null
  }

  if (testimonials.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="slate">
      {(block.heading || block.intro) && (
        <div className="max-w-3xl mb-8 space-y-2">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && <p className="text-base text-text-secondary">{block.intro}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, idx) => (
          <blockquote
            key={String(item.id || idx)}
            className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between space-y-4"
          >
            <p className="text-sm sm:text-base text-text-primary leading-relaxed italic">
              “{String(item.quote || '')}”
            </p>
            <footer className="text-xs text-text-secondary border-t border-border-subtle pt-3">
              <strong className="text-deep-navy block">{String(item.name || '')}</strong>
              <span>
                {[item.role, item.organisation].filter(Boolean).join(', ')}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </SectionWrapper>
  )
}

export async function ContactStripComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  copy?: string | null
  cta?: LinkFieldValue
}) {
  let siteSettings: Record<string, unknown> = {}
  try {
    siteSettings = (await getCachedGlobal('site-settings' as never, 1)()) as unknown as Record<
      string,
      unknown
    >
  } catch {
    siteSettings = {}
  }

  const email = siteSettings?.officialEmail as string | undefined
  const phone = siteSettings?.officialPhone as string | undefined
  const address = siteSettings?.officeAddress as string | undefined
  const hours = siteSettings?.businessHours as string | undefined

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="slate">
      <div className="bg-white rounded-xl border border-border-subtle p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.copy && (
            <p className="text-base text-text-secondary leading-relaxed">{block.copy}</p>
          )}
          {(email || phone || address || hours) && (
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-text-primary">
              {email && (
                <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:text-spm-tangerine">
                  <Mail className="h-4 w-4 text-spm-tangerine" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              )}
              {phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-spm-tangerine" aria-hidden="true" />
                  <span>{phone}</span>
                </span>
              )}
              {address && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-spm-tangerine" aria-hidden="true" />
                  <span>{address}</span>
                </span>
              )}
              {hours && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-spm-tangerine" aria-hidden="true" />
                  <span>{hours}</span>
                </span>
              )}
            </div>
          )}
        </div>
        {block.cta?.label && (
          <div className="shrink-0">
            <LinkButton link={block.cta} variant="primary" />
          </div>
        )}
      </div>
    </SectionWrapper>
  )
}

export async function IndexSpotlightComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  intro?: string | null
  cta?: LinkFieldValue
}) {
  let latestRelease: Record<string, unknown> | null = null

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'index-releases' as never,
      where: { _status: { equals: 'published' } } as never,
      sort: '-publicationDate',
      limit: 1,
      depth: 1,
    })
    latestRelease = (res.docs?.[0] as Record<string, unknown>) || null
  } catch {
    latestRelease = null
  }

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="slate">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && (
            <p className="text-base text-text-secondary leading-relaxed">{block.intro}</p>
          )}
          {block.cta?.label && (
            <div className="pt-1">
              <LinkButton link={block.cta} variant="secondary" />
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          {latestRelease ? (
            <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-3 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                Latest Approved Release
              </span>
              <h3 className="font-title text-xl font-bold text-deep-navy">
                {String(
                  (latestRelease.index as { fullName?: string; acronym?: string } | undefined)
                    ?.fullName ||
                    (latestRelease.index as { acronym?: string } | undefined)?.acronym ||
                    'Economic Index Release',
                )}
              </h3>
              {Boolean(latestRelease.period) && (
                <p className="text-xs text-text-secondary">
                  Period: {String(latestRelease.period)}
                </p>
              )}
              {Boolean(latestRelease.headlineValue) && (
                <div className="font-mono text-3xl font-bold text-deep-navy">
                  {String(latestRelease.headlineValue)}{' '}
                  <span className="text-sm font-normal text-text-secondary">
                    {String(latestRelease.unit || '')}
                  </span>
                </div>
              )}
              {Boolean(latestRelease.interpretation) && (
                <p className="text-sm text-text-secondary leading-relaxed">
                  {String(latestRelease.interpretation)}
                </p>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                SPM Economic Intelligence
              </span>
              <p className="text-sm text-text-secondary leading-relaxed">
                EMI, ESI, IAI and FSI index releases will be displayed here once approved for
                publication.
              </p>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
