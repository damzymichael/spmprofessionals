import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'

import { indexSeedData } from './indices-data'

type Options = {
  /**
   * Attach the generated sample PDFs in src/seed/files to each index.
   * Off in production: the sample PDFs are illustrative and must not be
   * published as real index documents.
   */
  attachSampleFiles?: boolean
  /** Also attach sample PDFs to empty download slots of indices that already exist. */
  fillMissingFiles?: boolean
}

const DOWNLOADS = [
  { key: 'methodology', file: 'methodology', title: 'Methodology document' },
  { key: 'technicalData', file: 'technical-data', title: 'Technical data file' },
  { key: 'releaseBriefing', file: 'release-briefing', title: 'Release briefing' },
] as const

async function uploadSample(payload: Payload, filePath: string, title: string) {
  const filename = path.basename(filePath)
  const existing = await payload.find({
    collection: 'documents',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) return existing.docs[0].id
  const doc = await payload.create({ collection: 'documents', data: { title }, filePath })
  return doc.id
}

/**
 * Creates any index from src/seed/indices-data.ts that is not already in the
 * database (matched by slug). Existing records are never modified, so edits
 * made in the admin are safe across deploys. Safe to run on every boot.
 */
export async function seedIndices(payload: Payload, { attachSampleFiles = false, fillMissingFiles = false }: Options = {}) {
  const filesDir = path.resolve(process.cwd(), 'src/seed/files')
  const canAttach = attachSampleFiles && fs.existsSync(filesDir)
  let created = 0
  let filled = 0

  for (const [order, item] of indexSeedData.entries()) {
    const found = await payload.find({
      collection: 'indices',
      where: { slug: { equals: item.slug } },
      limit: 1,
      depth: 0,
    })
    const existing = found.docs[0]
    if (existing && !(canAttach && fillMissingFiles)) continue

    const downloads: Record<string, string> = {}
    if (canAttach) {
      for (const d of DOWNLOADS) {
        if (existing?.downloads?.[d.key]) continue
        const file = path.join(filesDir, `${item.slug}-${d.file}.pdf`)
        if (fs.existsSync(file)) {
          downloads[d.key] = await uploadSample(payload, file, `${item.code} — ${d.title} (sample)`)
        }
      }
    }

    if (existing) {
      if (Object.keys(downloads).length) {
        await payload.update({
          collection: 'indices',
          id: existing.id,
          data: { downloads: { ...existing.downloads, ...downloads } },
        })
        filled++
      }
      continue
    }

    await payload.create({
      collection: 'indices',
      data: {
        ...item,
        order,
        published: true,
        version: 'Draft v0.1',
        downloads,
      },
    })
    created++
  }

  if (created) payload.logger.info(`[seed] Created ${created} index record(s).`)
  if (filled) payload.logger.info(`[seed] Attached sample files to ${filled} existing index record(s).`)
  return created + filled
}
