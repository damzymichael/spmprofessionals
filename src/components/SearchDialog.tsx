'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'

import { searchIndex, type SearchEntry } from '@/content/searchIndex'
import { Icon, cn } from './ui'

const SUGGESTED = [
  '/services',
  '/research',
  '/insight',
  '/journal',
  '/academy',
  '/about/careers',
  '/contact',
]

const iconFor = (type: string) =>
  ({ Page: 'description', Service: 'cases', Insight: 'edit_document', Research: 'analytics' })[
    type
  ] ?? 'menu_book'

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)

  const results: SearchEntry[] = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) {
      return SUGGESTED.map((h) => searchIndex.find((e) => e.href === h)).filter(
        (e): e is SearchEntry => !!e,
      )
    }
    const words = term.split(/\s+/)
    return searchIndex
      .map((e) => {
        const title = e.title.toLowerCase()
        const text = `${title} ${e.excerpt.toLowerCase()}`
        if (!words.every((w) => text.includes(w))) return null
        return { e, score: title.startsWith(term) ? 0 : title.includes(term) ? 1 : 2 }
      })
      .filter((x): x is { e: SearchEntry; score: number } => !!x)
      .sort((a, b) => a.score - b.score)
      .slice(0, 8)
      .map((x) => x.e)
  }, [q])

  // Lock page scroll while open.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (href: string) => {
    onClose()
    if (/^https?:\/\//.test(href)) window.open(href, '_blank', 'noopener,noreferrer')
    else router.push(href)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const pick = results[active]
      if (pick) go(pick.href)
      else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`)
    }
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-start justify-center px-gutter-md pt-[12vh]"
      role="presentation"
    >
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/60" />
      <div
        id="header-search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        className="relative w-full max-w-160 bg-surface text-text-primary rounded-lg border border-border-subtle shadow-2xl overflow-hidden"
      >
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-gutter-sm px-gutter-lg py-gutter-xs border-b border-border-subtle"
        >
          <Icon name="search" className="text-[20px] text-text-secondary" />
          <label htmlFor="global-search-input" className="sr-only">
            Search
          </label>
          <input
            id="global-search-input"
            name="q"
            type="search"
            autoFocus
            autoComplete="off"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="What are you searching for?"
            aria-controls="global-search-results"
            className="flex-1 min-h-14 bg-transparent text-body-lg text-text-primary placeholder:text-text-secondary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={onClose}
            className="hidden sm:inline-flex font-mono text-[11px] text-text-secondary border border-border-subtle rounded px-1.5 py-0.5 hover:text-deep-navy"
          >
            ESC
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="sm:hidden p-1 text-text-secondary"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto overflow-x-hidden py-gutter-md">
          <p className="px-gutter-lg pb-gutter-sm font-label text-label-sm text-text-secondary">
            {q.trim() ? (results.length ? 'Results' : 'No matches') : 'Suggestions'}
          </p>
          <ul id="global-search-results" ref={listRef} role="listbox" className="px-gutter-sm">
            {results.map((r, i) => (
              <li key={r.href} role="option" aria-selected={i === active} data-index={i}>
                <button
                  type="button"
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(r.href)}
                  className={cn(
                    'w-full min-w-0 flex items-center gap-gutter-md px-gutter-md py-3 rounded-sm text-left',
                    i === active ? 'bg-tangerine-glow text-spm-tangerine' : 'text-deep-navy',
                  )}
                >
                  <Icon name={iconFor(r.type)} className="text-[18px] shrink-0 opacity-80" />
                  <span className="font-body text-body-md truncate min-w-0">{r.title}</span>
                  <span className="ml-auto font-label text-label-sm text-text-secondary shrink-0">
                    {r.type}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {q.trim() && (
            <div className="px-gutter-sm">
              <button
                type="button"
                onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)}
                className="mt-gutter-xs w-full min-w-0 flex items-center gap-gutter-sm px-gutter-md py-3 rounded-sm text-left text-deep-navy hover:bg-porcelain-slate"
              >
                <Icon name="search" className="text-[18px]" />
                <span className="font-body text-body-md">
                  See all results for &ldquo;{q.trim()}&rdquo;
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
