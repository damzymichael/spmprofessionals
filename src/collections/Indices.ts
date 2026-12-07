import type { CollectionConfig } from 'payload'
import { slugField, ValidationError } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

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

const { afterChange: revalidateIndex, afterDelete: revalidateIndexDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => [
      '/research',
      '/research/economic-intelligence',
      doc?.slug ? `/research/indices/${doc.slug}` : '/research/economic-intelligence',
    ],
    tags: () => ['collection_indices'],
  })

export const Indices: CollectionConfig = {
  slug: 'indices',
  trash: true,
  admin: {
    group: 'Research',
    useAsTitle: 'acronym',
    defaultColumns: ['acronym', 'fullName', 'approvalStatus', '_status', 'updatedAt'],
    description:
      'SPM Economic Intelligence indices (EMI, ESI, IAI, FSI). Full Name is REQUIRED before an index can be published. Never invent acronym expansions.',
  },
  access: {
    create: isAnalystOrAbove,
    update: isAnalystOrAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'analyst']),
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'acronym',
          type: 'text',
          required: true,
          label: 'Index Acronym (e.g. EMI, ESI, IAI, FSI)',
          admin: { width: '30%' },
        },
        {
          name: 'fullName',
          type: 'text',
          label: 'Approved Full Name (Required before publishing)',
          admin: {
            width: '70%',
            description:
              'Leave blank until SPM leadership confirms the official expansion. Publishing is blocked while empty.',
          },
        },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 1,
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Index Profile & Methodology',
          fields: [
            { name: 'purpose', type: 'textarea', label: 'One-Sentence Purpose' },
            { name: 'whatItMeasures', type: 'textarea', label: 'What It Measures & Why It Matters' },
            {
              type: 'row',
              fields: [
                { name: 'coverage', type: 'text', label: 'Geographic & Temporal Coverage', admin: { width: '50%' } },
                { name: 'frequency', type: 'text', label: 'Publication Frequency', admin: { width: '50%' } },
              ],
            },
            { name: 'framework', type: 'textarea', label: 'Conceptual Framework & Dimensions' },
            { name: 'indicatorDefinitions', type: 'textarea', label: 'Indicator Definitions' },
            { name: 'dataSources', type: 'textarea', label: 'Data Sources' },
            {
              name: 'normalisationWeightingAggregation',
              type: 'textarea',
              label: 'Normalisation, Weighting & Aggregation Method',
            },
            { name: 'missingDataTreatment', type: 'textarea', label: 'Treatment of Missing Data' },
            { name: 'revisionPolicy', type: 'textarea', label: 'Revision Policy' },
            { name: 'limitations', type: 'textarea', label: 'Limitations' },
            { name: 'citation', type: 'textarea', label: 'Citation Instructions' },
            { name: 'contactEmail', type: 'email', label: 'Data Enquiries Contact Email' },
            {
              name: 'methodologyFile',
              type: 'upload',
              relationTo: 'media',
              label: 'Methodology Document (PDF)',
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
    },
    ...approvalStatusFields,
    slugField({ fieldToUse: 'acronym' }),
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?._status === 'published' && (!data.fullName || !String(data.fullName).trim())) {
          throw new ValidationError({
            errors: [
              {
                message:
                  'Cannot publish index: "Approved Full Name" is required before an index page can be published.',
                path: 'fullName',
              },
            ],
          })
        }
        return data
      },
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidateIndex, auditAfterChange],
    afterDelete: [revalidateIndexDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
