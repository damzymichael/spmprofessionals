import type { Payload } from 'payload'

import { slugify } from '../collections/research/revalidate'
import { publicationSeedData, publicationTopicSeedData, publicationTypeSeedData } from './publications-data'

/** Finds a record by name, creating it if missing. Returns its id and whether it was created. */
async function ensureByName(
  payload: Payload,
  collection: 'publication-types' | 'publication-topics',
  data: { name: string } & Record<string, unknown>,
) {
  const found = await payload.find({ collection, where: { name: { equals: data.name } }, limit: 1, depth: 0 })
  if (found.docs.length) return { id: found.docs[0].id, created: false }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- data shape differs per collection
  const doc = await payload.create({ collection, data: { slug: slugify(data.name), ...data } as any })
  return { id: doc.id, created: true }
}

/**
 * Seeds publication types, topics and publications from src/seed/publications-data.ts.
 * Only missing records are created (types/topics by name, publications by slug); existing
 * records are never modified, so admin edits and additions are kept.
 */
export async function seedPublications(payload: Payload) {
  let created = 0
  const typeIds = new Map<string, string | number>()
  const topicIds = new Map<string, string | number>()

  for (const [order, t] of publicationTypeSeedData.entries()) {
    const r = await ensureByName(payload, 'publication-types', { ...t, order })
    typeIds.set(t.name, r.id)
    created += Number(r.created)
  }
  for (const [order, name] of publicationTopicSeedData.entries()) {
    const r = await ensureByName(payload, 'publication-topics', { name, order })
    topicIds.set(name, r.id)
    created += Number(r.created)
  }

  for (const { type, topic, date, findings, keywords, ...item } of publicationSeedData) {
    const found = await payload.find({
      collection: 'publications',
      where: { slug: { equals: item.slug } },
      limit: 1,
      depth: 0,
    })
    if (found.docs.length) continue
    const typeId = typeIds.get(type)
    const topicId = topicIds.get(topic)
    if (!typeId || !topicId) throw new Error(`[seed] Unknown type or topic for publication "${item.slug}"`)
    await payload.create({
      collection: 'publications',
      data: {
        ...item,
        type: typeId as string,
        topic: topicId as string,
        date: `${date}T00:00:00.000Z`,
        findings: findings.map((text) => ({ text })),
        keywords: keywords.map((keyword) => ({ keyword })),
        published: true,
      },
    })
    created++
  }
  if (created) payload.logger.info(`[seed] Created ${created} research type/topic/publication record(s).`)
  return created
}
