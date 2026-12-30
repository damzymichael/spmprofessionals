import type { Metadata } from 'next'

import { CareerApplicationForm } from '@/components/Forms'
import { ButtonLink, Chip, EmptyState, Icon, PageHero, Section, SectionHeading } from '@/components/ui'
import { applicationSteps, areasOfWork, whyWorkWithUs } from '@/content/careers'
import { site } from '@/content/site'
import { formatDeadline, getOpenVacancies, getOpportunityCategories, shortLocations } from '@/lib/vacancies'

export const metadata: Metadata = {
  title: 'Careers at SPM Professionals │ Jobs, Internships & Fellowships',
  description:
    'Explore jobs, internships, fellowships, consultancy and volunteer opportunities at SPM Professionals, and apply online.',
}

export const revalidate = 3600 // hourly, so jobs close soon after their deadline; admin edits refresh pages immediately

export default async function CareersPage() {
  const [vacancies, categories] = await Promise.all([getOpenVacancies(), getOpportunityCategories()])
  const countFor = (cat: string) => vacancies.filter((v) => v.category === cat).length

  return (
    <>
      <PageHero
        eyebrow="Careers at SPM Professionals"
        title="Build Your Career. Shape Economic Development."
        crumbs={[{ label: 'About', href: '/about' }, { label: 'Careers' }]}
        standfirst="At SPM Professionals, we welcome talented individuals who are passionate about research, economics, consulting and development. Explore opportunities to grow professionally, contribute to meaningful projects and work with a team committed to excellence."
      >
        <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">
          <ButtonLink href="#vacancies">
            View current vacancies
            <Icon name="arrow_downward" className="text-[18px]" />
          </ButtonLink>
          <ButtonLink href="#apply" variant="light">
            Submit a general application
          </ButtonLink>
        </div>
      </PageHero>

      {/* Available opportunities */}
      <Section id="opportunities">
        <SectionHeading
          title="Available opportunities"
          intro="Whether you are starting out or bringing years of expertise, there is a route into SPM for you."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {categories.map((c) => {
            const n = countFor(c.title)
            return (
              <div
                key={c.id}
                className="bg-surface border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-md"
              >
                <span className="w-14 h-14 rounded-sm inline-flex items-center justify-center bg-tangerine-glow text-spm-tangerine">
                  <Icon name={c.icon} className="text-[28px]" />
                </span>
                <h3 className="font-headline text-headline-sm text-deep-navy">{c.title}</h3>
                <p className="font-body text-body-md text-text-secondary grow">{c.description}</p>
                <span className="font-label text-label-lg text-spm-tangerine">
                  {n ? `${n} open ${n === 1 ? 'role' : 'roles'}` : 'No open roles'}
                </span>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Areas of work */}
      <Section id="areas-of-work" tone="slate">
        <SectionHeading title="Our areas of work" intro="The disciplines our teams work across every day." />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {areasOfWork.map((a) => (
            <li
              key={a.title}
              className="bg-surface border border-border-subtle rounded p-gutter-lg flex items-center gap-gutter-md"
            >
              <Icon name={a.icon} className="text-[26px] text-spm-tangerine" />
              <span className="font-label text-label-md text-deep-navy">{a.title}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Current vacancies */}
      <Section id="vacancies">
        <SectionHeading
          title="Current vacancies"
          intro={
            vacancies.length
              ? `${vacancies.length} open ${vacancies.length === 1 ? 'position' : 'positions'}. Read the summary and requirements, then apply online.`
              : undefined
          }
        />
        {!vacancies.length && (
          <EmptyState
            title="No open roles right now"
            body="New jobs are posted here as soon as they open. You can still send us a general application below."
          />
        )}
        <div className="flex flex-col gap-gutter-md">
          {vacancies.map((v) => (
            <article
              key={v.slug}
              className="bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col lg:flex-row lg:items-center gap-gutter-md transition-colors hover:border-spm-tangerine"
            >
              <div className="flex flex-col gap-gutter-sm grow">
                <div className="flex flex-wrap gap-gutter-xs">
                  <Chip className="bg-tangerine-glow text-spm-tangerine">{v.type}</Chip>
                  <Chip>{v.workMode}</Chip>
                </div>
                <h3 className="font-title text-title-lg text-deep-navy">{v.title}</h3>
                <p className="font-body text-body-sm text-text-secondary max-w-prose">{v.summary}</p>
                <dl className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-xs font-body text-body-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <dt className="sr-only">Location</dt>
                    <Icon name="location_on" className="text-[16px]" />
                    <dd>{shortLocations(v.locations)}</dd>
                  </div>
                  {v.salary && (
                    <div className="flex items-center gap-1">
                      <dt className="sr-only">Remuneration</dt>
                      <Icon name="payments" className="text-[16px]" />
                      <dd>{v.salary}</dd>
                    </div>
                  )}
                  {v.department && (
                    <div className="flex items-center gap-1">
                      <dt className="sr-only">Department</dt>
                      <Icon name="apartment" className="text-[16px]" />
                      <dd>{v.department}</dd>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <dt className="sr-only">Application deadline</dt>
                    <Icon name="event" className="text-[16px]" />
                    <dd>{v.deadline ? `Apply by ${formatDeadline(v.deadline)}` : 'Open until filled'}</dd>
                  </div>
                </dl>
              </div>
              <ButtonLink href={`/about/careers/${v.slug}`} className="shrink-0 lg:self-center">
                View &amp; apply
                <Icon name="arrow_forward" className="text-[18px]" />
              </ButtonLink>
            </article>
          ))}
        </div>
      </Section>

      {/* Why work with us */}
      <Section id="why-work-with-us" tone="slate">
        <SectionHeading title="Why work with us?" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {whyWorkWithUs.map((w) => (
            <div key={w.title} className="bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <Icon name={w.icon} className="text-[26px] text-spm-tangerine" />
              <h3 className="font-label text-label-md text-deep-navy">{w.title}</h3>
              <p className="font-body text-body-sm text-text-secondary">{w.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How to apply */}
      <Section id="how-to-apply">
        <SectionHeading title="How to apply" />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
          {applicationSteps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-gutter-sm border-t-2 border-spm-tangerine pt-gutter-md">
              <span className="font-mono text-label-md text-spm-tangerine">0{i + 1}</span>
              <h3 className="font-label text-label-md text-deep-navy">{s.title}</h3>
              <p className="font-body text-body-sm text-text-secondary">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Application form + general application + contact */}
      <section id="apply" className="bg-porcelain-slate py-section border-b border-border-subtle scroll-mt-24">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">
              General application
            </h2>
            <p className="font-body text-body-md text-text-secondary max-w-prose">
              No vacancy that matches your skills? Send us your CV and tell us your area of interest. We keep strong
              applications on file and reach out when a suitable opportunity opens. To apply for a specific role, open
              it from the vacancies list above.
            </p>
            <div className="bg-surface border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl">
              <CareerApplicationForm />
            </div>
          </div>
          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-midnight-navy text-on-midnight-navy rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-on-midnight-navy">Applying for a specific role?</h2>
              <p className="font-body text-body-md text-on-midnight-navy/85">
                Each vacancy has its own page with the full job description, requirements and how to apply.
              </p>
              <ButtonLink href="#vacancies" variant="light" className="self-start">
                Browse vacancies
              </ButtonLink>
            </div>
            <div className="bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-deep-navy">Career enquiries</h2>
              <p className="font-body text-body-md text-text-secondary">
                Questions about a role or the application process? Contact us.
              </p>
              <a
                href={`mailto:${site.contact.email}?subject=Career%20enquiry`}
                className="inline-flex items-center gap-gutter-sm font-mono text-body-sm text-deep-navy hover:text-spm-tangerine hover:underline underline-offset-2"
              >
                <Icon name="mail" className="text-[20px] text-spm-tangerine" />
                {site.contact.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
