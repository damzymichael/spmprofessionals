'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const ENQUIRY_TYPES = [
  { value: 'consulting', label: 'Consulting and advisory' },
  { value: 'research', label: 'Research collaboration' },
  { value: 'training', label: 'Training and capacity building' },
  { value: 'me', label: 'Monitoring and evaluation' },
  { value: 'journal', label: 'Journal and manuscript enquiries' },
  { value: 'media', label: 'Media enquiries' },
  { value: 'partnership', label: 'Partnership enquiries' },
  { value: 'other', label: 'Other' },
]

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    phone: '',
    enquiryType: 'consulting',
    subject: '',
    message: '',
    consent: false,
    website: '', // honeypot
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Please review your form entries and try again.')
        return
      }
      setStatus('success')
      setFeedback(
        data.message ||
          'Thank you for contacting SPM Professionals. Your message has been received. A member of the relevant team will review your enquiry and respond using the contact details you provided.',
      )
      setForm({
        name: '',
        email: '',
        organisation: '',
        phone: '',
        enquiryType: 'consulting',
        subject: '',
        message: '',
        consent: false,
        website: '',
      })
    } catch {
      setStatus('error')
      setFeedback('Network error. Please try again later.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-bold text-deep-navy mb-1">
            Full Name <span className="text-spm-tangerine">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-bold text-deep-navy mb-1">
            Email Address <span className="text-spm-tangerine">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-org" className="block text-sm font-bold text-deep-navy mb-1">
            Organisation <span className="text-spm-tangerine">*</span>
          </label>
          <input
            id="contact-org"
            type="text"
            required
            value={form.organisation}
            onChange={(e) => setForm({ ...form, organisation: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-bold text-deep-navy mb-1">
            Telephone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-type" className="block text-sm font-bold text-deep-navy mb-1">
            Enquiry Type <span className="text-spm-tangerine">*</span>
          </label>
          <select
            id="contact-type"
            required
            value={form.enquiryType}
            onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-bold text-deep-navy mb-1">
            Subject <span className="text-spm-tangerine">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-bold text-deep-navy mb-1">
          Message <span className="text-spm-tangerine">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded border border-border-subtle bg-white px-3.5 py-2.5 text-sm"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-text-secondary cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-0.5 rounded border-border-subtle text-spm-tangerine"
        />
        <span>
          I consent to SPM Professionals storing and using my contact details to respond to this
          enquiry, in accordance with our{' '}
          <Link href="/privacy" className="text-spm-tangerine underline">
            Privacy Notice
          </Link>
          .
        </span>
      </label>

      {status === 'success' && (
        <div
          role="status"
          className="rounded-lg bg-status-success-bg border border-status-success/20 p-4 text-sm text-status-success font-medium"
        >
          {feedback}
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-lg bg-status-error-bg border border-status-error/20 p-4 text-sm text-status-error font-medium"
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors disabled:opacity-60 cursor-pointer"
      >
        {status === 'submitting' ? 'Sending Enquiry…' : 'Submit Enquiry'}
      </button>
    </form>
  )
}
