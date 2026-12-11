import { HeroVideo, HeroVideoToggle } from '@/components/HeroVideo'
import { ArrowLink, ButtonLink, CardLink, Chip, CtaBand, Icon, Placeholder, Section, SectionHeading } from '@/components/ui'
import { indices, insightCategories, services, site } from '@/content/site'
import Link from 'next/link'

const partnerLogos = [
  { file: 'cbn-logo.webp', name: 'Central Bank of Nigeria' },
  { file: 'ican.webp', name: 'Institute of Chartered Accountants of Nigeria' },
  { file: 'FrieslandCampina_Logo.webp', name: 'FrieslandCampina' },
  { file: 'Lagos-Country-Club.webp', name: 'Lagos Country Club' },
  { file: 'OBAU.webp', name: 'OBAU' },
  { file: 'plateau-logo.webp', name: 'Plateau State' },
  ...Array.from({ length: 13 }, (_, i) => ({ file: `${i + 1}.webp`, name: `Partner logo ${i + 1}` })),
]

export default function HomePage() {
  return (
    <>
      {/* 1. HERO */}
      <section
        aria-label="Hero"
        className="relative min-h-[78vh] lg:min-h-[86vh] bg-midnight-navy text-on-midnight-navy flex flex-col justify-between pt-20 overflow-hidden"
      >
        <HeroVideo />
        <div
          className="absolute inset-0 bg-gradient-to-b from-midnight-navy/75 via-midnight-navy/65 to-midnight-navy/85 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-gutter-md lg:px-gutter-xl py-section flex-1 flex items-center justify-center">
          <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center gap-gutter-md lg:gap-gutter-lg">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-midnight-navy text-balance">
              {site.tagline}
            </h1>
            <p className="font-standfirst text-body-md lg:text-standfirst text-on-midnight-navy/90 max-w-2xl text-pretty">
              SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to
              support better decisions, stronger institutions and sustainable outcomes. We combine analytical expertise,
              practical experience and multidisciplinary perspectives to help organisations respond to complex economic,
              social and institutional challenges.
            </p>
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-gutter-md pt-gutter-sm">
              <ButtonLink href="/services">Explore Our Services</ButtonLink>
              <ButtonLink href="/research" variant="light">
                Discover Our Research
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-gutter-md lg:px-gutter-xl pb-gutter-lg flex justify-end pointer-events-none">
          <HeroVideoToggle />
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section id="who-we-are" className="bg-surface py-section border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Who We Are</h2>
            <p className="font-body text-body-md lg:text-body-lg text-text-primary text-pretty">
              We are a multidisciplinary professional organisation working at the intersection of research, economic
              intelligence, policy and development. SPM Professionals supports governments, institutions, businesses and
              development organisations with analytical insight, strategic advice and practical solutions. Our work is
              grounded in understanding the context of each assignment, applying appropriate methods and translating
              evidence into recommendations that can inform action.
            </p>
            <p className="font-body text-body-md lg:text-body-lg text-text-secondary text-pretty">
              Our approach brings together research, data, professional expertise and capacity development. From economic
              analysis and policy advisory to programme design, monitoring and evaluation, we aim to help our partners make
              informed decisions and build systems that deliver lasting value.
            </p>
            <div className="pt-gutter-xs">
              <ArrowLink href="/about">Read more</ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Placeholder icon="photo_camera" className="aspect-[4/3]">
              [Approved photograph of SPM team or office]
            </Placeholder>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <Section id="services" tone="slate">
        <SectionHeading
          title="Core Services"
          intro="Our services respond to the connected challenges facing economies, institutions and communities. We provide specialist support in economic research and analysis, policy advisory, development consulting, public health, environment and climate, data and statistics, capacity building, and monitoring and evaluation."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {services.map((s) => (
            <CardLink
              key={s.slug}
              href={`/services/${s.slug}`}
              icon={s.icon}
              iconClass={s.iconClass}
              title={s.title}
              body={s.summary}
            />
          ))}
        </div>
      </Section>

      {/* 4. FEATURED RESEARCH AND INDICES */}
      <Section id="research">
        <SectionHeading
          title="Featured Research and Indices"
          intro="Explore research and analytical products developed to deepen understanding of economic and development issues. Through SPM Economic Intelligence, we are developing structured indices, reports and data-led publications designed to make complex evidence more accessible to decision-makers and the wider public."
          action={<ArrowLink href="/research/economic-intelligence">Discover SPM Economic Intelligence</ArrowLink>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {indices.map((i) => (
            <article
              key={i.code}
              className={`bg-soft-tint border border-border-subtle border-t-4 ${i.accent} rounded p-gutter-lg flex flex-col justify-between gap-gutter-md`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-lg text-deep-navy">{i.code}</span>
                  <span className="px-gutter-xs py-0.5 rounded-sm bg-surface border border-border-subtle font-label text-label-sm text-text-secondary">
                    [Latest release]
                  </span>
                </div>
                <span className="font-body text-body-sm text-text-primary">[Full index name to be confirmed]</span>
              </div>
              <dl className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-border-subtle font-caption text-caption text-text-secondary">
                <div className="flex justify-between gap-2">
                  <dt>Period covered:</dt>
                  <dd className="font-mono">[Period]</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Release date:</dt>
                  <dd className="font-mono">[Release date]</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Source note:</dt>
                  <dd className="font-mono">[Source note]</dd>
                </div>
              </dl>
              <Link
                href={`/research/indices/${i.slug}`}
                className="inline-flex items-center gap-1 font-label text-label-sm text-deep-navy hover:text-spm-tangerine pt-gutter-xs"
              >
                <span>View index profile</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* 5. JOURNAL HIGHLIGHTS */}
      <section id="journal" className="bg-porcelain-slate py-section border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <SectionHeading
              title="Journal Highlights"
              intro="SPM Journal of Applied Research and Development (SPM-JARD) provides a platform for scholarly and applied research addressing contemporary economic, social, institutional, scientific and development challenges. Explore the journal's aims and scope, read published articles and access information for authors and reviewers."
            />
            <div className="flex flex-wrap gap-gutter-md">
              <ButtonLink href="/journal/submit">Submit to SPM-JARD</ButtonLink>
              <ButtonLink href="/journal" variant="navy">
                About the journal
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 bg-surface border border-border-subtle border-t-4 border-t-deep-navy rounded p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-border-subtle">
              <span className="font-label text-label-sm uppercase tracking-wider text-deep-navy">
                [Current issue: Vol., Issue, Year]
              </span>
              <span className="font-mono text-caption text-text-secondary">[ISSN]</span>
            </div>
            {[1, 2].map((n) => (
              <div key={n} className="bg-soft-tint border border-border-subtle rounded-sm p-gutter-sm flex flex-col gap-1">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-text-secondary">[Article type]</span>
                  <span className="font-caption text-caption text-text-secondary">[Date]</span>
                </div>
                <span className="font-headline text-label-md text-text-primary">[Latest article title to be supplied]</span>
                <span className="font-caption text-caption text-text-secondary">[Author(s)]</span>
              </div>
            ))}
            <div className="bg-tangerine-glow border border-dashed border-placeholder-border rounded-sm p-gutter-sm flex flex-col gap-1">
              <span className="font-label text-label-sm text-status-warning">Call for papers</span>
              <span className="font-mono text-caption text-text-primary">[Theme and submission deadline to be supplied]</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROJECTS */}
      <Section id="projects">
        <SectionHeading
          title="Projects"
          intro="Our projects bring research and professional expertise into practical settings. Explore selected assignments, research initiatives and development engagements that demonstrate the range of issues we work on, the methods we apply and the outputs we deliver."
          action={<ArrowLink href="/track-record/projects">View all projects</ArrowLink>}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {[1, 2, 3].map((n) => (
            <article key={n} className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <Chip className="bg-status-success-bg text-status-success border border-border-subtle">[Status]</Chip>
                  <span className="font-mono text-caption text-text-secondary">[Period]</span>
                </div>
                <h3 className="font-headline text-headline-sm text-text-primary">[Project title to be supplied]</h3>
                <div className="flex flex-wrap gap-gutter-sm font-caption text-caption text-text-secondary">
                  <span>
                    Sector: <strong className="font-normal text-text-primary">[Sector]</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Location: <strong className="font-normal text-text-primary">[Location]</strong>
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-text-secondary pt-gutter-sm border-t border-border-subtle">
                [Outcome summary to be supplied]
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* 7. LATEST INSIGHTS */}
      <Section id="insights" tone="slate">
        <SectionHeading
          title="Latest Insights"
          intro="Our Insights section presents accessible analysis of economic developments, public policy, industry trends and emerging development issues. Read perspectives from SPM professionals and invited contributors, supported by evidence, data and relevant research."
          action={<ArrowLink href="/insight">Read the latest insights</ArrowLink>}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {insightCategories.slice(0, 3).map((c) => (
            <article key={c.slug} className="bg-surface border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <Chip className={c.chip}>{c.title}</Chip>
                <h3 className="font-headline text-headline-sm text-text-primary">[Article title to be supplied]</h3>
                <p className="font-body text-body-sm text-text-secondary">[Standfirst summary to be supplied]</p>
              </div>
              <span className="font-caption text-caption text-text-secondary pt-gutter-sm border-t border-border-subtle">
                [Author] · [Date]
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* 8. TRACK RECORD STAT STRIP */}
      <section id="track-record" className="bg-midnight-navy text-on-midnight-navy py-section border-b border-mid-navy">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl text-center">
          {[
            ['1200+', 'Trusted by 1200+ clients'],
            ['1262', '1262 projects done'],
            ['15+', '15+ years of experience'],
          ].map(([figure, label]) => (
            <div key={label} className="flex flex-col items-center gap-gutter-xs">
              <span className="font-display text-display-lg-mobile lg:text-display-lg text-spm-tangerine tabular-nums">{figure}</span>
              <span className="font-title text-title-lg text-on-midnight-navy">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. PARTNERS */}
      <section id="partners" className="bg-porcelain-slate py-section border-b border-border-subtle overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <SectionHeading
            title="Partners"
            intro="We value collaboration with institutions, professionals and organisations whose expertise and objectives complement our work. Our partnerships support knowledge exchange, research collaboration, technical delivery and capacity development."
          />
          <div className="relative w-full overflow-hidden">
            <div className="animate-partner-marquee gap-gutter-lg">
              {[...partnerLogos, ...partnerLogos].map((logo, i) => (
                <div
                  key={i}
                  aria-hidden={i >= partnerLogos.length}
                  className="w-48 h-20 shrink-0 bg-surface border border-border-subtle rounded-sm flex items-center justify-center p-3"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/partner_logos/${logo.file}`}
                    alt={i >= partnerLogos.length ? '' : logo.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <Section id="testimonials">
        <SectionHeading title="Testimonials" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {[1, 2, 3].map((n) => (
            <blockquote key={n} className="bg-soft-tint border border-border-subtle rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <Icon name="format_quote" className="text-[28px] text-deep-navy/30" />
                <p className="font-headline text-body-md lg:text-body-lg text-text-primary">[Approved quote to be supplied]</p>
              </div>
              <footer className="font-body text-body-sm text-text-secondary pt-gutter-md border-t border-border-subtle">
                <span className="block font-bold text-text-primary">[Full name]</span>
                <span>[Position], [Organisation]</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      {/* 11. CLOSING CTA */}
      <CtaBand
        showContacts
        contacts={[
          { label: 'Institutional enquiries', value: site.contact.email },
          { label: 'Advisory & policy strategy', value: site.contact.advisoryEmail },
          { label: 'Telephone', value: site.contact.telephone },
        ]}
      />
    </>
  )
}
