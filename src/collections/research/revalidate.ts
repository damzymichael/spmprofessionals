import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

/** Refresh every page that lists or shows research publications. */
export const revalidateResearch = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/research')
    revalidatePath('/research/reports')
    revalidatePath('/research/working-papers')
    revalidatePath('/research/reports/[slug]', 'page')
    revalidatePath('/research/working-papers/[slug]', 'page')
  } catch {
    // Not running inside Next (e.g. the seed script) — nothing to revalidate.
  }
}

export const researchHooks = {
  afterChange: [(async ({ doc }) => (await revalidateResearch(), doc)) as CollectionAfterChangeHook],
  afterDelete: [(async ({ doc }) => (await revalidateResearch(), doc)) as CollectionAfterDeleteHook],
}

/** Lower-case, hyphenated slug from a name, e.g. "Climate & environment" → "climate-environment". */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
