'use client'

import { useRef, useState } from 'react'

import { Icon } from './ui'

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  return (
    <video
      ref={ref}
      id="hero-video"
      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
    >
      <source src="/video/hero.mp4" type="video/mp4" />
    </video>
  )
}

export function HeroVideoToggle() {
  const [paused, setPaused] = useState(false)
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label={paused ? 'Play background video' : 'Pause background video'}
      onClick={() => {
        const v = document.getElementById('hero-video') as HTMLVideoElement | null
        if (!v) return
        if (paused) void v.play()
        else v.pause()
        setPaused(!paused)
      }}
      className="pointer-events-auto inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-xs rounded-sm bg-midnight-navy/90 border border-on-midnight-navy/40 text-on-midnight-navy font-label text-label-sm hover:bg-surface hover:text-midnight-navy transition-colors"
    >
      <Icon name={paused ? 'play_arrow' : 'pause'} className="text-[18px]" />
      <span>{paused ? 'Play' : 'Pause'}</span>
    </button>
  )
}
