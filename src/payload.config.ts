import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Documents } from './collections/Documents'
import { Indices } from './collections/Indices'
import { seedIndices } from './seed/seedIndices'

import { payloadCloudinaryPlugin } from '@jhb.software/payload-cloudinary-plugin'
import { env } from './lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Documents, Indices],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({ url: env.DATABASE_URL }),
  sharp,
  // Seed any missing indices on every boot (dev and production). Existing
  // records are never touched. Set SEED_ON_INIT=false to disable.
  onInit: async (payload) => {
    if (process.env.SEED_ON_INIT === 'false') return
    try {
      await seedIndices(payload, { attachSampleFiles: env.APP_ENV !== 'production' })
    } catch (err) {
      payload.logger.error({ err }, '[seed] Index seed failed')
    }
  },
  plugins: [
    payloadCloudinaryPlugin({
      enabled: env.APP_ENV === 'production',
      uploadCollections: ['media', 'documents'],
      credentials: { apiKey: env.CLOUDINARY_API_KEY!, apiSecret: env.CLOUDINARY_API_SECRET! },
      cloudinary: {
        cloudName: env.CLOUDINARY_CLOUD_NAME!,
        folder: 'spm_professionals',
      },
    }),
  ],
})
