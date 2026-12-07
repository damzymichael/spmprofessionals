import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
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
import { Banner } from '@/blocks/Banner/config'
import { Code } from '@/blocks/Code/config'
import { MediaBlock } from '@/blocks/MediaBlock/config'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

function extractWordCount(node: unknown): number {
  if (!node || typeof node !== 'object') return 0
  const rec = node as Record<string, unknown>
  let count = 0
  if (typeof rec.text === 'string') {
    count += rec.text.trim().split(/\s+/).filter(Boolean).length
  }
  if (Array.isArray(rec.children)) {
    for (const c of rec.children) count += extractWordCount(c)
  }
  if (rec.root) count += extractWordCount(rec.root)
  return count
}

const { afterChange: revalidateInsight, afterDelete: revalidateInsightDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => ['/insight', doc?.slug ? `/insight/${doc.slug}` : '/insight'],
    tags: () => ['collection_insights'],
  })

export const Insights: CollectionConfig = {
  slug: 'insights',
  trash: true,
  admin: {
    group: 'Insights',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'approvalStatus', '_status'],
    description:
      'Editorial articles, commentary, data stories, and news. Tick "Opinion Piece" for personal commentary so visitors see the official disclaimer.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'insights' as never,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'insights' as never,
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
      label: 'Headline',
    },
    {
      name: 'standfirst',
      type: 'textarea',
      label: 'Standfirst / Summary (1–2 sentences)',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'insight-categories' as never,
          required: true,
          index: true,
          admin: { width: '50%' },
        },
        {
          name: 'authors',
          type: 'relationship',
          relationTo: 'people' as never,
          hasMany: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'featured',
          type: 'checkbox',
          label: 'Featured Insight',
          defaultValue: false,
          admin: { width: '50%' },
        },
        {
          name: 'isOpinion',
          type: 'checkbox',
          label: 'Opinion Piece (adds "Opinion — not an official SPM position" label)',
          defaultValue: false,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article Content',
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Hero Image (with Alt & Credit in Media)',
            },
            {
              name: 'content',
              type: 'richText',
              required: true,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => [
                  ...rootFeatures,
                  HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                  BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                  FixedToolbarFeature(),
                  InlineToolbarFeature(),
                  HorizontalRuleFeature(),
                ],
              }),
            },
            {
              name: 'sources',
              type: 'array',
              label: 'Sources & References',
              fields: [
                { name: 'citation', type: 'text', required: true },
                { name: 'url', type: 'text', label: 'Optional URL' },
              ],
            },
            {
              name: 'tags',
              type: 'array',
              label: 'Tags',
              fields: [{ name: 'tag', type: 'text', required: true }],
            },
            {
              name: 'relatedInsights',
              type: 'relationship',
              relationTo: 'insights' as never,
              hasMany: true,
              label: 'Related Insights',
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
      index: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'updatedDate',
      type: 'date',
      label: 'Substantive Update Date (Optional)',
      admin: { position: 'sidebar' },
    },
    {
      name: 'readingTime',
      type: 'number',
      label: 'Reading Time (Minutes)',
      admin: { position: 'sidebar', readOnly: true },
    },
    ...approvalStatusFields,
    slugField(),
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?.content) {
          const words = extractWordCount(data.content)
          data.readingTime = Math.max(1, Math.ceil(words / 200))
        }
        return data
      },
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidateInsight, auditAfterChange],
    afterDelete: [revalidateInsightDelete, auditAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
