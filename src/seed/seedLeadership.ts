import fs from 'node:fs'
import path from 'node:path'

import type { Payload } from 'payload'

import { leadershipSeedData } from './leadership-data'

const PHOTO_DIR = path.resolve(process.cwd(), 'public/images/leadership')

/** Returns the id of a Media doc for the photo, uploading it once if needed. */
async function photoId(payload: Payload, file: string, alt: string) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: file } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length) return existing.docs[0].id
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath: path.join(PHOTO_DIR, file) })
  return doc.id
}

/**
 * Creates any leadership profile from src/seed/leadership-data.ts that is not already
 * in the database (matched by name). Existing records are never modified. Created one
 * at a time in list order, which is the order shown on the About page.
 */
export async function seedLeadership(payload: Payload) {
  let created = 0
  for (const { photo, bio, expertise, ...item } of leadershipSeedData) {
    const found = await payload.find({
      collection: 'leadership',
      where: { name: { equals: item.name } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    if (!fs.existsSync(path.join(PHOTO_DIR, photo))) {
      payload.logger.warn(`[seed] Skipped team member "${item.name}": photo ${photo} not found.`)
      continue
    }
    await payload.create({
      collection: 'leadership',
      data: {
        ...item,
        photo: await photoId(payload, photo, item.name),
        bio: bio.join('\n\n'),
        expertise: expertise.map((area) => ({ area })),
        published: true,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} team member(s).`)
  return created
}
