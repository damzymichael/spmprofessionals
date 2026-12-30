'use client'

import { useState, type FormEvent, type ReactNode } from 'react'

import { MAX_UPLOAD_BYTES, UPLOAD_TOO_LARGE } from '@/content/careerUploads'
import { enquiryTypes } from '@/content/site'
import { Icon, cn } from './ui'

/**
 * The contact and newsletter forms post to an external form service (e.g. Formspree,
 * Basin, Getform) configured through environment variables. Until SPM confirms the
 * destination mailbox/service, the forms show a notice instead of a false success.
 * Career applications go to our own route, src/app/api/careers/apply.
 */
const ENDPOINTS = {
  contact: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT,
  newsletter: process.env.NEXT_PUBLIC_NEWSLETTER_FORM_ENDPOINT,
  careers: '/api/careers/apply',
}

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured'

function useFormSubmit(endpoint: string | undefined) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  /** Reason given by our own routes when a submission is refused. */
  const [failure, setFailure] = useState<string>()

  async function submit(e: FormEvent<HTMLFormElement>, validate: (data: FormData) => Record<string, string>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)
      first?.focus()
      return
    }
    if (data.get('_gotcha')) return // honeypot
    if (!endpoint) {
      setStatus('unconfigured')
      return
    }
    setStatus('sending')
    setFailure(undefined)
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        if (typeof body?.error === 'string') setFailure(body.error)
        setStatus('error')
        return
      }
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return { status, errors, failure, submit }
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function required(data: FormData, fields: string[]) {
  const errs: Record<string, string> = {}
  for (const f of fields) {
    const v = data.get(f)
    if (v === null || String(v).trim() === '') errs[f] = 'This field is required.'
  }
  const email = String(data.get('email') ?? '')
  if (email && !emailRe.test(email)) errs.email = 'Enter a valid email address.'
  return errs
}

const inputCls =
  'w-full min-h-[44px] px-gutter-md py-gutter-sm rounded-sm bg-soft-tint border text-body-md text-text-primary placeholder:text-text-secondary focus:border-deep-navy focus:outline-none'

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <label htmlFor={id} className="font-label text-label-md text-deep-navy">
        {label}
        {optional && <span className="font-body font-normal text-text-secondary"> (optional)</span>}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} className="font-caption text-caption text-status-error flex items-center gap-1">
          <Icon name="error" className="text-[16px]" />
          {error}
        </span>
      )}
    </div>
  )
}

function StatusMessage({ status, success, failure }: { status: Status; success: string; failure?: string }) {
  if (status === 'success')
    return (
      <div role="status" className="bg-status-success-bg border border-status-success/30 rounded-sm p-gutter-md flex gap-gutter-sm text-status-success">
        <Icon name="check_circle" className="text-[22px]" />
        <p className="font-body text-body-md">{success}</p>
      </div>
    )
  if (status === 'error')
    return (
      <div role="alert" className="bg-status-error-bg border border-status-error/30 rounded-sm p-gutter-md flex gap-gutter-sm text-status-error">
        <Icon name="error" className="text-[22px]" />
        <p className="font-body text-body-md">{failure ?? 'Your message could not be sent. Please try again later.'}</p>
      </div>
    )
  if (status === 'unconfigured')
    return (
      <div role="alert" className="bg-status-warning-bg border border-status-warning/30 rounded-sm p-gutter-md flex gap-gutter-sm text-status-warning">
        <Icon name="info" className="text-[22px]" />
        <p className="font-body text-body-md">
          [Online form submission is not yet connected. Please use the contact details on this page.]
        </p>
      </div>
    )
  return null
}

const Honeypot = () => (
  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
)

