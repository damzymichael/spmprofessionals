import type { CollectionConfig } from 'payload'

import {
  contributorOwnOrEditorAbove,
  enforcePublishPermission,
  isContentCreatorOrAbove,
  isPublisherOrAdmin,
  publishedOrStaff,
} from '../../access/roles'
import { spmBlocks } from '../../blocks/spm/configs'
import { approvalStatusFields } from '../../fields/approvalStatus'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { populateLastEditedBy } from '../../hooks/populateLastEditedBy'
import { placeholderGuardCollectionHook } from '../../hooks/placeholderGuard'
import { auditAfterChange, auditAfterDelete } from '../../hooks/auditLogHook'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  trash: true,
  access: {
    create: isContentCreatorOrAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor', 'journal-editor']),
    update: contributorOwnOrEditorAbove,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    group: 'Pages',
    defaultColumns: ['title', 'slug', 'approvalStatus', '_status', 'updatedAt'],
    description:
      'Flexible institutional pages built from reusable sections (blocks). Use Parent Page to create nested addresses like /about/leadership.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero (Optional)',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: spmBlocks,
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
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
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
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
      admin: {
        position: 'sidebar',
      },
    },
    ...approvalStatusFields,
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage, auditAfterChange],
    beforeChange: [
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterDelete: [revalidateDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
