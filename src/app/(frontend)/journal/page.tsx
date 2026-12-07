import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink, Info, ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getCachedGlobal } from '@/utilities/getGlobals'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'SPM-JARD — SPM Journal of Applied Research and Development',
  description:
    'The SPM Journal of Applied Research and Development (SPM-JARD) is a scholarly platform for applied research and interdisciplinary exchange.',
}

const JOURNAL_LINKS = [
  { label: 'About SPM-JARD', href: '/journal/about' },
  { label: 'Editorial Board', href: '/journal/editorial-board' },
  { label: 'Aims and Scope', href: '/journal/aims-and-scope' },
  { label: 'Author Guidelines', href: '/journal/author-guidelines' },
  { label: 'Submit Manuscript', href: '/journal/submit' },
  { label: 'Peer Review', href: '/journal/peer-review' },
  { label: 'Publication Ethics', href: '/journal/ethics' },
  { label: 'Current Issue & Archives', href: '/journal/issues' },
  { label: 'Special Issues', href: '/journal/special-issues' },
  { label: 'Reviewer Registration', href: '/journal/reviewers' },
]

export default async function JournalLandingPage() {
  let settings: Record<string, unknown> = {}
  try {
    settings = (await getCachedGlobal('journal-settings' as never, 1)()) as unknown as Record<
      string,
      unknown
    >
  } catch {
    settings = {}
  }

  const isLive = settings?.status === 'live'
  const title =
    String(settings?.officialTitle || 'SPM Journal of Applied Research and Development (SPM-JARD)')

  return (
    <div className="pb-16">
      <section className="bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10">
        <div className="container max-w-4xl space-y-4">
          <Breadcrumbs
            items={[
              { label: 'Knowledge & Engagement', href: '/knowledge-engagement' },
              { label: 'SPM Journal' },
            ]}
            dark
          />
          <p className="text-xs font-bold uppercase tracking-widest text-tangerine-ember">
            Scholarly Publishing
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">{title}</h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            The SPM Journal of Applied Research and Development (SPM-JARD) is intended as a
            scholarly platform for research that addresses practical and theoretical questions across
            relevant fields of applied research and development. The journal seeks to encourage
            rigorous scholarship, interdisciplinary exchange and the dissemination of research that
            can inform professional practice, policy and development.
          </p>
          <p className="text-sm text-white/75 leading-relaxed">
            Authors, reviewers and readers should use this section to understand the journal’s
            scope, editorial processes, publication policies and submission requirements. All journal
            information reflects the journal’s actual approved operations.
          </p>

          {/* Operational actions: OJS links if Live, else Forthcoming notice */}
          {isLive && Boolean(settings?.submissionUrl || settings?.ojsUrl) ? (
            <div className="flex flex-wrap gap-3 pt-3">
              {Boolean(settings.submissionUrl) && (
                <a
                  href={String(settings.submissionUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember"
                >
                  <span>Submit a Manuscript (OJS)</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {Boolean(settings.ojsUrl) && (
                <a
                  href={String(settings.ojsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <span>Browse Issues (OJS)</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {Boolean(settings.reviewerRegistrationUrl) && (
                <a
                  href={String(settings.reviewerRegistrationUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <span>Register as Reviewer</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          ) : (
            <div
              role="status"
              className="mt-4 rounded-lg bg-white/10 border border-white/20 p-4 flex items-start gap-3 text-sm text-white/90"
            >
              <Info className="h-5 w-5 text-tangerine-ember shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                {String(
                  settings?.forthcomingNotice ||
                    'SPM-JARD submission and archive portals are forthcoming. Verified publication details will be published here once confirmed.',
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Journal Metadata (only confirmed/filled fields) */}
      {Boolean(
        settings?.publisher ||
          settings?.frequency ||
          settings?.language ||
          settings?.accessModel ||
          (settings?.issnConfirmed && (settings?.issn || settings?.eissn)),
      ) && (
        <section className="py-8 bg-porcelain-slate border-b border-border-subtle">
          <div className="container grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            {Boolean(settings.publisher) && (
              <div>
                <span className="text-xs text-text-secondary block">Publisher</span>
                <strong className="text-deep-navy">{String(settings.publisher)}</strong>
              </div>
            )}
            {Boolean(settings.frequency) && (
              <div>
                <span className="text-xs text-text-secondary block">Frequency</span>
                <strong className="text-deep-navy">{String(settings.frequency)}</strong>
              </div>
            )}
            {Boolean(settings.accessModel) && (
              <div>
                <span className="text-xs text-text-secondary block">Access Model</span>
                <strong className="text-deep-navy">{String(settings.accessModel)}</strong>
              </div>
            )}
            {Boolean(settings.issnConfirmed && settings.issn) && (
              <div>
                <span className="text-xs text-text-secondary block">ISSN</span>
                <strong className="font-mono text-deep-navy">{String(settings.issn)}</strong>
              </div>
            )}
            {Boolean(settings.issnConfirmed && settings.eissn) && (
              <div>
                <span className="text-xs text-text-secondary block">eISSN</span>
                <strong className="font-mono text-deep-navy">{String(settings.eissn)}</strong>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Journal Information Pages */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="container space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
            Journal Information & Policies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {JOURNAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white rounded-lg border border-border-subtle p-5 flex items-center justify-between hover:border-spm-tangerine transition-colors group"
              >
                <span className="font-title font-bold text-deep-navy group-hover:text-spm-tangerine">
                  {item.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-text-secondary group-hover:text-spm-tangerine"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
