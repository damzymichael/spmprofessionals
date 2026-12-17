'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

import { Icon } from './ui'

// position: object-position for the cover crop (keeps faces in frame).
const slides = [
  { src: '/images/hero_section/hero_4.png', position: 'center' },
  { src: '/images/hero_section/hero_3.png', position: 'center top' },
  { src: '/images/hero_section/hero_2.png', position: 'center' },
  { src: '/images/hero_section/spm_professionals_leadership.jpeg', position: 'center' },
]

const INTERVAL_MS = 6000
const TOGGLE_EVENT = 'hero-slider-toggle'

/** Background slider for the home hero. Kept under the old name so page imports stay unchanged. */
export function HeroVideo() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const onToggle = (e: Event) => setPaused((e as CustomEvent<boolean>).detail)
    window.addEventListener(TOGGLE_EVENT, onToggle)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true)
    return () => window.removeEventListener(TOGGLE_EVENT, onToggle)
  }, [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{
          width: `${slides.length * 100}%`,
          transform: `translateX(-${(index * 100) / slides.length}%)`,
        }}
      >
        {slides.map(({ src, position }, i) => (
          <div key={src} className="relative h-full" style={{ width: `${100 / slides.length}%` }}>
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function HeroVideoToggle() {
  const [paused, setPaused] = useState(false)
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label={paused ? 'Play background slideshow' : 'Pause background slideshow'}
      onClick={() => {
        const next = !paused
        window.dispatchEvent(new CustomEvent(TOGGLE_EVENT, { detail: next }))
        setPaused(next)
      }}
      className="pointer-events-auto inline-flex items-center gap-gutter-xs min-h-11 px-gutter-md py-gutter-xs rounded-sm bg-midnight-navy/90 border border-on-midnight-navy/40 text-on-midnight-navy font-label text-label-sm hover:bg-surface hover:text-midnight-navy transition-colors"
    >
      <Icon name={paused ? 'play_arrow' : 'pause'} className="text-[18px]" />
      <span>{paused ? 'Play' : 'Pause'}</span>
    </button>
  )
}
