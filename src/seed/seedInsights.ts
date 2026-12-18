import type { Payload } from 'payload'

import type { Insight } from '../payload-types'

import { articleToRichText } from '../lib/richText'
import { insightSeedData } from './insights-data'

type RawInsight = {
  _id: unknown
  intro?: string
  sections?: { heading?: string; body?: unknown }[]
}
type RawModel = {
  find: (q: object) => { lean: () => Promise<RawInsight[]> }
  updateOne: (q: object, u: object) => Promise<unknown>
}

/**
 * One-off migration: articles used to store `intro` + `sections[]` (heading, body);
 * they now store a single rich-text `content`. Converts every article (seeded or
 * created in the admin) that still has the old shape, then removes the old fields.
 * Works on the raw MongoDB documents because the old fields are no longer in the schema.
 */
async function migrateToSingleContent(payload: Payload) {
  const model = (payload.db as unknown as { collections?: Record<string, RawModel> }).collections
    ?.insights
  if (!model) return 0
  const legacy = await model
    .find({ content: { $exists: false }, $or: [{ intro: { $exists: true } }, { sections: { $exists: true } }] })
    .lean()
  for (const doc of legacy) {
    await model.updateOne(
      { _id: doc._id },
      {
        $set: { content: articleToRichText(doc.intro, doc.sections) },
        $unset: { intro: '', sections: '' },
      },
    )
  }
  if (legacy.length)
    payload.logger.info(`[seed] Converted ${legacy.length} insight article(s) to a single rich-text body.`)
  return legacy.length
}

/**
 * Creates any article from src/seed/insights-data.ts whose slug is not already
 * in the database. Existing articles are never modified, so admin edits are kept.
 */
export async function seedInsights(payload: Payload) {
  const migrated = await migrateToSingleContent(payload)
  let created = 0
  for (const [n, item] of insightSeedData.entries()) {
    const found = await payload.find({
      collection: 'insights',
      where: { slug: { equals: item.slug } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    const { intro, sections, ...rest } = item
    await payload.create({
      collection: 'insights',
      data: {
        ...rest,
        content: articleToRichText(intro, sections) as unknown as Insight['content'],
        category: item.category as Insight['category'],
        date: `${item.date}T00:00:00.000Z`,
        published: true,
        // The newest article was the featured one on the static site.
        featured: item.featured ?? n === 0,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} insight article(s).`)
  return created + migrated
}
