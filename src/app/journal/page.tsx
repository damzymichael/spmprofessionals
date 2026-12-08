import type { Metadata } from 'next'

import { ButtonLink, CardLink, PageHero, Placeholder, Section } from '@/components/ui'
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
        eyebrow="Knowledge & Engagement · SPM Journal"
        title="SPM Journal of Applied Research and Development (SPM-JARD)"
        crumbs={[{ label: 'Knowledge & Engagement' }, { label: 'SPM Journal' }]}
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
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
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
                  <div key={p.label} className="py-gutter-sm flex flex-col gap-1">
                    <dt className="font-label text-label-sm uppercase tracking-wider text-text-secondary">{p.label}</dt>
                    <dd className="font-mono text-body-sm text-text-primary">{p.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <Section id="quick-links" tone="slate" label="Journal sections">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-text-primary">Journal sections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {journalPages.map((p) => (
            <CardLink key={p.slug} href={`/journal/${p.slug}`} icon={p.icon} iconClass="bg-porcelain-slate text-deep-navy" title={p.title} />
          ))}
        </div>
      </Section>

      <Section id="journal-modules" label="Journal modules">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          {[
            ['Current issue', '[Vol., Issue, Year and table of contents]'],
            ['Latest articles', '[Latest published articles]'],
            ['Call for papers', '[Theme and submission deadline]'],
          ].map(([h, p]) => (
            <div key={h} className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-deep-navy">{h}</h2>
              <Placeholder tall>{p}</Placeholder>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
