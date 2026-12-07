import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  if (!id) {
    return NextResponse.json({ error: 'Missing file ID' }, { status: 400 })
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const media = (await payload.findByID({
      collection: 'media',
      id,
    })) as { id: string; url?: string | null; filename?: string | null } | null

    if (!media || !media.url) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }

    // Record download event in server logs (extendable to analytics store)
    payload.logger.info({
      event: 'download',
      mediaId: media.id,
      filename: media.filename,
      referer: req.headers.get('referer') || '',
    })

    const targetUrl = media.url.startsWith('http')
      ? media.url
      : new URL(media.url, req.url).toString()

    return NextResponse.redirect(targetUrl, 302)
  } catch {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }
}
