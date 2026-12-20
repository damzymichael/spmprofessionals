'use client'

import { useId, useMemo, useState } from 'react'

import type { ResearchFilterOption, ResearchRecord } from '@/content/research'

import { ResearchGrid } from './ResearchCard'
import { Icon } from './ui'

const selectClass =
  'w-full min-h-12 pl-gutter-md pr-10 rounded-sm bg-surface border border-border-subtle font-body text-body-md text-text-primary appearance-none cursor-pointer focus:outline-none focus:border-spm-tangerine focus:ring-2 focus:ring-spm-tangerine/20'

function FilterSelect({
  label,
  value,
  onChange,
  allLabel,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  allLabel: string
  options: ResearchFilterOption[]
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={id} className="font-label text-label-sm uppercase tracking-wider text-text-secondary">
        {label}
      </label>
      <div className="relative">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
          <option value="">{allLabel}</option>
          {options.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon
          name="expand_more"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[20px] text-text-secondary"
        />
      </div>
    </div>
  )
}

const matches = (r: ResearchRecord, q: string) =>
  [r.title, r.summary, r.byline, r.series, r.topic, r.type, ...r.keywords].join(' ').toLowerCase().includes(q)

/** Search box plus Type / Topic / Year filters over a list of publications (filtered in the browser). */
export function ResearchLibrary({
  records,
  types,
  topics,
}: {
  records: ResearchRecord[]
  types: ResearchFilterOption[]
  topics: ResearchFilterOption[]
}) {
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [topic, setTopic] = useState('')
  const [year, setYear] = useState('')

  const years = useMemo(
    () =>
      [...new Set(records.map((r) => r.year))]
        .sort((a, b) => b.localeCompare(a))
        .map((y) => ({ slug: y, label: y })),
    [records],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return records.filter(
      (r) =>
        (!type || r.typeSlug === type) &&
        (!topic || r.topicSlug === topic) &&
        (!year || r.year === year) &&
        (!q || matches(r, q)),
    )
  }, [records, query, type, topic, year])

  const filtered = Boolean(query || type || topic || year)
  const reset = () => {
    setQuery('')
    setType('')
    setTopic('')
    setYear('')
  }

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div
        role="search"
        className="bg-soft-tint border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor={searchId} className="font-label text-label-md text-text-primary">
            Search the library
          </label>
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-text-secondary"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, keyword or series…"
              className="w-full min-h-12 pl-10 pr-gutter-md rounded-sm bg-surface border border-border-subtle font-body text-body-md text-text-primary focus:outline-none focus:border-spm-tangerine focus:ring-2 focus:ring-spm-tangerine/20"
            />
          </div>
        </div>
        <div className={`grid grid-cols-1 gap-gutter-md ${types.length > 1 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
          {types.length > 1 && (
            <FilterSelect label="Type" value={type} onChange={setType} allLabel="All types" options={types} />
          )}
          <FilterSelect label="Topic" value={topic} onChange={setTopic} allLabel="All topics" options={topics} />
          <FilterSelect label="Year" value={year} onChange={setYear} allLabel="All years" options={years} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-border-subtle">
          <p aria-live="polite" className="font-body text-body-sm text-text-secondary">
            <span className="font-label text-label-md text-text-primary">
              {results.length} {results.length === 1 ? 'record' : 'records'}
            </span>{' '}
            · Sorted by publication date
          </p>
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 font-label text-label-sm text-deep-navy underline underline-offset-4 hover:text-spm-tangerine"
            >
              <Icon name="close" className="text-[16px]" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {results.length ? (
        <ResearchGrid records={results} />
      ) : (
        <div className="bg-surface border border-dashed border-placeholder-border rounded-md p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
          <Icon name="search" className="text-[32px] text-text-secondary" />
          <p className="font-title text-title-lg text-deep-navy">No publications match your search</p>
          <p className="font-body text-body-md text-text-secondary max-w-prose">
            Try a different keyword or remove a filter.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-gutter-xs min-h-11 px-gutter-lg rounded-sm bg-midnight-navy text-on-secondary font-label text-label-md hover:bg-mid-navy"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
