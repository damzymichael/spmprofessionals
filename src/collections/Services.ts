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
  contributorOwnOrEditorAbove,
  enforcePublishPermission,
  isContentCreatorOrAbove,
  isPublisherOrAdmin,
  publishedOrStaff,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { link } from '@/fields/link'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

const { afterChange: revalidateService, afterDelete: revalidateServiceDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => ['/services', doc?.slug ? `/services/${doc.slug}` : '/services'],
    tags: () => ['collection_services'],
  })

export const Services: CollectionConfig = {
  slug: 'services',
  trash: true,
  admin: {
    group: 'Services',
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'approvalStatus', '_status', 'updatedAt'],
    description:
      'SPM’s eight specialist service lines. Each uses a consistent template. Do not promise guaranteed outcomes or imply clinical services on Public Health.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'services' as never,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'services' as never,
        req,
      }),
  },
  access: {
    create: isContentCreatorOrAbove,
    update: contributorOwnOrEditorAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor']),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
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
          label: 'Service Content',
          fields: [
            {
              name: 'cardSummary',
              type: 'textarea',
              label: 'Card Summary (1–2 sentences)',
              admin: {
                description: 'Shown on the Services landing page and Homepage service cards.',
              },
            },
            {
              name: 'overview',
              type: 'textarea',
              required: true,
              label: 'Service Overview',
            },
            {
              name: 'clientChallenges',
              type: 'textarea',
              label: 'Client Challenges Addressed',
            },
            {
              name: 'approach',
              type: 'textarea',
              label: 'SPM Approach & Methods',
            },
            {
              name: 'capabilities',
              type: 'array',
              label: 'Our Capabilities',
              fields: [{ name: 'item', type: 'text', required: true }],
            },
            {
              name: 'typicalDeliverables',
              type: 'array',
              label: 'What We Deliver (Typical Outputs)',
              fields: [{ name: 'item', type: 'text', required: true }],
            },
            {
              name: 'deliverablesSummary',
              type: 'textarea',
              label: 'Deliverables Summary Paragraph',
            },
            {
              name: 'sectors',
              type: 'array',
              label: 'Sectors & Client Groups Served',
              fields: [{ name: 'sector', type: 'text', required: true }],
            },
            {
              name: 'faqs',
              type: 'array',
              label: 'Frequently Asked Questions',
              fields: [
                { name: 'question', type: 'text', required: true },
                { name: 'answer', type: 'textarea', required: true },
              ],
            },
            link({
              appearances: ['primary', 'secondary'],
              overrides: {
                name: 'ctaLink',
                label: 'Enquiry Call-to-Action Button',
                required: false,
              },
            }),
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
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidateService, auditAfterChange],
    afterDelete: [revalidateServiceDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
