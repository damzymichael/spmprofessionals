import nodemailer from 'nodemailer'

export type SendEmailPayload = {
  to: string | string[]
  subject: string
  text: string
  html?: string
  replyTo?: string
}

export async function sendEmail(payload: SendEmailPayload): Promise<{ ok: boolean; mode: string }> {
  const recipients = Array.isArray(payload.to) ? payload.to.join(', ') : payload.to
  const from = process.env.SMTP_FROM || 'no-reply@spmprofessionals.org'

  // 1. Resend API if configured
  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: Array.isArray(payload.to) ? payload.to : [payload.to],
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
        reply_to: payload.replyTo,
      }),
    })
    if (!res.ok) {
      const errText = await res.text()
      throw new Error(`Resend email failed: ${errText}`)
    }
    return { ok: true, mode: 'resend' }
  }

  // 2. SMTP via Nodemailer if configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from,
      to: recipients,
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
      replyTo: payload.replyTo,
    })

    return { ok: true, mode: 'smtp' }
  }

  // 3. Local dev console/log transport
  console.info('[DEV EMAIL TRANSPORT]', {
    from,
    to: recipients,
    subject: payload.subject,
    text: payload.text,
  })
  return { ok: true, mode: 'dev-log' }
}
