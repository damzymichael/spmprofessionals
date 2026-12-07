import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { isCloudinaryConfigured } from '@/lib/cloudinaryAdapter'
import { hasRole } from '@/access/roles'

export async function POST(req: NextRequest) {
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: 'Cloudinary is not configured in environment variables.' },
      { status: 400 },
    )
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const { user } = await payload.auth({ headers: req.headers })
    if (
      !user ||
      !hasRole(user as never, ['administrator', 'publisher', 'editor', 'contributor'])
    ) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const folder = process.env.CLOUDINARY_FOLDER || 'spm-professionals'
    const timestamp = Math.round(Date.now() / 1000)

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    })

    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      process.env.CLOUDINARY_API_SECRET || '',
    )

    return NextResponse.json({
      signature,
      timestamp,
      folder,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
    })
  } catch (err) {
    console.error('Cloudinary sign error:', err)
    return NextResponse.json({ error: 'Failed to sign upload.' }, { status: 500 })
  }
}
