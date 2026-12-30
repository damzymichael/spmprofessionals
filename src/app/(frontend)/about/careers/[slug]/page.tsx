import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { CareerApplicationForm } from '@/components/Forms'
import { ButtonLink, Chip, Icon, PageHero, Section } from '@/components/ui'
import { site } from '@/content/site'
import { formatDeadline, getOpenVacancies, getVacancy as loadVacancy, shortLocations } from '@/lib/vacancies'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 3600 // hourly, so jobs close soon after their deadline; admin edits refresh pages immediately

/** Shared by the metadata and the page, so each render queries once. */
const getVacancy = cache(loadVacancy)

export async function generateStaticParams() {
  return (await getOpenVacancies()).map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await getVacancy((await params).slug)
  if (!v) return {}
  return {
    title: `${v.title} │ Careers at SPM Professionals`,
    description: v.summary,
  }
}

function BulletList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="flex flex-col gap-gutter-sm">
      <h2 className="font-headline text-headline-sm text-deep-navy">{title}</h2>
      <ul className="flex flex-col gap-gutter-sm">
        {items.map((i) => (
          <li key={i} className="flex gap-gutter-sm font-body text-body-md text-text-primary">
            <Icon name="check" className="text-[18px] text-spm-tangerine mt-1" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default async function VacancyPage({ params }: Props) {
  const v = await getVacancy((await params).slug)
  if (!v) notFound()

  const closes = v.deadline && formatDeadline(v.deadline)

  const facts = [
    { icon: 'apartment', label: 'Department', value: v.department },
    { icon: 'cases', label: 'Employment type', value: v.type },
    { icon: 'location_on', label: 'Location', value: `${v.locations.join(', ')} (${v.workMode})` },
    { icon: 'payments', label: 'Remuneration', value: v.salary },
    { icon: 'schedule', label: 'Start date', value: v.startDate },
    { icon: 'groups', label: 'Reports to', value: v.reportsTo },
    { icon: 'event', label: 'Application deadline', value: closes ?? 'Open until filled' },
  ].filter((f) => f.value)

  const others = (await getOpenVacancies()).filter((o) => o.slug !== v.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={v.category}
        title={v.title}
        crumbs={[
          { label: 'About', href: '/about' },
          { label: 'Careers', href: '/about/careers' },
          { label: v.title },
        ]}
        standfirst={v.summary}
      >
        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
          {v.isOpen && (
            <ButtonLink href="#apply">
              Apply for this role
              <Icon name="arrow_downward" className="text-[18px]" />
            </ButtonLink>
          )}
          <span className="font-label text-label-md text-on-midnight-navy/80">
            {!v.isOpen ? 'Applications are closed' : closes ? `Closes ${closes}` : 'Open until filled'}
          </span>
        </div>
      </PageHero>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <article className="lg:col-span-8 flex flex-col gap-gutter-xl order-2 lg:order-1">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-deep-navy">About the role</h2>
              {v.description.map((p) => (
                <p key={p.slice(0, 40)} className="font-body text-body-md text-text-primary text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <BulletList title="Key responsibilities" items={v.responsibilities} />
            <BulletList title="Requirements" items={v.requirements} />
            <BulletList title="Desirable" items={v.desirable} />
          </article>

          <aside className="lg:col-span-4 order-1 lg:order-2">
            <div className="lg:sticky lg:top-28 bg-porcelain-slate border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-deep-navy">Job details</h2>
              <dl className="flex flex-col gap-gutter-md">
                {facts.map((f) => (
                  <div key={f.label} className="flex gap-gutter-sm">
                    <Icon name={f.icon} className="text-[20px] text-spm-tangerine mt-0.5" />
                    <div className="flex flex-col">
                      <dt className="font-label text-label-sm uppercase tracking-wider text-text-secondary">
                        {f.label}
                      </dt>
                      <dd className="font-body text-body-md text-text-primary">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              {v.isOpen && (
                <ButtonLink href="#apply" className="w-full">
                  Apply now
                </ButtonLink>
              )}
            </div>
          </aside>
        </div>
      </Section>

      <section id="apply" className="bg-porcelain-slate py-section border-b border-border-subtle scroll-mt-24">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <Chip className="bg-tangerine-glow text-spm-tangerine">{v.type}</Chip>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
                {v.isOpen ? `Apply for ${v.title}` : 'Applications are closed'}
              </h2>
              <p className="font-body text-body-md text-text-secondary">
                {!v.isOpen
                  ? 'This job is no longer accepting applications. See our other opportunities, or send us a general application from the careers page.'
                  : `${v.googleFormUrl ? 'Applications for this role are made through a Google Form.' : 'Complete the form and upload your CV.'}${closes ? ` Applications close on ${closes}.` : ''}`}
              </p>
            </div>
            {!v.isOpen ? (
              <ButtonLink href="/about/careers" className="self-start">
                Back to careers
              </ButtonLink>
            ) : v.googleFormUrl ? (
              <a
                href={v.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember"
              >
                Click here to apply
                <span className="sr-only">(opens in a new tab)</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </a>
            ) : (
              <div className="bg-surface border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl">
                <CareerApplicationForm vacancy={v.slug} locations={v.locations} />
              </div>
            )}
          </div>
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-label text-label-md text-deep-navy">Questions about this role?</h3>
              <a
                href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`Enquiry: ${v.title}`)}`}
                className="inline-flex items-center gap-gutter-sm font-mono text-body-sm text-deep-navy hover:text-spm-tangerine hover:underline underline-offset-2 break-all"
              >
                <Icon name="mail" className="text-[20px] text-spm-tangerine" />
                {site.contact.email}
              </a>
            </div>
            {others.length > 0 && (
              <div className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-label text-label-md text-deep-navy">Other opportunities</h3>
                <ul className="flex flex-col divide-y divide-border-subtle">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/about/careers/${o.slug}`}
                        className="group flex flex-col py-gutter-sm hover:text-spm-tangerine"
                      >
                        <span className="font-body text-body-md text-deep-navy group-hover:text-spm-tangerine">
                          {o.title}
                        </span>
                        <span className="font-caption text-caption text-text-secondary">
                          {o.type} · {shortLocations(o.locations)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/about/careers#vacancies"
                  className="font-label text-label-sm text-spm-tangerine hover:underline"
                >
                  All vacancies
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
