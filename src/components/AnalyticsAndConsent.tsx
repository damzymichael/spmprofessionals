'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'

export function AnalyticsAndConsent() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  const hasAnalytics = Boolean(gaId || plausibleDomain)

  const [consent, setConsent] = useState<'granted' | 'denied' | 'pending' | null>(null)

  useEffect(() => {
    if (!hasAnalytics) return
    const saved = window.localStorage.getItem('spm_analytics_consent')
    if (saved === 'granted' || saved === 'denied') {
      setConsent(saved)
    } else {
      setConsent('pending')
    }
  }, [hasAnalytics])

  if (!hasAnalytics) return null

  const accept = () => {
    window.localStorage.setItem('spm_analytics_consent', 'granted')
    setConsent('granted')
  }

  const decline = () => {
    window.localStorage.setItem('spm_analytics_consent', 'denied')
    setConsent('denied')
  }

  return (
    <>
      {consent === 'granted' && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      )}

      {consent === 'granted' && plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {consent === 'pending' && (
        <div
          role="dialog"
          aria-label="Analytics consent"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-lg bg-midnight-navy text-white border border-white/15 p-4 shadow-xl space-y-3"
        >
          <p className="text-xs leading-relaxed text-white/85">
            We use privacy-conscious analytics to understand how visitors use our research and
            services. See our{' '}
            <Link href="/cookies" className="underline text-tangerine-ember">
              Cookie Notice
            </Link>
            .
          </p>
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={decline}
              className="rounded border border-white/25 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={accept}
              className="rounded bg-spm-tangerine px-3 py-1.5 text-xs font-bold text-white hover:bg-tangerine-ember cursor-pointer"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  )
}
