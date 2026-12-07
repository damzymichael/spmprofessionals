import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getNewsletterProvider } from '@/lib/newsletter/provider'

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')
  if (!token) {
    return new NextResponse('Missing unsubscribe token.', { status: 400 })
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'newsletter-subscribers' as never,
      where: { unsubscribeToken: { equals: token } } as never,
      limit: 1,
      overrideAccess: true,
    })

    const sub = res.docs?.[0] as { id: string; email: string } | undefined
    if (!sub) {
      return new NextResponse('Invalid unsubscribe link.', { status: 404 })
    }

    await payload.update({
      collection: 'newsletter-subscribers' as never,
      id: sub.id,
      overrideAccess: true,
      data: {
        status: 'unsubscribed',
      } as never,
    })

    await getNewsletterProvider().unsubscribe(sub.email)

    return NextResponse.redirect(new URL('/insight/newsletter?unsubscribed=1', req.url))
  } catch {
    return new NextResponse('Could not process unsubscribe request.', { status: 500 })
  }
}
