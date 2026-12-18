'use client'

import { House, Mail, RotateCcw } from 'lucide-react'
import Link from 'next/link'

const button =
  'inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-sm font-label text-label-md transition-[color,background-color,border-color,transform] duration-200 hover:scale-[1.03] active:scale-95'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section
      aria-label="Error"
      className="bg-soft-tint text-text-primary border-b border-border-subtle pt-32 lg:pt-40 pb-section-lg min-h-[70vh] flex items-center"
    >
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        <span className="font-mono text-mono-lg text-spm-tangerine">Error</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-text-primary">Something went wrong</h1>
        <p className="font-standfirst text-body-md lg:text-standfirst text-text-secondary">
          An unexpected error occurred while loading this page. Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <button
            type="button"
            onClick={reset}
            className={`${button} bg-spm-tangerine text-on-primary hover:bg-tangerine-ember`}
          >
            <RotateCcw className="size-[18px]" aria-hidden /> Try again
          </button>
          <Link href="/" className={`${button} bg-midnight-navy text-on-secondary hover:bg-mid-navy`}>
            <House className="size-[18px]" aria-hidden /> Return to homepage
          </Link>
          <Link
            href="/contact"
            className={`${button} border border-midnight-navy bg-surface text-midnight-navy hover:border-spm-tangerine hover:text-spm-tangerine`}
          >
            <Mail className="size-[18px]" aria-hidden /> Contact us
          </Link>
        </div>
        {error.digest && (
          <p className="font-mono text-caption text-text-secondary">Reference: {error.digest}</p>
        )}
      </div>
    </section>
  )
}
