import type { Payload } from 'payload'

import { projectSeedData } from './projects-data'

/**
 * Creates any project from src/seed/projects-data.ts whose title is not already
 * in the database. Existing records are never modified, so admin edits are kept.
 */
export async function seedProjects(payload: Payload) {
  let created = 0
  for (const [order, item] of projectSeedData.entries()) {
    const found = await payload.find({
      collection: 'projects',
      where: { title: { equals: item.title } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    await payload.create({ collection: 'projects', data: { ...item, order, published: true } })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} project record(s).`)
  return created
}
