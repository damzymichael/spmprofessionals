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
import { Projects } from './collections/Projects'
import { Insights } from './collections/Insights'
import { Testimonials } from './collections/Testimonials'
import { Partners } from './collections/Partners'
import { Leadership } from './collections/Leadership'
import { CaseStudies } from './collections/CaseStudies'
import { JobApplications } from './collections/careers/JobApplications'
import { JobCategories } from './collections/careers/JobCategories'
import { Vacancies } from './collections/careers/Vacancies'
import { PublicationTopics } from './collections/research/PublicationTopics'
import { PublicationTypes } from './collections/research/PublicationTypes'
import { Publications } from './collections/research/Publications'
import { seedAll } from './seed/seedAll'

import { payloadCloudinaryPlugin } from '@jhb.software/payload-cloudinary-plugin'
import { env } from './lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' │ SPM Professionals Admin Dashboard',
      description: 'Admin dashboard for managing the SPM Professionals website.',
      icons: [{ url: '/spm_logo.png' }],
      defaultOGImageType: 'off',
      openGraph: {
        title: 'SPM Professionals Admin Dashboard',
        description: 'Admin dashboard for managing the SPM Professionals website.',
        siteName: 'SPM Professionals',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Documents, Indices, Projects, Insights, Testimonials, Partners, Leadership, CaseStudies, Publications, PublicationTypes, PublicationTopics, Vacancies, JobCategories, JobApplications],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({ url: env.DATABASE_URL }),
  sharp,
  // Development convenience: seed missing records when the dev server starts.
  // Production is seeded during `npm run build` instead (see src/seed/run.ts),
  // so Vercel cold starts never run the seed. Set SEED_ON_INIT=false to disable.
  onInit: async (payload) => {
    // Dev convenience only. `next build` / Vercel set NODE_ENV=production and boot Payload in
    // parallel workers — seeding there races and duplicates records. Production seeds via `npm run seed`.
    if (
      process.env.NODE_ENV === 'production' ||
      env.APP_ENV === 'production' ||
      process.env.SEED_ON_INIT === 'false'
    )
      return
    try {
      await seedAll(payload, { attachSampleFiles: true })
    } catch (err) {
      payload.logger.error({ err }, '[seed] Seed failed')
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
