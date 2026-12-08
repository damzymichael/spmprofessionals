import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/Forms'
import { Icon, PageHero, Placeholder } from '@/components/ui'
import { services } from '@/content/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return {}
  return { title: `${service.title} │ Services`, description: service.summary }
}

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'capabilities', label: 'Our capabilities' },
  { id: 'deliver', label: 'What we deliver' },
  { id: 'challenges', label: 'Client challenges' },
  { id: 'approach', label: "SPM's approach" },
  { id: 'sectors', label: 'Sectors served' },
  { id: 'related', label: 'Related work' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'enquiry', label: 'Enquire' },
]

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">{children}</h2>
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()
  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHero
        title={service.title}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
        standfirst={service.summary}
      />

      <section className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-text-secondary">On this page</span>
              <ul className="flex flex-wrap lg:flex-col gap-gutter-xs lg:border-l lg:border-border-subtle">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block px-gutter-sm lg:px-gutter-md py-gutter-xs rounded-sm lg:rounded-none bg-porcelain-slate lg:bg-transparent font-body text-body-sm text-text-secondary hover:text-spm-tangerine"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-9 flex flex-col gap-section max-w-3xl">
            <div id="overview" className="flex flex-col gap-gutter-md">
              <H2>Overview</H2>
              <p className="font-body text-body-lg text-text-primary text-pretty">{service.overview}</p>
              {service.note && (
                <p className="bg-status-info-bg border border-status-info/20 rounded-sm p-gutter-md font-body text-body-sm text-status-info flex gap-gutter-sm">
                  <Icon name="info" className="text-[20px]" />
                  {service.note}
                </p>
              )}
            </div>

            <div id="capabilities" className="flex flex-col gap-gutter-md">
              <H2>Our capabilities</H2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                {service.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-gutter-sm bg-soft-tint border border-border-subtle rounded-sm p-gutter-md font-body text-body-md">
                    <Icon name="check_circle" className="text-[20px] text-spm-tangerine mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div id="deliver" className="flex flex-col gap-gutter-md">
              <H2>What we deliver</H2>
              <p className="font-body text-body-lg text-text-secondary text-pretty">{service.deliver}</p>
            </div>

            <div id="challenges" className="flex flex-col gap-gutter-md">
              <H2>Client challenges</H2>
              <Placeholder>[Client challenges addressed by this service — to be approved by the service lead]</Placeholder>
            </div>

            <div id="approach" className="flex flex-col gap-gutter-md">
              <H2>SPM&apos;s approach</H2>
              <Placeholder>[SPM&apos;s approach and methods for this service — to be approved by the service lead]</Placeholder>
            </div>

            <div id="sectors" className="flex flex-col gap-gutter-md">
              <H2>Sectors served</H2>
              <Placeholder>[Sectors, client groups and geographic scope]</Placeholder>
            </div>

            <div id="related" className="flex flex-col gap-gutter-md">
              <H2>Related projects and publications</H2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {[1, 2, 3].map((n) => (
                  <article key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-text-secondary">[Type]</span>
                    <h3 className="font-title text-title-lg text-deep-navy">[Project or publication title]</h3>
                    <span className="font-caption text-caption text-text-secondary">[Year] · [Sector]</span>
                  </article>
                ))}
              </div>
            </div>

            <div id="faqs" className="flex flex-col gap-gutter-md">
              <H2>FAQs</H2>
              <div className="flex flex-col divide-y divide-border-subtle border border-border-subtle rounded-md">
                {[1, 2, 3].map((n) => (
                  <details key={n} className="group p-gutter-md" open={n === 1}>
                    <summary className="flex items-center justify-between cursor-pointer font-label text-label-md text-deep-navy list-none">
                      [Frequently asked question {n}]
                      <Icon name="expand_more" className="text-[20px] transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pt-gutter-sm font-mono text-body-sm text-text-secondary">[Approved answer]</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry" aria-label="Service enquiry" className="bg-porcelain-slate py-section border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">Discuss your needs</h2>
            <p className="font-body text-body-lg text-text-secondary">
              Tell us about your organisation and the challenge you are working on. A member of the relevant team will
              respond using the contact details you provide.
            </p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-text-secondary">Other services</span>
              <ul className="flex flex-wrap gap-gutter-xs">
                {others.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-block px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-border-subtle font-body text-body-sm text-deep-navy hover:border-deep-navy"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-7 bg-surface border border-border-subtle rounded-md p-gutter-xl">
            <ContactForm compact />
          </div>
        </div>
      </section>
    </>
  )
}
