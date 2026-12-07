import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <div className="container py-20 lg:py-28 max-w-2xl space-y-6">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-spm-tangerine">
        404 — Page Not Found
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-deep-navy">
        Page not found
      </h1>
      <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
        Page not found. The page may have moved or the address may be incorrect. Explore the SPM
        website using the navigation above or return to the homepage.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors"
        >
          Return to Homepage
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center justify-center rounded border border-deep-navy px-6 py-3 text-sm font-bold text-deep-navy hover:bg-deep-navy hover:text-white transition-colors"
        >
          Search Website
        </Link>
      </div>
    </div>
  )
}
