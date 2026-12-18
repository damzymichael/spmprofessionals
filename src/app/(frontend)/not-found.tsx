import Link from 'next/link'

import { ButtonLink, Icon } from '@/components/ui'

export default function NotFound() {
  return (
    <section
      aria-label="Page not found"
      className="bg-soft-tint text-text-primary border-b border-border-subtle pt-32 lg:pt-40 pb-section-lg min-h-[70vh] flex items-center"
    >
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        <span className="font-mono text-mono-lg text-spm-tangerine">404</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-text-primary">Page not found</h1>
        <p className="font-standfirst text-body-md lg:text-standfirst text-text-secondary">
          The page may have moved or the address may be incorrect. Explore the SPM website using the navigation above or
          return to the homepage.
        </p>
        <form action="/search" role="search" className="w-full flex flex-col sm:flex-row gap-gutter-sm">
          <label htmlFor="not-found-search" className="sr-only">
            Search
          </label>
          <input
            id="not-found-search"
            name="q"
            type="search"
            placeholder="Search research, reports, insights, projects and pages…"
            className="flex-1 min-h-[48px] px-gutter-md rounded-sm bg-surface text-text-primary border border-border-subtle focus:outline-none focus:border-spm-tangerine focus:ring-2 focus:ring-spm-tangerine/20"
          />
          <button type="submit" className="min-h-[48px] px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-md hover:bg-tangerine-ember">
            Search
          </button>
        </form>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <ButtonLink href="/" variant="navy">
            <Icon name="home" className="text-[18px]" /> Return to homepage
          </ButtonLink>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-xl py-gutter-sm rounded-sm border border-midnight-navy bg-surface font-label text-label-md text-midnight-navy transition-[color,border-color,transform] duration-200 hover:border-spm-tangerine hover:text-spm-tangerine hover:scale-[1.03] active:scale-95"
          >
            <Icon name="mail" className="text-[18px]" /> Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
