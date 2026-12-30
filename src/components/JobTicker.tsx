'use client'

import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'

import { Icon } from './ui'

type TickerJob = { slug: string; title: string; detail: string }

const KEY = 'spm-job-ticker-dismissed'
const listeners = new Set<() => void>()
/** Used when the browser blocks localStorage, so the close button still works. */
let dismissedNow = ''

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

const readDismissed = () => {
  try {
    return localStorage.getItem(KEY) ?? dismissedNow
  } catch {
    return dismissedNow
  }
}

const buttonCls = 'w-10 h-11 shrink-0 inline-flex items-center justify-center text-white hover:text-spm-tangerine'

/** Moving message fixed to the bottom of the home page. Once closed, it stays away until a new job is announced. */
export function JobTicker({ jobs }: { jobs: TickerJob[] }) {
  const [paused, setPaused] = useState(false)
  // null on the server, so a closed message never flashes up while the page loads.
  const dismissed = useSyncExternalStore<string | null>(subscribe, readDismissed, () => null)
  if (dismissed === null) return null
  const seen = dismissed.split(',')
  if (jobs.every((j) => seen.includes(j.slug))) return null

  const dismiss = () => {
    dismissedNow = jobs.map((j) => j.slug).join(',')
    try {
      localStorage.setItem(KEY, dismissedNow)
    } catch {
      // Storage blocked: the message stays closed until the page is reloaded.
    }
    listeners.forEach((fn) => fn())
  }

  const items = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={`flex min-w-screen shrink-0 items-center justify-around ${copy ? 'motion-reduce:hidden' : ''}`}>
      {jobs.map((j) => (
        <li key={j.slug} className="shrink-0 px-gutter-xl">
          <Link
            href={`/about/careers/${j.slug}`}
            tabIndex={copy ? -1 : undefined}
            className="inline-flex items-center gap-gutter-sm min-h-11 whitespace-nowrap font-body text-body-sm text-white hover:text-spm-tangerine"
          >
            <strong>{j.title}</strong>
            <span>{j.detail}</span>
            <span className="text-spm-tangerine underline underline-offset-2">Apply now</span>
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <section
      data-job-ticker
      aria-label="New job opportunities"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center bg-black text-white border-t-2 border-spm-tangerine"
    >
      <Link
        href="/about/careers#vacancies"
        className="self-stretch shrink-0 inline-flex items-center gap-gutter-sm px-gutter-md bg-spm-tangerine text-on-primary font-label text-label-md"
      >
        <Icon name="campaign" className="text-[18px]" />
        <span className="max-sm:sr-only">We&rsquo;re hiring</span>
      </Link>
      <div className="flex-1 min-w-0 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="animate-job-ticker" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {items(false)}
          {items(true)}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play moving message' : 'Pause moving message'} className={`${buttonCls} motion-reduce:hidden`}>
        <Icon name={paused ? 'play_arrow' : 'pause'} className="text-[16px]" />
      </button>
      <button type="button" onClick={dismiss} aria-label="Close job message" className={buttonCls}>
        <Icon name="close" className="text-[18px]" />
      </button>
    </section>
  )
}
