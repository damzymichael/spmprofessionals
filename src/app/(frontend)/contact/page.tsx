import React from 'react'
import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ContactFormClient } from '@/components/ContactFormClient'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact SPM Professionals',
  description:
    'We welcome enquiries from institutions, businesses, development organisations, researchers, prospective authors, reviewers and members of the media.',
}

export default async function ContactPage() {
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
  const mapUrl = siteSettings?.mapEmbedUrl as string | undefined

  const hasContactDetails = Boolean(email || phone || address || hours)

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[{ label: 'About', href: '/about' }, { label: 'Contact' }]}
            dark
          />
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Contact SPM Professionals
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            We welcome enquiries from institutions, businesses, development organisations,
            researchers, prospective authors, reviewers and members of the media. Contact us to
            discuss a project, request information about our research or learn more about working
            with SPM.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-surface">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-white rounded-xl border border-border-subtle p-6 sm:p-8 shadow-xs">
            <h2 className="font-display text-2xl font-bold text-deep-navy mb-6">
              Send an Enquiry
            </h2>
            <ContactFormClient />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            {hasContactDetails && (
              <div className="bg-porcelain-slate rounded-xl border border-border-subtle p-6 space-y-4">
                <h2 className="font-display text-xl font-bold text-deep-navy">Contact Details</h2>
                <ul className="space-y-3 text-sm text-text-primary">
                  {email && (
                    <li className="flex items-start gap-3">
                      <Mail className="h-4 w-4 text-spm-tangerine mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-text-secondary block">Email</span>
                        <a href={`mailto:${email}`} className="font-bold hover:text-spm-tangerine">
                          {email}
                        </a>
                      </div>
                    </li>
                  )}
                  {phone && (
                    <li className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-spm-tangerine mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-text-secondary block">Telephone</span>
                        <span>{phone}</span>
                      </div>
                    </li>
                  )}
                  {address && (
                    <li className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-spm-tangerine mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-text-secondary block">Office</span>
                        <span className="whitespace-pre-line">{address}</span>
                      </div>
                    </li>
                  )}
                  {hours && (
                    <li className="flex items-start gap-3">
                      <Clock className="h-4 w-4 text-spm-tangerine mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-text-secondary block">Business Hours</span>
                        <span>{hours}</span>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            )}

            {mapUrl && (
              <div className="rounded-xl overflow-hidden border border-border-subtle aspect-video">
                <iframe
                  src={mapUrl}
                  title="SPM Professionals Office Location"
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
            )}

            <div className="bg-white rounded-xl border border-border-subtle p-6 space-y-3">
              <h2 className="font-title text-base font-bold text-deep-navy">Enquiry Routing</h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                Select the relevant enquiry type in the form (consulting and advisory, research
                collaboration, training and capacity building, monitoring and evaluation, journal
                enquiries, media, or partnerships) so your message reaches the appropriate team.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
