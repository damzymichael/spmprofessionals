import { revalidatePath, revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

type RevalidateOptions = {
  paths?: (doc: Record<string, unknown>) => string[]
  tags?: (doc: Record<string, unknown>) => string[]
}

export function createCollectionRevalidateHooks(options: RevalidateOptions = {}): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  const afterChange: CollectionAfterChangeHook = ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    try {
      const record = doc as Record<string, unknown>
      const paths = options.paths ? options.paths(record) : ['/']
      for (const p of paths) {
        revalidatePath(p)
      }
      const tags = options.tags ? options.tags(record) : []
      for (const t of tags) {
        revalidateTag(t, 'max')
      }
      revalidateTag('sitemap', 'max')
    } catch {
      // Safe no-op outside Next.js request lifecycle (e.g. CLI seed scripts)
    }
    return doc
  }

  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    try {
      const record = doc as Record<string, unknown>
      const paths = options.paths ? options.paths(record) : ['/']
      for (const p of paths) {
        revalidatePath(p)
      }
      const tags = options.tags ? options.tags(record) : []
      for (const t of tags) {
        revalidateTag(t, 'max')
      }
      revalidateTag('sitemap', 'max')
    } catch {
      // Safe no-op outside Next.js request lifecycle
    }
    return doc
  }

  return { afterChange, afterDelete }
}

export function createGlobalRevalidateHook(tag: string, layoutWide = false): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    try {
      revalidateTag(tag, 'max')
      if (layoutWide) {
        revalidatePath('/', 'layout')
      } else {
        revalidatePath('/')
      }
    } catch {
      // Safe no-op outside Next.js request lifecycle
    }
    return doc
  }
}
