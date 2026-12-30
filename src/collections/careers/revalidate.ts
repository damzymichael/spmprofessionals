import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

/** Refresh every page that lists or shows jobs (the home page carries the job ticker). */
const revalidateCareers = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/')
    revalidatePath('/about/careers')
    revalidatePath('/about/careers/[slug]', 'page')
  } catch {
    // Not running inside Next (e.g. the seed script) — nothing to revalidate.
  }
}

export const careersHooks = {
  afterChange: [(async ({ doc }) => (await revalidateCareers(), doc)) as CollectionAfterChangeHook],
  afterDelete: [(async ({ doc }) => (await revalidateCareers(), doc)) as CollectionAfterDeleteHook],
}
