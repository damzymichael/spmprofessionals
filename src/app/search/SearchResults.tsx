'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'

import { Icon } from '@/components/ui'
import { searchIndex } from '@/content/searchIndex'

export function SearchResults() {
  const params = useSearchParams()
  const router = useRouter()
  const q = (params.get('q') ?? '').trim()

  const results = useMemo(() => {
    if (!q) return []
    const terms = q.toLowerCase().split(/\s+/)
    return searchIndex
      .map((e) => {
        const hay = `${e.title} ${e.excerpt} ${e.type}`.toLowerCase()
        const score = terms.reduce((s, t) => s + (e.title.toLowerCase().includes(t) ? 3 : 0) + (hay.includes(t) ? 1 : 0), 0)
        const all = terms.every((t) => hay.includes(t))
        return { e, score: all ? score : 0 }
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.e)
  }, [q])

  return (
    <div className="flex flex-col gap-gutter-lg">
      <form
        role="search"
        className="flex flex-col sm:flex-row gap-gutter-md"
        onSubmit={(e) => {
          e.preventDefault()
          const v = new FormData(e.currentTarget).get('q')?.toString() ?? ''
          router.push(`/search?q=${encodeURIComponent(v)}`)
        }}
      >
        <label htmlFor="search-page-input" className="sr-only">
          Search
        </label>
        <div className="relative flex-1 flex items-center">
          <Icon name="search" className="text-[20px] text-text-secondary absolute left-3 pointer-events-none" />
          <input
            id="search-page-input"
            key={q}
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search research, reports, insights, projects and pages…"
            className="w-full min-h-[48px] pl-10 pr-gutter-md rounded-sm bg-soft-tint border border-border-subtle text-body-md focus:border-deep-navy focus:outline-none"
          />
        </div>
        <button type="submit" className="min-h-[48px] px-gutter-xl rounded-sm bg-midnight-navy text-on-secondary font-label text-label-md hover:bg-mid-navy">
          Search
        </button>
      </form>

      {q && (
        <p className="font-body text-body-sm text-text-secondary" role="status">
          {results.length} result{results.length === 1 ? '' : 's'} for “{q}”
        </p>
      )}

      {q && results.length === 0 && (
        <div className="bg-soft-tint border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
          <p className="font-body text-body-lg text-text-primary">
            We could not find a result matching your search. Try another keyword or browse our{' '}
            <Link href="/services" className="underline hover:text-spm-tangerine">Services</Link>,{' '}
            <Link href="/research" className="underline hover:text-spm-tangerine">Research</Link> and{' '}
            <Link href="/insight" className="underline hover:text-spm-tangerine">Insights</Link> sections.
          </p>
        </div>
      )}

      <ul className="flex flex-col divide-y divide-border-subtle">
        {results.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="group flex flex-col gap-1 py-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-text-secondary">{r.type}</span>
              <span className="font-headline text-headline-sm text-deep-navy group-hover:text-spm-tangerine">{r.title}</span>
              <span className="font-body text-body-sm text-text-secondary line-clamp-2">{r.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
