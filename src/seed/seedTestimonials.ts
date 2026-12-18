import fs from 'node:fs'
import path from 'node:path'

import type { Payload } from 'payload'

import { testimonialSeedData } from './testimonials-data'

const PHOTO_DIR = path.resolve(process.cwd(), 'public/images/testimonials')

/** Returns the id of a Media doc for the photo, uploading it once if needed. */
async function photoId(payload: Payload, file: string, alt: string) {
  const filePath = path.join(PHOTO_DIR, file)
  if (!fs.existsSync(filePath)) return undefined
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: file } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length) return existing.docs[0].id
  const doc = await payload.create({ collection: 'media', data: { alt }, filePath })
  return doc.id
}

/**
 * Creates any testimonial from src/seed/testimonials-data.ts that is not already in
 * the database (matched by name). Existing records are never modified.
 */
export async function seedTestimonials(payload: Payload) {
  let created = 0
  for (const [order, { photo, ...item }] of testimonialSeedData.entries()) {
    const found = await payload.find({
      collection: 'testimonials',
      where: { name: { equals: item.name } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    await payload.create({
      collection: 'testimonials',
      data: {
        ...item,
        rating: item.rating ?? 5,
        showOnHome: item.showOnHome ?? false,
        photo: photo ? await photoId(payload, photo, item.name) : undefined,
        order,
        published: true,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} testimonial(s).`)
  return created
}
