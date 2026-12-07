import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '@/access/anyone'
import { isEditorOrAbove, isPublisherOrAdmin } from '@/access/roles'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidateCat, afterDelete: revalidateCatDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/insight'],
    tags: () => ['collection_insight-categories'],
  })

export const InsightCategories: CollectionConfig = {
  slug: 'insight-categories',
  admin: {
    group: 'Insights',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order'],
    description: 'The nine approved Insight categories.',
  },
  access: {
    read: anyone,
    create: isEditorOrAbove,
    update: isEditorOrAbove,
    delete: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 1,
      admin: { position: 'sidebar' },
    },
    slugField(),
  ],
  hooks: {
    beforeChange: [placeholderGuardCollectionHook],
    afterChange: [revalidateCat],
    afterDelete: [revalidateCatDelete],
  },
}
