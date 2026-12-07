import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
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
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

const { afterChange: revalidatePub, afterDelete: revalidatePubDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => [
      '/research',
      '/research/reports',
      '/research/working-papers',
      doc?.slug ? `/research/${doc.slug}` : '/research',
    ],
    tags: () => ['collection_publications'],
  })

export const Publications: CollectionConfig = {
  slug: 'publications',
  trash: true,
  admin: {
    group: 'Research',
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publicationDate', 'approvalStatus', '_status'],
    description:
      'Research reports, working papers, and policy briefs. Working papers and preliminary analysis are automatically distinguished from peer-reviewed research.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'publications' as never,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'publications' as never,
        req,
      }),
  },
  access: {
    create: isAnalystOrAbove,
    update: isAnalystOrAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor', 'analyst']),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'report',
          index: true,
          options: [
            { label: 'Research Report', value: 'report' },
            { label: 'Working Paper', value: 'working-paper' },
            { label: 'Policy Brief', value: 'policy-brief' },
            { label: 'Other', value: 'other' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'publicationDate',
          type: 'date',
          index: true,
          label: 'Publication Date',
          admin: { width: '33%' },
        },
        {
          name: 'featured',
          type: 'checkbox',
          label: 'Featured Publication',
          defaultValue: false,
          admin: { width: '33%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Publication Details',
          fields: [
            {
              name: 'abstract',
              type: 'textarea',
              required: true,
              label: 'Abstract / Executive Summary',
            },
            {
              name: 'authors',
              type: 'relationship',
              relationTo: 'people' as never,
              hasMany: true,
              label: 'Author(s)',
            },
            {
              type: 'row',
              fields: [
                { name: 'series', type: 'text', label: 'Series', admin: { width: '50%' } },
                { name: 'topic', type: 'text', label: 'Topic / Subject Area', index: true, admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'sector', type: 'text', label: 'Sector', index: true, admin: { width: '33%' } },
                { name: 'geography', type: 'text', label: 'Geography', index: true, admin: { width: '33%' } },
                { name: 'periodCovered', type: 'text', label: 'Time Period Covered', admin: { width: '34%' } },
              ],
            },
            {
              name: 'methodologyNote',
              type: 'textarea',
              label: 'Methodology Note',
            },
            {
              name: 'keywords',
              type: 'array',
              label: 'Keywords',
              fields: [{ name: 'keyword', type: 'text', required: true }],
            },
            {
              name: 'funder',
              type: 'text',
              label: 'Funder / Acknowledgement (Only if approved)',
            },
            {
              name: 'citation',
              type: 'textarea',
              label: 'Recommended Citation',
            },
            {
              name: 'peerReviewed',
              type: 'checkbox',
              label: 'Peer-Reviewed Output',
              defaultValue: false,
              admin: {
                description:
                  'Tick ONLY if this publication underwent formal peer review. Working papers and preliminary outputs must NOT be marked peer-reviewed.',
              },
            },
            {
              name: 'disclaimer',
              type: 'textarea',
              label: 'Disclaimer (Optional)',
            },
          ],
        },
        {
          label: 'File & Identifiers',
          fields: [
            {
              name: 'file',
              type: 'upload',
              relationTo: 'media',
              label: 'Downloadable PDF / Document',
            },
            {
              type: 'row',
              fields: [
                { name: 'version', type: 'text', label: 'Version (e.g. v1.0)', admin: { width: '33%' } },
                { name: 'licence', type: 'text', label: 'Licence / Terms of Use', admin: { width: '33%' } },
                {
                  name: 'doi',
                  type: 'text',
                  label: 'DOI (Only if formally assigned)',
                  admin: { width: '34%' },
                },
              ],
            },
            {
              name: 'relatedPublications',
              type: 'relationship',
              relationTo: 'publications' as never,
              hasMany: true,
              label: 'Related Publications',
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
    slugField(),
  ],
  hooks: {
    beforeChange: [
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(['analyst']),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidatePub, auditAfterChange],
    afterDelete: [revalidatePubDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
