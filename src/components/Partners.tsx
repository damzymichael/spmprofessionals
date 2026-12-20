import Link from 'next/link'
import { Handshake } from 'lucide-react'

import { site } from '@/content/site'
import type { Partner } from '@/lib/partners'

/** Home page strip of partner logos, scrolling endlessly. */
export function PartnerMarquee({ partners }: { partners: Partner[] }) {
  const logos = partners.filter((p) => p.logo)
  if (!logos.length) return null
  return (
    <div className="relative w-full overflow-hidden">
      <div className="animate-partner-marquee gap-gutter-lg">
        {[...logos, ...logos].map((p, i) => (
          <div
            key={`${p.id}-${i}`}
            aria-hidden={i >= logos.length}
            className="w-48 h-24 shrink-0 flex items-center justify-center px-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.logo!.url}
              alt={i >= logos.length ? '' : p.logo!.alt}
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function PartnerCard({ partner }: { partner: Partner }) {
  const name = partner.website ? (
    <a
      href={partner.website}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-spm-tangerine underline-offset-4 hover:underline"
    >
      {partner.name}
    </a>
  ) : (
    partner.name
  )
  return (
    <article className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col">
      <div className="h-32 border-b border-border-subtle bg-white flex items-center justify-center p-gutter-md">
        {partner.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={partner.logo.url} alt={partner.logo.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
        )}
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
        {partner.relationship && (
          <span className="self-start px-gutter-xs py-0.5 rounded-sm bg-porcelain-slate font-label text-label-sm text-deep-navy">
            {partner.relationship}
          </span>
        )}
        <h3 className="font-title text-title-lg text-deep-navy">{name}</h3>
        {partner.description && (
          <p className="font-body text-body-sm text-text-secondary">{partner.description}</p>
        )}
        {partner.period && (
          <p className="mt-auto pt-gutter-xs font-mono text-caption text-text-secondary">{partner.period}</p>
        )}
      </div>
    </article>
  )
}

export function PartnerGrid({ partners }: { partners: Partner[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
      {partners.map((p) => (
        <PartnerCard key={p.id} partner={p} />
      ))}
    </div>
  )
}

export function PartnersEmptyState() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {[0, 1, 2, 3].map((n) => (
          <div
            key={n}
            className="bg-soft-tint/60 border border-dashed border-placeholder-border rounded-md min-h-64 flex flex-col"
          >
            <span className="h-32 border-b border-dashed border-placeholder-border" />
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="h-3 w-24 rounded-full bg-border-subtle/70" />
              <span className="h-5 w-3/4 rounded-sm bg-border-subtle/60" />
              <span className="h-3 w-full rounded-full bg-border-subtle/40" />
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
            <Handshake className="size-5" />
          </span>
          <p className="font-title text-title-md font-bold text-text-primary">Partner profiles coming soon</p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">
            To explore a partnership,{' '}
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
