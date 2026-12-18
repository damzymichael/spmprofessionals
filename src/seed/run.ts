/**
 * Manual seed: `npm run seed`.
 * `npm run seed:files` also attaches the sample PDFs (src/seed/files) to any
 * empty download slot, including on indices that already exist. Do not use in production.
 * The same seed also runs automatically on server start; see onInit in payload.config.ts.
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { seedIndices } from './seedIndices'

const payload = await getPayload({ config })
const withFiles = process.env.SEED_WITH_FILES === 'true' || process.argv.includes('--with-files')
const changed = await seedIndices(payload, { attachSampleFiles: withFiles, fillMissingFiles: withFiles })
payload.logger.info(changed ? `Seed changed ${changed} index record(s).` : 'Indices already seeded; nothing to do.')
process.exit(0)
