import { researchSections, type ResearchRecord } from '@/content/research'
import { site } from '@/content/site'

import { ResearchGrid } from './ResearchCard'
import { ArrowLink, CtaBand, Icon, PageHero, Section, SectionHeading } from './ui'

export function ResearchDetail({
  record,
  related,
}: {
  record: ResearchRecord
  related: ResearchRecord[]
}) {
  const collection = researchSections[record.section]
  const meta = [
    ['Type', record.type],
    ['Series', record.series],
    ['Published', record.date],
    ['Author(s)', record.byline],
    ['Topic', record.topic],
    ['Sector', record.sector],
    ['Coverage', record.coverage],
    ['Identifier', record.identifier || 'Not yet assigned'],
  ].filter(([, v]) => v)

  return (
    <>
      <PageHero
        title={record.title}
        eyebrow={`${record.type} · ${record.date}`}
        crumbs={[
          { label: 'Research', href: '/research' },
          { label: collection.label, href: collection.href },
          { label: record.title },
        ]}
        standfirst={record.byline}
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <article className="lg:col-span-8 flex flex-col gap-gutter-xl">
            {record.notice && (
              <p className="flex gap-gutter-xs p-gutter-md rounded-sm bg-soft-tint border-l-4 border-spm-tangerine font-body text-body-sm text-text-primary">
                <Icon name="info" className="text-[20px] text-spm-tangerine shrink-0" />
                {record.notice}
              </p>
            )}

            {record.findings.length > 0 && (
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-text-primary">Key findings</h2>
                <ol className="flex flex-col gap-gutter-sm">
                  {record.findings.map((f, i) => (
                    <li
                      key={f}
                      className="flex gap-gutter-sm font-body text-body-md text-text-primary"
                    >
                      <span className="font-label text-label-md text-spm-tangerine shrink-0 w-6">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {f}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-text-primary">Abstract</h2>
              <p className="font-body text-body-md text-text-secondary max-w-prose">
                {record.summary}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-text-primary">Method and scope</h2>
              <p className="font-body text-body-md text-text-secondary max-w-prose">
                {record.method ? `${record.method} ` : ''}
                {record.coverage ? `Coverage: ${record.coverage}. ` : ''}Full methodology is set out
                in the technical annex.
              </p>
            </div>

            {record.keywords.length > 0 && (
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-text-primary">Keywords</h2>
                <ul className="flex flex-wrap gap-gutter-xs">
                  {record.keywords.map((k) => (
                    <li
                      key={k}
                      className="px-gutter-sm py-gutter-xs rounded-sm bg-porcelain-slate font-body text-body-sm text-deep-navy"
                    >
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-text-primary">Citation</h2>
              <p className="p-gutter-md rounded-sm bg-porcelain-slate font-body text-body-sm text-text-primary">
                {record.citation}
              </p>
            </div>
          </article>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <dl className="border border-border-subtle border-t-4 border-t-midnight-navy rounded p-gutter-lg divide-y divide-border-subtle">
              {meta.map(([label, value]) => (
                <div key={label} className="py-gutter-sm flex flex-col gap-1">
                  <dt className="font-label text-label-sm uppercase tracking-wider text-text-secondary">
                    {label}
                  </dt>
                  <dd className="font-body text-body-sm text-text-primary">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="bg-soft-tint border border-border-subtle rounded p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-text-primary">Download</h2>
              {record.download ? (
                <>
                  <p className="font-body text-body-sm text-text-secondary">
                    Full {record.type.toLowerCase()} (PDF
                    {record.download.filesize
                      ? `, ${Math.max(1, Math.round(record.download.filesize / 1024))} KB`
                      : ''}
                    ).
                  </p>
                  <a
                    href={record.download.url}
                    download={record.download.filename}
                    className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg rounded-sm bg-midnight-navy text-on-secondary font-label text-label-md transition-colors hover:bg-mid-navy"
                  >
                    <Icon name="download" className="text-[18px]" /> Download PDF
                  </a>
                </>
              ) : (
                <>
                  <p className="font-body text-body-sm text-text-secondary">
                    The full {record.type.toLowerCase()} is being prepared for release. Request a
                    copy from the research team.
                  </p>
                  <ArrowLink
                    href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`Request: ${record.title}`)}`}
                  >
                    Request a copy
                  </ArrowLink>
                </>
              )}
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="slate">
          <SectionHeading
            title="Related publications"
            action={
              <ArrowLink href={collection.href}>Browse {collection.label.toLowerCase()}</ArrowLink>
            }
          />
          <ResearchGrid records={related} />
        </Section>
      )}

      <CtaBand />
    </>
  )
}
