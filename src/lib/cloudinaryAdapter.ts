import type { Adapter, GeneratedAdapter } from '@payloadcms/plugin-cloud-storage/types'
import { v2 as cloudinary } from 'cloudinary'
import path from 'path'

export interface CloudinaryConfig {
  cloudName: string
  apiKey: string
  apiSecret: string
  folder?: string
}

function getResourceType(mimeType?: string, filename?: string): 'image' | 'video' | 'raw' {
  if (mimeType?.startsWith('video/')) return 'video'
  if (mimeType?.startsWith('image/') && !mimeType.includes('svg')) return 'image'
  const ext = path.extname(filename || '').toLowerCase()
  if (['.mp4', '.webm', '.mov', '.ogg'].includes(ext)) return 'video'
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'].includes(ext)) return 'image'
  // PDFs, CSVs, DOCX, XLSX, ZIPs, SVGs -> raw so Cloudinary delivers them without image transformation errors
  return 'raw'
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  )
}

export function cloudinaryAdapter(config: CloudinaryConfig): Adapter {
  cloudinary.config({
    cloud_name: config.cloudName,
    api_key: config.apiKey,
    api_secret: config.apiSecret,
    secure: true,
  })

  const folder = config.folder || 'spm-professionals'

  return ({ prefix = '' }): GeneratedAdapter => {
    const buildPublicId = (filename: string) => {
      const cleanName = path.basename(filename, path.extname(filename))
      const parts = [folder, prefix, cleanName].filter(Boolean)
      return parts.join('/')
    }

    return {
      name: 'cloudinary',
      handleUpload: async ({ file }) => {
        const resourceType = getResourceType(file.mimeType, file.filename)
        const publicId = buildPublicId(file.filename)

        await new Promise<void>((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              public_id: publicId,
              resource_type: resourceType,
              overwrite: true,
              use_filename: true,
              unique_filename: false,
            },
            (error) => {
              if (error) return reject(error)
              resolve()
            },
          )
          uploadStream.end(file.buffer)
        })
      },

      handleDelete: async ({ doc, filename }) => {
        const mimeType = (doc as { mimeType?: string } | undefined)?.mimeType
        const resourceType = getResourceType(mimeType, filename)
        const publicId = buildPublicId(filename)

        try {
          await cloudinary.uploader.destroy(publicId, {
            resource_type: resourceType,
            invalidate: true,
          })
        } catch (err) {
          // Log but don't block document deletion if asset was already removed
          console.error('Cloudinary delete warning:', err)
        }
      },

      generateURL: ({ filename }) => {
        const resourceType = getResourceType(undefined, filename)
        const ext = path.extname(filename).replace('.', '')
        const publicId = buildPublicId(filename)

        if (resourceType === 'raw') {
          return cloudinary.url(`${publicId}${ext ? `.${ext}` : ''}`, {
            resource_type: 'raw',
            secure: true,
          })
        }

        if (resourceType === 'video') {
          return cloudinary.url(publicId, {
            resource_type: 'video',
            secure: true,
            fetch_format: 'auto',
            quality: 'auto',
          })
        }

        return cloudinary.url(publicId, {
          resource_type: 'image',
          secure: true,
          fetch_format: 'auto',
          quality: 'auto',
        })
      },

      staticHandler: async (req, { params }) => {
        const filename = params.filename
        const resourceType = getResourceType(undefined, filename)
        const ext = path.extname(filename).replace('.', '')
        const publicId = buildPublicId(filename)

        const targetUrl =
          resourceType === 'raw'
            ? cloudinary.url(`${publicId}${ext ? `.${ext}` : ''}`, {
                resource_type: 'raw',
                secure: true,
              })
            : cloudinary.url(publicId, {
                resource_type: resourceType,
                secure: true,
              })

        return Response.redirect(targetUrl, 302)
      },
    }
  }
}
