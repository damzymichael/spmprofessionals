import type { Project } from '@/content/projects'
import type { Project as ProjectDoc } from '@/payload-types'

const toProject = (d: ProjectDoc): Project => ({
  title: d.title,
  sector: d.sector,
  status: d.status,
  role: d.role,
  period: d.period,
  location: d.location,
  client: d.client,
})

async function payloadClient() {
  // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
}

/** Published projects in list order. Returns [] if the CMS is unreachable. */
export async function getProjects(): Promise<Project[]> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'projects',
      where: { published: { equals: true } },
      sort: 'order',
      depth: 0,
      pagination: false,
    })
    return res.docs.map(toProject)
  } catch (err) {
    console.error('[projects] Could not load projects from Payload:', err)
    return []
  }
}

/** Up to three published projects with a home page position, in that order. */
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'projects',
      where: { and: [{ published: { equals: true } }, { featuredOrder: { exists: true } }] },
      sort: 'featuredOrder',
      depth: 0,
      limit: 3,
    })
    return res.docs.filter((d) => typeof d.featuredOrder === 'number').map(toProject)
  } catch (err) {
    console.error('[projects] Could not load featured projects from Payload:', err)
    return []
  }
}
