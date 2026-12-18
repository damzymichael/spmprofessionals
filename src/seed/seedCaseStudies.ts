import type { Payload } from 'payload'

import { caseStudySeedData } from './case-studies-data'

/**
 * Creates any case study from src/seed/case-studies-data.ts whose title is not already
 * in the database. Existing records are never modified, so admin edits are kept.
 */
export async function seedCaseStudies(payload: Payload) {
  let created = 0
  for (const [order, { outputs, ...item }] of caseStudySeedData.entries()) {
    const found = await payload.find({
      collection: 'case-studies',
      where: { title: { equals: item.title } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    await payload.create({
      collection: 'case-studies',
      data: {
        ...item,
        client: item.client ?? 'Withheld — disclosure not approved',
        outputs: outputs.map((o) => ({ item: o })),
        order,
        published: true,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} case stud${created === 1 ? 'y' : 'ies'}.`)
  return created
}
