import Link from 'next/link'

import { ButtonLink, Icon } from '@/components/ui'

export default function NotFound() {
  return (
    <section
      aria-label="Page not found"
      className="bg-gradient-to-br from-midnight-navy via-deep-navy to-mid-navy text-on-midnight-navy pt-32 lg:pt-40 pb-section-lg min-h-[70vh] flex items-center"
    >
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        <span className="font-mono text-mono-lg text-spm-tangerine">404</span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg">Page not found</h1>
        <p className="font-standfirst text-body-md lg:text-standfirst text-on-midnight-navy/90">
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
            className="flex-1 min-h-[48px] px-gutter-md rounded-sm bg-surface text-text-primary border border-border-subtle focus:outline-none"
          />
          <button type="submit" className="min-h-[48px] px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-md hover:bg-tangerine-ember">
            Search
          </button>
        </form>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <ButtonLink href="/" variant="light">
            <Icon name="home" className="text-[18px]" /> Return to homepage
          </ButtonLink>
          <Link href="/contact" className="inline-flex items-center min-h-[48px] font-label text-label-md hover:text-tangerine-ember">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
