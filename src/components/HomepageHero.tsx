'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { LinkButton } from '@/components/LinkButton'
import type { LinkFieldValue } from '@/utilities/resolveLink'

export type HomepageHeroProps = {
  headline: string
  supportingCopy: string
  primaryCta?: LinkFieldValue
  secondaryCta?: LinkFieldValue
  videoUrl?: string | null
  posterUrl?: string | null
}

export function HomepageHero({
  headline,
  supportingCopy,
  primaryCta,
  secondaryCta,
  videoUrl,
  posterUrl,
}: HomepageHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setIsPlaying(false)
        videoRef.current?.pause()
      }
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const togglePlayback = () => {
    const vid = videoRef.current
    if (!vid) return
    if (vid.paused) {
      vid.play().catch(() => {})
      setIsPlaying(true)
    } else {
      vid.pause()
      setIsPlaying(false)
    }
  }

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-midnight-navy text-white min-h-[540px] lg:min-h-[78vh] flex items-center"
    >
      {/* Background Media Layer */}
      {posterUrl && (
        <img
          src={posterUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {videoUrl && !reducedMotion && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={posterUrl || undefined}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover hidden md:block"
        >
          <source src={videoUrl} />
        </video>
      )}

      {/* Dark Institutional Navy Gradient Overlay for WCAG AA+ readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-midnight-navy/95 via-deep-navy/85 to-deep-navy/55"
      />

      {/* Content Layer */}
      <div className="container relative z-10 py-16 lg:py-24">
        <div className="max-w-2xl space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold leading-tight tracking-tight text-white">
            {headline}
          </h1>
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-white/90">
            {supportingCopy}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <LinkButton link={primaryCta} variant="primary" />
            <LinkButton link={secondaryCta} variant="secondary-dark" />
          </div>
        </div>
      </div>

      {/* Accessible Pause/Play Control when video is active */}
      {videoUrl && !reducedMotion && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="hidden md:inline-flex items-center gap-1.5 absolute bottom-5 right-5 z-20 rounded-full bg-midnight-navy/80 border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:bg-midnight-navy transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      )}
    </section>
  )
}
