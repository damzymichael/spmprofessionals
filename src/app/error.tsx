'use client'

import Link from 'next/link'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section
      aria-label="Error"
      className="bg-gradient-to-br from-midnight-navy via-deep-navy to-mid-navy text-on-midnight-navy pt-32 lg:pt-40 pb-section-lg min-h-[70vh] flex items-center"
    >
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg">Something went wrong</h1>
        <p className="font-standfirst text-body-md lg:text-standfirst text-on-midnight-navy/90">
          An unexpected error occurred while loading this page. Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <button
            type="button"
            onClick={reset}
            className="min-h-[48px] px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-md hover:bg-tangerine-ember"
          >
            Try again
          </button>
          <Link href="/" className="inline-flex items-center min-h-[48px] px-gutter-xl rounded-sm bg-surface text-midnight-navy font-label text-label-md hover:bg-tangerine-glow hover:text-spm-tangerine">
            Return to homepage
          </Link>
        </div>
      </div>
    </section>
  )
}