export function ContactForm({ compact = false, defaultType }: { compact?: boolean; defaultType?: string }) {
  const { status, errors, submit } = useFormSubmit(ENDPOINTS.contact)
  const fields = compact ? ['name', 'email', 'message', 'consent'] : ['name', 'email', 'organisation', 'enquiry_type', 'subject', 'message', 'consent']
  const err = (f: string) => errors[f]
  const aria = (f: string) => (errors[f] ? { 'aria-invalid': true, 'aria-describedby': `c-${f}-error` } : {})

  return (
    <form noValidate onSubmit={(e) => submit(e, (d) => required(d, fields))} className="flex flex-col gap-gutter-md">
      <Honeypot />
      <div className={cn('grid gap-gutter-md', !compact && 'sm:grid-cols-2')}>
        <Field id="c-name" label="Name" error={err('name')}>
          <input id="c-name" name="name" type="text" autoComplete="name" className={inputCls} {...aria('name')} />
        </Field>
        <Field id="c-email" label="Email" error={err('email')}>
          <input id="c-email" name="email" type="email" autoComplete="email" className={inputCls} {...aria('email')} />
        </Field>
        <Field id="c-organisation" label="Organisation" error={err('organisation')} optional={compact}>
          <input id="c-organisation" name="organisation" type="text" autoComplete="organization" className={inputCls} {...aria('organisation')} />
        </Field>
        {!compact && (
          <Field id="c-telephone" label="Telephone" optional>
            <input id="c-telephone" name="telephone" type="tel" autoComplete="tel" className={inputCls} />
          </Field>
        )}
        <Field id="c-enquiry_type" label="Enquiry type" error={err('enquiry_type')} optional={compact}>
          <select id="c-enquiry_type" name="enquiry_type" defaultValue={defaultType ?? ''} className={inputCls} {...aria('enquiry_type')}>
            <option value="">Select an enquiry type</option>
            {enquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        {!compact && (
          <Field id="c-subject" label="Subject" error={err('subject')}>
            <input id="c-subject" name="subject" type="text" className={inputCls} {...aria('subject')} />
          </Field>
        )}
      </div>
      <Field id="c-message" label="Message" error={err('message')}>
        <textarea id="c-message" name="message" rows={5} className={cn(inputCls, 'min-h-30')} {...aria('message')} />
      </Field>
      <div className="flex flex-col gap-gutter-xs">
        <label className="flex items-start gap-gutter-sm font-body text-body-sm text-text-secondary">
          <input name="consent" type="checkbox" value="yes" className="mt-1 w-4 h-4 accent-spm-tangerine" {...aria('consent')} />
          <span>I consent to SPM Professionals contacting me about this enquiry.</span>
        </label>
        {err('consent') && (
          <span id="c-consent-error" className="font-caption text-caption text-status-error">
            Please confirm consent so we can respond.
          </span>
        )}
      </div>
      <StatusMessage
        status={status}
        success="Thank you for contacting SPM Professionals. Your message has been received. A member of the relevant team will review your enquiry and respond using the contact details you provided."
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start inline-flex items-center gap-gutter-sm min-h-12 px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        <Icon name="send" className="text-[18px]" />
      </button>
    </form>
  )
}

export function CareerApplicationForm({ vacancy, locations = [] }: { vacancy?: string; locations?: string[] }) {
  const { status, errors, failure, submit } = useFormSubmit(ENDPOINTS.careers)
  const chooseLocation = locations.length > 1
  const fields = ['name', 'email', 'telephone', ...(chooseLocation ? ['preferred_location'] : []), 'cv', 'consent']
  const err = (f: string) => errors[f]
  const aria = (f: string) => (errors[f] ? { 'aria-invalid': true, 'aria-describedby': `k-${f}-error` } : {})

  const validate = (d: FormData) => {
    const errs = required(d, fields)
    const cv = d.get('cv')
    if (cv instanceof File && cv.size === 0) errs.cv = 'Please attach your CV.'
    const total = [cv, d.get('documents')].reduce((sum, f) => sum + (f instanceof File ? f.size : 0), 0)
    if (total > MAX_UPLOAD_BYTES) errs.cv = UPLOAD_TOO_LARGE
    return errs
  }

  return (
    <form noValidate onSubmit={(e) => submit(e, validate)} className="flex flex-col gap-gutter-md" encType="multipart/form-data">
      <Honeypot />
      <input type="hidden" name="vacancy" value={vacancy ?? ''} />
      <div className="grid gap-gutter-md sm:grid-cols-2">
        <Field id="k-name" label="Full name" error={err('name')}>
          <input id="k-name" name="name" type="text" autoComplete="name" className={inputCls} {...aria('name')} />
        </Field>
        <Field id="k-email" label="Email" error={err('email')}>
          <input id="k-email" name="email" type="email" autoComplete="email" className={inputCls} {...aria('email')} />
        </Field>
        <Field id="k-telephone" label="Telephone" error={err('telephone')}>
          <input id="k-telephone" name="telephone" type="tel" autoComplete="tel" className={inputCls} {...aria('telephone')} />
        </Field>
        <Field id="k-linkedin" label="LinkedIn or portfolio URL" optional>
          <input id="k-linkedin" name="linkedin" type="url" className={inputCls} />
        </Field>
        {chooseLocation && (
          <Field id="k-preferred_location" label="Preferred location" error={err('preferred_location')}>
            <select id="k-preferred_location" name="preferred_location" defaultValue="" className={inputCls} {...aria('preferred_location')}>
              <option value="" disabled>
                Choose a location
              </option>
              {locations.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </Field>
        )}
        {!vacancy && (
          <Field id="k-area" label="Area of interest" optional>
            <input id="k-area" name="area_of_interest" type="text" placeholder="e.g. Health economics" className={inputCls} />
          </Field>
        )}
        <Field id="k-cv" label="CV (PDF or Word, max 4 MB)" error={err('cv')}>
          <input id="k-cv" name="cv" type="file" accept=".pdf,.doc,.docx" className={cn(inputCls, 'py-2.5 file:mr-3 file:border-0 file:bg-porcelain-slate file:px-3 file:py-1 file:rounded-sm file:font-label')} {...aria('cv')} />
        </Field>
        <Field id="k-docs" label="Cover letter or other documents" optional>
          <input id="k-docs" name="documents" type="file" accept=".pdf,.doc,.docx" className={cn(inputCls, 'py-2.5 file:mr-3 file:border-0 file:bg-porcelain-slate file:px-3 file:py-1 file:rounded-sm file:font-label')} />
        </Field>
      </div>
      <Field id="k-message" label="Tell us about yourself" optional>
        <textarea id="k-message" name="message" rows={4} className={cn(inputCls, 'min-h-30')} />
      </Field>
      <div className="flex flex-col gap-gutter-xs">
        <label className="flex items-start gap-gutter-sm font-body text-body-sm text-text-secondary">
          <input name="consent" type="checkbox" value="yes" className="mt-1 w-4 h-4 accent-spm-tangerine" {...aria('consent')} />
          <span>I consent to SPM Professionals storing my details and documents for recruitment purposes.</span>
        </label>
        {err('consent') && (
          <span id="k-consent-error" className="font-caption text-caption text-status-error">
            Please confirm consent so we can process your application.
          </span>
        )}
      </div>
      <StatusMessage
        status={status}
        failure={failure}
        success="Thank you for applying to SPM Professionals. Your application has been received, and we have emailed you a confirmation. Our recruitment team will be in touch if you are shortlisted."
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start inline-flex items-center gap-gutter-sm min-h-12 px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember disabled:opacity-60"
      >
        {status === 'sending' ? 'Submitting…' : 'Submit application'}
        <Icon name="send" className="text-[18px]" />
      </button>
    </form>
  )
}

export function NewsletterForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const { status, errors, submit } = useFormSubmit(ENDPOINTS.newsletter)
  const dark = variant === 'dark'

  if (dark) {
    return (
      <form noValidate onSubmit={(e) => submit(e, (d) => required(d, ['email']))} className="flex flex-col gap-gutter-sm">
        <Honeypot />
        <label htmlFor="footer-newsletter-email" className="font-label text-label-sm text-on-midnight-navy">
          SPM Newsletter
        </label>
        <p className="font-body text-body-sm text-on-midnight-navy/75">
          Get research and insights that support better decisions.
        </p>
        <div className="flex flex-col gap-gutter-sm">
          <input
            id="footer-newsletter-email"
            name="email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            className="flex-1 min-h-11 px-gutter-md rounded-sm bg-mid-navy border border-on-midnight-navy/25 text-on-midnight-navy placeholder:text-on-midnight-navy/60 focus:border-spm-tangerine focus:outline-none"
          />
          <input type="hidden" name="consent" value="yes" />
          <button
            type="submit"
            className="min-h-11 px-gutter-lg rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember"
          >
            Subscribe
          </button>
        </div>
        {errors.email && <span className="font-caption text-caption text-tangerine-ember">{errors.email}</span>}
        {status === 'success' && (
          <span role="status" className="font-caption text-caption text-on-midnight-navy">
            Thank you for subscribing. Please check your inbox for any confirmation message required to complete your subscription.
          </span>
        )}
        {status === 'unconfigured' && (
          <span role="alert" className="font-mono text-caption text-on-midnight-navy/80">
            [Newsletter platform to be connected]
          </span>
        )}
        {status === 'error' && (
          <span role="alert" className="font-caption text-caption text-tangerine-ember">
            Subscription failed. Please try again later.
          </span>
        )}
      </form>
    )
  }

  return (
    <form noValidate onSubmit={(e) => submit(e, (d) => required(d, ['email', 'consent']))} className="flex flex-col gap-gutter-md">
      <Honeypot />
      <div className="grid gap-gutter-md sm:grid-cols-2">
        <Field id="nl-email" label="Email address" error={errors.email}>
          <input id="nl-email" name="email" type="email" autoComplete="email" className={inputCls} />
        </Field>
        <Field id="nl-first-name" label="First name" optional>
          <input id="nl-first-name" name="first_name" type="text" autoComplete="given-name" className={inputCls} />
        </Field>
      </div>
      <Field id="nl-interests" label="Areas of interest" optional>
        <select id="nl-interests" name="interests" className={inputCls}>
          <option value="">All updates</option>
          <option>Economic intelligence</option>
          <option>Policy perspectives</option>
          <option>Research publications</option>
          <option>Journal announcements</option>
          <option>Upcoming events</option>
        </select>
      </Field>
      <label className="flex items-start gap-gutter-sm font-body text-body-sm text-text-secondary">
        <input name="consent" type="checkbox" value="yes" className="mt-1 w-4 h-4 accent-spm-tangerine" />
        <span>I agree to receive selected updates from SPM Professionals. I can unsubscribe at any time.</span>
      </label>
      {errors.consent && <span className="font-caption text-caption text-status-error">Please confirm consent to subscribe.</span>}
      <StatusMessage
        status={status}
        success="Thank you for subscribing. Please check your inbox for any confirmation message required to complete your subscription."
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start min-h-12 px-gutter-xl rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember disabled:opacity-60"
      >
        {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
      </button>
    </form>
  )
}
