import crypto from 'crypto'
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { z } from 'zod'
import configPromise from '@payload-config'
import { sendEmail } from '@/lib/email/mailer'
import { checkRateLimit } from '@/lib/rateLimit'
import { getServerSideURL } from '@/utilities/getURL'

const subscribeSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  consent: z.literal(true, {
    message: 'Consent is required to subscribe.',
  }),
  website: z.string().optional(), // honeypot
})

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!checkRateLimit(`newsletter:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429 },
    )
  }

  try {
    const body = await req.json()
    const parsed = subscribeSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input.' },
        { status: 400 },
      )
    }

    // Honeypot triggered — silently pretend success
    if (parsed.data.website) {
      return NextResponse.json({
        message:
          'Please check your inbox and click the confirmation link to complete your subscription.',
      })
    }

    const email = parsed.data.email.toLowerCase().trim()
    const confirmToken = crypto.randomBytes(24).toString('hex')
    const unsubscribeToken = crypto.randomBytes(24).toString('hex')
    const consentText =
      'I consent to receive email updates from SPM Professionals and understand I can unsubscribe at any time.'

    const payload = await getPayload({ config: configPromise })
    const existing = await payload.find({
      collection: 'newsletter-subscribers' as never,
      where: { email: { equals: email } } as never,
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs?.[0]) {
      const doc = existing.docs[0] as { id: string; status?: string }
      if (doc.status === 'confirmed') {
        return NextResponse.json({
          message: 'This email address is already subscribed to the SPM Professionals newsletter.',
        })
      }
      await payload.update({
        collection: 'newsletter-subscribers' as never,
        id: doc.id,
        overrideAccess: true,
        data: {
          status: 'pending',
          consentText,
          consentedAt: new Date().toISOString(),
          confirmToken,
          unsubscribeToken,
        } as never,
      })
    } else {
      await payload.create({
        collection: 'newsletter-subscribers' as never,
        overrideAccess: true,
        data: {
          email,
          status: 'pending',
          consentText,
          consentedAt: new Date().toISOString(),
          confirmToken,
          unsubscribeToken,
        } as never,
      })
    }

    const baseUrl = getServerSideURL()
    const confirmUrl = `${baseUrl}/api/newsletter/confirm?token=${confirmToken}`
    const unsubscribeUrl = `${baseUrl}/api/newsletter/unsubscribe?token=${unsubscribeToken}`

    await sendEmail({
      to: email,
      subject: 'Confirm your subscription to SPM Professionals',
      text: `Thank you for subscribing to SPM Professionals updates.\n\nPlease confirm your subscription by visiting:\n${confirmUrl}\n\nIf you did not request this, you can ignore this message or unsubscribe here:\n${unsubscribeUrl}`,
    })

    return NextResponse.json({
      message:
        'Thank you. Please check your inbox and click the confirmation link to complete your subscription.',
    })
  } catch (err) {
    console.error('Newsletter subscribe error:', err)
    return NextResponse.json(
      { error: 'Unable to process your subscription right now.' },
      { status: 500 },
    )
  }
}
