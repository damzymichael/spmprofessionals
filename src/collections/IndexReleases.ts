import type { CollectionConfig } from 'payload'

import {
  enforcePublishPermission,
  isAnalystOrAbove,
  isPublisherOrAdmin,
  publishedOrStaff,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidateRelease, afterDelete: revalidateReleaseDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/research', '/research/economic-intelligence', '/'],
    tags: () => ['collection_index-releases'],
  })

export const IndexReleases: CollectionConfig = {
  slug: 'index-releases',
  trash: true,
  admin: {
    group: 'Research',
    useAsTitle: 'title',
    defaultColumns: ['title', 'index', 'period', 'publicationDate', '_status'],
    description:
      'Periodic data releases for EMI, ESI, IAI, and FSI. Clearly label every data point as Observed, Estimate, or Projection.',
  },
  access: {
    create: isAnalystOrAbove,
    update: isAnalystOrAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'analyst']),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Release Title (e.g. EMI Q1 2027)',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'index',
          type: 'relationship',
          relationTo: 'indices' as never,
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'period',
          type: 'text',
          required: true,
          label: 'Reporting Period',
          admin: { width: '25%' },
        },
        {
          name: 'publicationDate',
          type: 'date',
          required: true,
          index: true,
          label: 'Release Date',
          admin: { width: '25%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'headlineValue', type: 'text', label: 'Headline Result Value', admin: { width: '50%' } },
        { name: 'unit', type: 'text', label: 'Unit (e.g. Index points, %)', admin: { width: '50%' } },
      ],
    },
    {
      name: 'interpretation',
      type: 'textarea',
      label: 'Plain-Language Interpretation (Do not claim causation)',
    },
    {
      name: 'methodologyVersion',
      type: 'text',
      label: 'Methodology Version',
    },
    {
      name: 'chartTitle',
      type: 'text',
      label: 'Chart Title (Required for accessibility)',
    },
    {
      type: 'row',
      fields: [
        { name: 'chartUnits', type: 'text', label: 'Chart Units', admin: { width: '50%' } },
        { name: 'chartSource', type: 'text', label: 'Data Source Note', admin: { width: '50%' } },
      ],
    },
    {
      name: 'chartNotes',
      type: 'textarea',
      label: 'Chart Notes & Limitations',
    },
    {
      name: 'dataPoints',
      type: 'array',
      label: 'Time-Series Data Points',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'period', type: 'text', required: true, admin: { width: '34%' } },
            { name: 'value', type: 'number', required: true, admin: { width: '33%' } },
            {
              name: 'kind',
              type: 'select',
              required: true,
              defaultValue: 'observed',
              options: [
                { label: 'Observed', value: 'observed' },
                { label: 'Estimate', value: 'estimate' },
                { label: 'Projection', value: 'projection' },
              ],
              admin: { width: '33%' },
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'technicalReport',
          type: 'upload',
          relationTo: 'media',
          label: 'Technical Report (PDF)',
          admin: { width: '50%' },
        },
        {
          name: 'datasetFile',
          type: 'upload',
          relationTo: 'media',
          label: 'Approved Public Dataset (CSV/XLSX)',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'revisionNote',
      type: 'textarea',
      label: 'Revision Note (If applicable)',
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    ...approvalStatusFields,
  ],
  hooks: {
    beforeChange: [
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidateRelease, auditAfterChange],
    afterDelete: [revalidateReleaseDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
