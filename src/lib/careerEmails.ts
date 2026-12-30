import nodemailer from 'nodemailer'

import { site } from '@/content/site'
import { env } from './env'

type Attachment = { filename: string; content: Buffer }

export type ApplicationEmail = {
  position: string
  name: string
  email: string
  /** Label/value pairs shown to HR; empty values are skipped. */
  details: [label: string, value: string][]
  message: string
  attachments: Attachment[]
}

export const isMailConfigured = () => Boolean(env.GMAIL_USER && env.GMAIL_APP_PASSWORD)

const transport = () =>
  nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    // Google shows app passwords in groups of four; the spaces are not part of the password.
    auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

const from = () => ({ name: 'SPM Professionals Careers', address: env.GMAIL_USER })

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const layout = (body: string) => `<div style="background:#fff5ee;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#111317">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
    <div style="background:#000000;color:#ffffff;padding:20px 24px;font-size:18px;font-weight:bold;border-bottom:4px solid #ff5500">SPM Professionals</div>
    <div style="padding:24px;font-size:16px;line-height:1.6">${body}</div>
  </div>
</div>`

/** Sends HR the application with the CV attached. Goes to the same Gmail account that sends it. */
export function sendApplicationToHr(a: ApplicationEmail) {
  const rows = a.details.filter(([, value]) => value)
  return transport().sendMail({
    from: from(),
    to: env.GMAIL_USER,
    replyTo: { name: a.name, address: a.email },
    subject: `New application: ${a.position} – ${a.name}`,
    text: [
      `New application for ${a.position}`,
      '',
      ...rows.map(([label, value]) => `${label}: ${value}`),
      ...(a.message ? ['', 'About the applicant:', a.message] : []),
      '',
      'Reply to this email to contact the applicant.',
    ].join('\n'),
    html: layout(`<h1 style="font-size:20px;margin:0 0 16px">New application: ${esc(a.position)}</h1>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:8px 12px 8px 0;color:#5a6578;vertical-align:top;border-bottom:1px solid #e2e8f0">${esc(label)}</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0">${esc(value)}</td></tr>`,
      )
      .join('')}</table>
${a.message ? `<p style="white-space:pre-line">${esc(a.message)}</p>` : ''}
<p style="font-size:14px;color:#5a6578">Reply to this email to contact the applicant.</p>`),
    attachments: a.attachments,
  })
}

/** Confirms to the applicant that their application arrived. */
export function sendApplicantConfirmation({ name, email, position, general }: { name: string; email: string; position: string; general: boolean }) {
  const received = general
    ? 'Thank you for your interest in working with SPM Professionals. We have received your general application and will keep it on file.'
    : `Thank you for applying for the position of ${position} at SPM Professionals. We have received your application.`
  const next = general
    ? 'We will contact you if a suitable opportunity opens.'
    : 'Our recruitment team will review it and contact you if you are shortlisted.'
  const contact = 'If you have a question, simply reply to this email.'
  return transport().sendMail({
    from: from(),
    to: { name, address: email },
    subject: general ? 'We have received your application' : `We have received your application: ${position}`,
    text: `Dear ${name},\n\n${received}\n\n${next}\n\n${contact}\n\nKind regards,\nSPM Professionals Recruitment Team\n${site.contact.address}`,
    html: layout(`<p style="margin-top:0">Dear ${esc(name)},</p>
<p>${esc(received)}</p>
<p>${next}</p>
<p>${contact}</p>
<p style="margin-bottom:0">Kind regards,<br><strong>SPM Professionals Recruitment Team</strong><br><span style="font-size:14px;color:#5a6578">${esc(site.contact.address)}</span></p>`),
  })
}
