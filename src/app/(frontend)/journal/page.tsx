import type { Metadata } from 'next'

import { Megaphone } from 'lucide-react'

import { ArrowLink, ButtonLink, CardLink, PageHero, Section } from '@/components/ui'
import { journalPages, publicationInfo } from '@/content/journal'

export const metadata: Metadata = {
  title: 'SPM-JARD │ Journal of Applied Research and Development',
  description:
    'The SPM Journal of Applied Research and Development (SPM-JARD) is a scholarly platform for research that addresses practical and theoretical questions across applied research and development.',
}

export default function JournalPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="SPM Journal of Applied Research and Development (SPM-JARD)"
        crumbs={[{ label: 'Journal', href: '/journal' }, { label: 'SPM Journal' }]}
        standfirst="The SPM Journal of Applied Research and Development (SPM-JARD) is intended as a scholarly platform for research that addresses practical and theoretical questions across relevant fields of applied research and development. The journal seeks to encourage rigorous scholarship, interdisciplinary exchange and the dissemination of research that can inform professional practice, policy and development."
      >
        <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
          <ButtonLink href="/journal/submit">Submit Manuscript</ButtonLink>
          <ButtonLink href="/journal/author-guidelines" variant="light">
            Author Guidelines
          </ButtonLink>
        </div>
      </PageHero>

      <section id="about" className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl max-w-prose">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-deep-navy">About SPM-JARD</h2>
              <p className="font-body text-body-lg text-text-primary">
                SPM-JARD publishes scholarly and applied contributions that advance understanding of contemporary challenges
                and contribute to knowledge, policy and practice. The journal welcomes original research and other article
                types that fall within its approved aims and scope.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-deep-navy">Editorial commitment</h2>
              <p className="font-body text-body-lg text-text-secondary">
                The journal is committed to editorial independence, fair assessment, research integrity, transparency and
                the responsible correction of the scholarly record.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-deep-navy">Aims</h2>
              <p className="font-body text-body-lg text-text-secondary">
                SPM-JARD aims to provide a platform for high-quality applied research and interdisciplinary scholarship;
                encourage the exchange of ideas between researchers and practitioners; disseminate findings relevant to
                policy, institutions and development; and support the translation of research into practice.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-deep-navy">Scope</h2>
              <p className="font-body text-body-lg text-text-secondary">
                Subject areas may include economics and finance; public policy and governance; business and management;
                development studies; public health; environment and climate; data, statistics and research methods;
                education and human capital; and other related fields approved by the editorial board.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="bg-porcelain-slate border border-border-subtle border-t-4 border-t-deep-navy rounded-md p-gutter-xl flex flex-col gap-gutter-md lg:sticky lg:top-28">
              <h2 className="font-headline text-headline-sm text-deep-navy">Publication information</h2>
              <dl className="flex flex-col divide-y divide-border-subtle">
                {publicationInfo.map((p) => (
                  <div key={p.label} className="py-gutter-md flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-sm font-bold uppercase tracking-wider text-spm-tangerine">{p.label}</dt>
                    <dd className="font-body text-body-md text-text-secondary whitespace-pre-line wrap-break-word">{p.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <Section id="quick-links" tone="slate" label="Journal sections">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Journal Sections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {journalPages.map((p) => (
            <CardLink key={p.slug} href={`/journal/${p.slug}`} icon={p.icon} title={p.title} />
          ))}
        </div>
      </Section>

      <Section id="journal-modules" label="Journal modules">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Current issue */}
          <article className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <header className="bg-black text-on-midnight-navy p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">Current issue</span>
              <h2 className="font-headline text-headline-sm text-on-midnight-navy">[Vol. X, Issue X, Year]</h2>
              <span className="font-mono text-caption text-on-midnight-navy/70">ISSN [to be supplied] · Published [Month Year]</span>
            </header>
            <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
              <h3 className="font-label text-label-sm uppercase tracking-wider text-text-secondary">Table of contents</h3>
              <ol className="flex flex-col divide-y divide-border-subtle">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="flex items-baseline gap-gutter-sm py-gutter-sm">
                    <span className="font-mono text-caption text-spm-tangerine w-5 shrink-0">{String(n).padStart(2, '0')}</span>
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className="font-body text-body-sm text-text-primary">[Article title]</span>
                      <span className="font-caption text-caption text-text-secondary">[Author(s)]</span>
                    </div>
                    <span className="font-mono text-caption text-text-secondary shrink-0">pp. [x–y]</span>
                  </li>
                ))}
              </ol>
              <ArrowLink href="/journal/issues" className="mt-auto self-start">
                View full issue
              </ArrowLink>
            </div>
          </article>

          {/* Latest articles */}
          <article className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">Latest articles</span>
              <h2 className="font-headline text-headline-sm text-text-primary">Recently published</h2>
            </div>
            <ul className="flex flex-col gap-gutter-sm flex-1">
              {['Research article', 'Policy note', 'Review article'].map((type) => (
                <li key={type}>
                  <div className="group bg-soft-tint border border-border-subtle rounded p-gutter-md flex flex-col gap-gutter-xs transition-colors hover:border-spm-tangerine">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="px-gutter-sm py-0.5 rounded-sm bg-tangerine-glow text-spm-tangerine font-label text-label-sm">
                        {type}
                      </span>
                      <span className="font-mono text-caption text-text-secondary">[Date]</span>
                    </div>
                    <span className="font-headline text-body-lg text-text-primary group-hover:text-spm-tangerine transition-colors">
                      [Article title to be supplied]
                    </span>
                    <span className="font-caption text-caption text-text-secondary">[Author(s)] · DOI [to be supplied]</span>
                  </div>
                </li>
              ))}
            </ul>
            <ArrowLink href="/journal/issues" className="self-start">
              Browse all articles
            </ArrowLink>
          </article>

          {/* Call for papers */}
          <article className="relative bg-spm-tangerine text-white rounded-md p-gutter-lg flex flex-col gap-gutter-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <Megaphone aria-hidden="true" className="absolute -right-6 -top-6 w-36 h-36 text-white/10 rotate-12" />
            <div className="relative flex flex-col gap-gutter-xs">
              <span className="font-mono text-caption uppercase tracking-widest text-white/80">Call for papers</span>
              <h2 className="font-headline text-headline-sm text-white">[Theme of the call]</h2>
              <p className="font-body text-body-sm text-white/90">
                [Short description of the theme and the kinds of submissions invited.]
              </p>
            </div>
            <dl className="relative grid grid-cols-2 gap-gutter-sm">
              {[
                ['Submission deadline', '[DD Month YYYY]'],
                ['Publication', '[Vol., Issue]'],
              ].map(([k, v]) => (
                <div key={k} className="bg-black/15 rounded p-gutter-sm flex flex-col gap-1">
                  <dt className="font-mono text-caption uppercase tracking-wider text-white/80">{k}</dt>
                  <dd className="font-label text-label-md text-white">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="relative flex flex-col gap-gutter-xs">
              <span className="font-mono text-caption uppercase tracking-wider text-white/80">Topics of interest</span>
              <ul className="flex flex-col gap-1 font-body text-body-sm text-white">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                    [Topic {n}]
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-auto flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <ButtonLink href="/journal/submit" variant="navy">
                Submit a manuscript
              </ButtonLink>
              <ButtonLink href="/journal/author-guidelines" variant="light">
                Author guidelines
              </ButtonLink>
            </div>
          </article>
        </div>
      </Section>
    </>
  )
}
