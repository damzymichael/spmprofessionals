/**
 * Seeds missing records (indices, projects, insight articles) from the data files in src/seed.
 *
 *   npm run seed        data only — runs automatically as part of `npm run build`,
 *                       so every Vercel deployment seeds its database
 *   npm run seed:files  also attaches the sample PDFs (src/seed/files) to empty
 *                       index download slots — development only
 *
 * Existing records are never modified. Exits non-zero on failure so a deploy
 * that cannot reach the database fails loudly instead of shipping empty pages.
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { seedAll } from './seedAll'

const withFiles = process.env.SEED_WITH_FILES === 'true'

try {
  const payload = await getPayload({ config })
  const { indices, projects, insights, testimonials, partners, leadership, caseStudies, publications, careers } = await seedAll(payload, {
    attachSampleFiles: withFiles,
    fillMissingFiles: withFiles,
  })
  payload.logger.info(
    indices || projects || insights || testimonials || partners || leadership || caseStudies || publications || careers
      ? `[seed] Done: ${indices} index, ${projects} project, ${insights} insight, ${testimonials} testimonial, ${partners} partner, ${leadership} team member, ${caseStudies} case study, ${publications} research and ${careers} careers change(s).`
      : '[seed] Database already up to date; nothing to do.',
  )
  process.exit(0)
} catch (err) {
  console.error('[seed] Failed:', err)
  process.exit(1)
}
