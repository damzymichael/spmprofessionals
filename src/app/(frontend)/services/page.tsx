import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'SPM Professionals provides research, advisory and development services to help organisations understand complex issues, strengthen performance and make informed decisions.',
}

export default async function ServicesLandingPage() {
  const payload = await getPayload({ config: configPromise })

  const [servicesRes, pageRes] = await Promise.all([
    payload.find({
      collection: 'services' as never,
      where: { _status: { equals: 'published' } } as never,
      sort: 'order',
      limit: 20,
    }),
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'services' } },
      limit: 1,
    }),
  ])

  const services = (servicesRes.docs || []) as Array<{
    id: string
    title: string
    slug: string
    cardSummary?: string | null
    overview?: string | null
  }>

  const landingPage = pageRes.docs?.[0] as { title?: string } | undefined

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs items={[{ label: 'Services' }]} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Advisory & Research Practice
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            {landingPage?.title || 'Our Services'}
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            SPM Professionals provides research, advisory and development services to help
            organisations understand complex issues, strengthen performance and make informed
            decisions. Our multidisciplinary approach connects analysis with practical
            recommendations, institutional capability and measurable learning.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-surface">
        <div className="container">
          {services.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between shadow-xs hover:border-deep-navy/30 transition-colors"
                >
                  <div className="space-y-3">
                    <h2 className="font-title text-lg font-bold text-deep-navy">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-spm-tangerine transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {service.cardSummary || service.overview}
                    </p>
                  </div>
                  <div className="pt-4 mt-5 border-t border-border-subtle">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spm-tangerine hover:text-tangerine-ember"
                    >
                      <span>Explore service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-secondary">
              Service profiles are being published. Please contact us for enquiries.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
