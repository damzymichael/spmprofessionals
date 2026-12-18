import Link from 'next/link'

import { site } from '@/content/site'
import type { CaseStudy } from '@/lib/caseStudies'
import { Icon } from './ui'

function Block({ label, icon, children }: { label: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <h4 className="flex items-center gap-gutter-xs font-mono text-caption uppercase tracking-widest text-text-secondary">
        <Icon name={icon} className="text-[16px] text-spm-tangerine" />
        {label}
      </h4>
      {children}
    </div>
  )
}

const prose = 'font-body text-body-md text-text-primary text-pretty'

/** One case study: header with meta, then challenge / approach / outputs / outcome, then limitations. */
export function CaseStudyCard({ c, n }: { c: CaseStudy; n: number }) {
  const meta = [
    ['Period', c.period],
    ['Location', c.location],
    ['Client', c.client],
    ["SPM's role", c.role],
  ]
  return (
    <article className="bg-surface border border-border-subtle rounded-md shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <header className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md border-b border-border-subtle">
        <span className="font-mono text-label-sm uppercase tracking-widest text-spm-tangerine">
          Case study {String(n).padStart(2, '0')} · {c.sector}
        </span>
        <h3 className="font-headline text-headline-sm lg:text-headline-md text-text-primary text-balance">{c.title}</h3>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-border-subtle">
          {meta.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1">
              <dt className="font-mono text-caption uppercase tracking-widest text-text-secondary">{k}</dt>
              <dd className="font-label text-label-md text-text-primary">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="p-gutter-lg lg:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <Block label="The challenge" icon="error">
          <p className={prose}>{c.challenge}</p>
        </Block>
        <Block label="Our approach" icon="analytics">
          <p className={prose}>{c.approach}</p>
        </Block>
        <Block label="Outputs" icon="description">
          <ul className="flex flex-col gap-gutter-xs">
            {c.outputs.map((o) => (
              <li key={o} className={`flex items-start gap-gutter-xs ${prose}`}>
                <Icon name="check" className="text-[18px] text-deep-navy mt-1 shrink-0" />
                {o}
              </li>
            ))}
          </ul>
        </Block>
        <Block label="Outcome and evidence" icon="trending_up">
          <p className={prose}>{c.outcome}</p>
        </Block>
      </div>

      <footer className="mx-gutter-lg lg:mx-gutter-xl mb-gutter-lg lg:mb-gutter-xl bg-soft-tint border-l-4 border-spm-tangerine rounded-sm p-gutter-md flex flex-col gap-gutter-xs">
        <span className="font-label text-label-md text-text-primary">What we cannot claim</span>
        <p className="font-body text-body-sm text-text-secondary text-pretty">{c.limitations}</p>
      </footer>
    </article>
  )
}

export function CaseStudyList({ caseStudies }: { caseStudies: CaseStudy[] }) {
  return (
    <div className="flex flex-col gap-gutter-xl">
      {caseStudies.map((c, i) => (
        <CaseStudyCard key={c.id} c={c} n={i + 1} />
      ))}
    </div>
  )
}

/** Shown when no case studies are published yet (or the CMS is unreachable). */
export function CaseStudiesEmptyState() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="flex flex-col gap-gutter-lg">
        {[0, 1].map((n) => (
          <div
            key={n}
            className="bg-soft-tint/60 border border-dashed border-placeholder-border rounded-md p-gutter-xl min-h-56 flex flex-col gap-gutter-sm"
          >
            <span className="h-3 w-40 rounded-full bg-border-subtle/70" />
            <span className="h-6 w-2/3 rounded-sm bg-border-subtle/60" />
            <div className="grid grid-cols-2 gap-gutter-md mt-gutter-md">
              <span className="h-16 rounded-sm bg-border-subtle/40" />
              <span className="h-16 rounded-sm bg-border-subtle/40" />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-gutter-md">
        <div
          role="status"
          className="bg-surface/95 backdrop-blur-sm border border-border-subtle rounded-md shadow-md px-gutter-lg py-gutter-md max-w-md flex flex-col items-center text-center gap-gutter-xs"
        >
          <span className="w-10 h-10 rounded-full bg-spm-tangerine/10 text-spm-tangerine inline-flex items-center justify-center">
            <Icon name="cases" className="text-[20px]" />
          </span>
          <p className="font-title text-title-md font-bold text-text-primary">Case studies are being prepared</p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">
            Approved case studies will appear here. To discuss our work in your sector,{' '}
            <Link href="/contact" className="text-spm-tangerine underline underline-offset-2 hover:text-tangerine-ember">
              contact us
            </Link>{' '}
            or email{' '}
            <a
              href={`mailto:${site.contact.email}`}
              className="text-spm-tangerine underline underline-offset-2 hover:text-tangerine-ember"
            >
              {site.contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
