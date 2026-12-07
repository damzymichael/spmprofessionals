'use client'

import React, { useState } from 'react'

export function NewsletterSignupForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !consent) {
      setStatus('error')
      setMessage('Please enter a valid email address and confirm your consent.')
      return
    }

    setStatus('submitting')
    setMessage('')

    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), consent, website }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || 'Could not complete your subscription. Please try again.')
        return
      }
      setStatus('success')
      setMessage(
        data.message ||
          'Please check your inbox and click the confirmation link to complete your subscription.',
      )
      setEmail('')
      setConsent(false)
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again later.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="nl-website">Website</label>
        <input
          id="nl-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`flex-1 rounded px-3.5 py-2.5 text-sm border ${
            dark
              ? 'bg-mid-navy border-white/20 text-white placeholder:text-white/50'
              : 'bg-white border-border-subtle text-text-primary placeholder:text-text-secondary'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="rounded bg-spm-tangerine px-5 py-2.5 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors disabled:opacity-60 cursor-pointer"
        >
          {status === 'submitting' ? 'Submitting…' : 'Subscribe'}
        </button>
      </div>

      <label
        className={`flex items-start gap-2 text-xs cursor-pointer ${
          dark ? 'text-white/75' : 'text-text-secondary'
        }`}
      >
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 rounded border-border-subtle text-spm-tangerine focus:ring-spm-tangerine"
          required
        />
        <span>
          I consent to receive email updates from SPM Professionals and understand I can unsubscribe
          at any time.
        </span>
      </label>

      {status === 'success' && (
        <p role="status" className="text-xs font-medium text-emerald-400">
          {message}
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className={`text-xs font-medium ${dark ? 'text-amber-300' : 'text-status-error'}`}>
          {message}
        </p>
      )}
    </form>
  )
}
