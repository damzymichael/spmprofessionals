import type { CollectionConfig } from 'payload'

import {
  isAnalystOrAbove,
  isPublisherOrAdmin,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidateImpact, afterDelete: revalidateImpactDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/track-record', '/track-record/impact', '/'],
    tags: () => ['collection_impact-indicators'],
  })

export const ImpactIndicators: CollectionConfig = {
  slug: 'impact-indicators',
  trash: true,
  admin: {
    group: 'Track Record',
    useAsTitle: 'label',
    defaultColumns: ['label', 'value', 'type', 'verified', 'period'],
    description:
      'Verified evidence indicators. ONLY rows with "Verified" ticked render publicly. Do not enter unverified legacy counts.',
  },
  access: {
    create: isAnalystOrAbove,
    update: isAnalystOrAbove,
    delete: isPublisherOrAdmin,
    read: ({ req: { user } }) => {
      if (user) return true
      return { verified: { equals: true } }
    },
  },
  fields: [
    { name: 'label', type: 'text', required: true, label: 'Indicator Label' },
    { name: 'value', type: 'text', required: true, label: 'Verified Value' },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'output',
      options: [
        { label: 'Input', value: 'input' },
        { label: 'Activity', value: 'activity' },
        { label: 'Output', value: 'output' },
        { label: 'Outcome', value: 'outcome' },
        { label: 'Estimated impact', value: 'estimated-impact' },
      ],
    },
    { name: 'definition', type: 'textarea', required: true, label: 'Definition' },
    { name: 'period', type: 'text', required: true, label: 'Reporting Period' },
    { name: 'source', type: 'text', required: true, label: 'Data Source / Evidence' },
    { name: 'method', type: 'textarea', required: true, label: 'Calculation Method' },
    { name: 'limitations', type: 'textarea', label: 'Limitations & Caveats' },
    {
      name: 'verified',
      type: 'checkbox',
      label: 'Verified with Supporting Evidence',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'ONLY verified indicators appear on the public website.',
      },
    },
    { name: 'order', type: 'number', defaultValue: 1, admin: { position: 'sidebar' } },
    ...approvalStatusFields,
  ],
  hooks: {
    beforeChange: [populateLastEditedBy, placeholderGuardCollectionHook],
    afterChange: [revalidateImpact, auditAfterChange],
    afterDelete: [revalidateImpactDelete, auditAfterDelete],
  },
}
