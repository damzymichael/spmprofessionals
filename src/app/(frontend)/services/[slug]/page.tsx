import React, { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ChevronDown, CheckCircle2 } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LinkButton } from '@/components/LinkButton'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { generateMeta } from '@/utilities/generateMeta'
import type { LinkFieldValue } from '@/utilities/resolveLink'

export const revalidate = 60

const queryServiceBySlug = cache(async (slug: string) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const res = await payload.find({
    collection: 'services' as never,
    draft,
    overrideAccess: draft,
    limit: 1,
    where: { slug: { equals: slug } },
  })
  return (res.docs?.[0] as Record<string, unknown>) || null
})

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'services' as never,
      draft: false,
      limit: 50,
      select: { slug: true } as never,
    })
    return (res.docs as Array<{ slug?: string }>).map((d) => ({ slug: d.slug || '' })).filter((p) => p.slug)
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = await queryServiceBySlug(decodeURIComponent(slug))
  if (!doc) return { title: 'Service Not Found' }
  return generateMeta({ doc: doc as never })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await params
  const service = await queryServiceBySlug(decodeURIComponent(slug))

  if (!service) {
    notFound()
  }

  const title = String(service.title || '')
  const overview = String(service.overview || '')
  const clientChallenges = service.clientChallenges ? String(service.clientChallenges) : null
  const approach = service.approach ? String(service.approach) : null
  const deliverablesSummary = service.deliverablesSummary ? String(service.deliverablesSummary) : null
  const capabilities = (service.capabilities as Array<{ item: string }> | undefined) || []
  const deliverables = (service.typicalDeliverables as Array<{ item: string }> | undefined) || []
  const sectors = (service.sectors as Array<{ sector: string }> | undefined) || []
  const faqs = (service.faqs as Array<{ question: string; answer: string }> | undefined) || []
  const ctaLink = service.ctaLink as LinkFieldValue

  return (
    <article className="pb-16">
      {draft && <LivePreviewListener />}

      {/* Hero Band */}
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[{ label: 'Services', href: '/services' }, { label: title }]}
            dark
          />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Specialist Practice
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">{title}</h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed">{overview}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            {ctaLink?.label ? (
              <LinkButton link={ctaLink} variant="primary" />
            ) : (
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors"
              >
                Discuss a Project
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Capabilities & Deliverables 2-column body */}
      {(capabilities.length > 0 || deliverables.length > 0 || deliverablesSummary) && (
        <section className="py-12 lg:py-16 bg-surface">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {capabilities.length > 0 && (
              <div className="bg-white rounded-lg border border-border-subtle p-6 lg:p-8 space-y-4">
                <h2 className="font-display text-2xl font-bold text-deep-navy">Our Capabilities</h2>
                <ul className="space-y-2.5">
                  {capabilities.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-text-primary">
                      <CheckCircle2
                        className="h-4 w-4 text-spm-tangerine shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{c.item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(deliverables.length > 0 || deliverablesSummary) && (
              <div className="bg-porcelain-slate rounded-lg border border-border-subtle p-6 lg:p-8 space-y-4">
                <h2 className="font-display text-2xl font-bold text-deep-navy">What We Deliver</h2>
                {deliverablesSummary && (
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {deliverablesSummary}
                  </p>
                )}
                {deliverables.length > 0 && (
                  <ul className="space-y-2">
                    {deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-text-primary">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-deep-navy mt-2 shrink-0"
                        />
                        <span>{d.item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Client Challenges, Approach & Sectors */}
      {(clientChallenges || approach || sectors.length > 0) && (
        <section className="py-12 bg-porcelain-slate border-y border-border-subtle">
          <div className="container max-w-4xl space-y-8">
            {clientChallenges && (
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-deep-navy">
                  Client Challenges Addressed
                </h2>
                <p className="text-base text-text-secondary leading-relaxed">{clientChallenges}</p>
              </div>
            )}
            {approach && (
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-deep-navy">SPM Approach</h2>
                <p className="text-base text-text-secondary leading-relaxed">{approach}</p>
              </div>
            )}
            {sectors.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-deep-navy">Sectors Served</h2>
                <div className="flex flex-wrap gap-2">
                  {sectors.map((s, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-white border border-border-subtle px-3.5 py-1.5 text-xs font-bold text-deep-navy"
                    >
                      {s.sector}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-12 bg-surface">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-deep-navy mb-6">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-deep-navy hover:text-spm-tangerine">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-text-secondary transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pt-3 text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA */}
      <section className="py-12 bg-surface">
        <div className="container">
          <div className="rounded-xl bg-tangerine-glow border border-spm-tangerine/20 p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-deep-navy">
                Need support with {title.toLowerCase()}?
              </h2>
              <p className="text-sm sm:text-base text-text-secondary">
                Contact SPM Professionals to discuss your organisation’s objectives and scope.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors shrink-0"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
