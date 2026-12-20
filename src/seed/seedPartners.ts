import fs from 'node:fs'
import path from 'node:path'

import type { Payload } from 'payload'

import { partnerSeedData } from './partners-data'

const LOGO_DIR = path.resolve(process.cwd(), 'public/images/partner_logos')

/** Returns the id of a Media doc for the logo, uploading it once if needed. */
async function logoId(payload: Payload, file: string, alt: string) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: file } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length) return existing.docs[0].id
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath: path.join(LOGO_DIR, file) })
  return doc.id
}

/**
 * Creates any partner from src/seed/partners-data.ts that is not already in the
 * database (matched by name). Existing records are never modified. Created one at a
 * time in list order, which is the order of the home page logo strip.
 */
export async function seedPartners(payload: Payload) {
  let created = 0
  for (const { logo, showOnAbout = false, ...item } of partnerSeedData) {
    const found = await payload.find({
      collection: 'partners',
      where: { name: { equals: item.name } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    if (!fs.existsSync(path.join(LOGO_DIR, logo))) {
      payload.logger.warn(`[seed] Skipped partner "${item.name}": logo ${logo} not found.`)
      continue
    }
    await payload.create({
      collection: 'partners',
      data: {
        ...item,
        logo: await logoId(payload, logo, `${item.name} logo`),
        showOnHome: true,
        showOnAbout,
        published: true,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} partner(s).`)
  return created
}
