import type { Metadata } from 'next'

import { ButtonLink, Icon, PageHero } from '@/components/ui'
import { journalPlatformUrl, publicationInfo } from '@/content/journal'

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
      />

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
            <ButtonLink href={journalPlatformUrl} className="self-start">
              Visit the journal platform
              <Icon name="arrow_forward" className="text-[18px]" />
            </ButtonLink>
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
    </>
  )
}
