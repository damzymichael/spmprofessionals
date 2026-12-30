import type { Payload } from 'payload'

import { jobCategorySeedData, vacancySeedData } from './careers-data'

/** Fills the job categories and the jobs, each only if its collection is still empty. */
export async function seedCareers(payload: Payload) {
  let created = 0

  if (!(await payload.count({ collection: 'job-categories' })).totalDocs) {
    for (const [order, item] of jobCategorySeedData.entries()) {
      await payload.create({ collection: 'job-categories', data: { ...item, order } })
      created++
    }
  }

  if (!(await payload.count({ collection: 'vacancies' })).totalDocs) {
    const { docs: categories } = await payload.find({ collection: 'job-categories', sort: 'order', pagination: false, depth: 0 })
    // Created in reverse so the first job in the file is the newest, and so listed first.
    for (const { category, locations, ...item } of [...vacancySeedData].reverse()) {
      const match = categories.find((c) => c.title === category) ?? categories[0]
      await payload.create({
        collection: 'vacancies',
        data: { ...item, locations: [...locations], category: match.id, applicationMethod: 'website', published: false, announce: true },
      })
      created++
    }
  }

  if (created) payload.logger.info(`[seed] Created ${created} careers record(s).`)
  return created
}
