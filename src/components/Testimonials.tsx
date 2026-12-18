import Link from 'next/link'
import { FaStar } from 'react-icons/fa6'

import { site } from '@/content/site'
import type { Testimonial } from '@/lib/testimonials'
import { Icon, cn } from './ui'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** A single client testimonial: stars, quote, and photo (or initials) with name and role. */
export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-col gap-gutter-md">
        {t.rating ? (
          <div className="flex gap-0.5 text-spm-tangerine" role="img" aria-label={`Rated ${t.rating} out of 5`}>
            {Array.from({ length: t.rating }, (_, n) => (
              <FaStar key={n} aria-hidden="true" className="w-4 h-4" />
            ))}
          </div>
        ) : (
          <Icon name="format_quote" className="text-[28px] text-deep-navy/30" />
        )}
        <blockquote className="font-body text-body-md text-text-primary italic text-pretty">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
      </div>
      <figcaption className="flex items-center gap-gutter-md">
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- CMS image (local or Cloudinary)
          <img
            src={t.photo.url}
            alt={t.photo.alt}
            width={56}
            height={56}
            loading="lazy"
            className="w-14 h-14 rounded-full object-cover object-top shrink-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="w-14 h-14 rounded-full shrink-0 bg-deep-navy text-on-midnight-navy inline-flex items-center justify-center font-label text-label-md"
          >
            {initials(t.name)}
          </span>
        )}
        <div className="flex flex-col">
          <span className="font-title text-title-lg font-normal text-text-primary">{t.name}</span>
          <span className="font-body text-body-sm text-text-secondary">{t.role}</span>
        </div>
      </figcaption>
    </figure>
  )
}

export function TestimonialGrid({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
      {testimonials.map((t) => (
        <TestimonialCard key={t.id} t={t} />
      ))}
    </div>
  )
}

/** Shown where testimonials are listed but none are published yet (or the CMS is unreachable). */
export function TestimonialsEmptyState({ slots = 3, className }: { slots?: number; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {Array.from({ length: slots }, (_, n) => (
          <div
            key={n}
            className="bg-soft-tint/60 border border-dashed border-placeholder-border rounded-md p-gutter-xl min-h-64 flex flex-col gap-gutter-sm"
          >
            <span className="h-4 w-20 rounded-full bg-border-subtle/70" />
            <span className="h-4 w-11/12 rounded-sm bg-border-subtle/60" />
            <span className="h-4 w-4/5 rounded-sm bg-border-subtle/60" />
            <span className="h-4 w-2/3 rounded-sm bg-border-subtle/50" />
            <div className="mt-auto flex items-center gap-gutter-md">
              <span className="w-14 h-14 rounded-full bg-border-subtle/60" />
              <div className="flex flex-col gap-2 flex-1">
                <span className="h-3 w-1/2 rounded-sm bg-border-subtle/60" />
                <span className="h-3 w-1/3 rounded-sm bg-border-subtle/40" />
              </div>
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
            <Icon name="format_quote" className="text-[20px]" />
          </span>
          <p className="font-title text-title-md font-bold text-text-primary">Client feedback coming soon</p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">
            Testimonials are published with the permission of the clients and collaborators who give them. To hear about
            our work first-hand,{' '}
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
