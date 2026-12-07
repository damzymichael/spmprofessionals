import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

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

const richEditor = lexicalEditor({
  features: ({ rootFeatures }) => [
    ...rootFeatures,
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})

const { afterChange: revalidateEdition, afterDelete: revalidateEditionDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => ['/colloquium', doc?.slug ? `/colloquium/${doc.slug}` : '/colloquium'],
    tags: () => ['collection_colloquium-editions'],
  })

export const ColloquiumEditions: CollectionConfig = {
  slug: 'colloquium-editions',
  trash: true,
  admin: {
    group: 'Knowledge & Engagement',
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'dates', '_status', 'updatedAt'],
    description:
      'Paul Alaje Colloquium editions. Every field except Title and Slug is optional; empty fields hide automatically. Use Additional Details for custom labelled sections.',
  },
  access: {
    create: isContentCreatorOrAbove,
    update: contributorOwnOrEditorAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor']),
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Edition Title' },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          defaultValue: 'upcoming',
          options: [
            { label: 'Upcoming', value: 'upcoming' },
            { label: 'Past', value: 'past' },
          ],
          admin: { width: '33%' },
        },
        { name: 'dates', type: 'text', label: 'Date(s)', admin: { width: '33%' } },
        { name: 'venue', type: 'text', label: 'Venue', admin: { width: '34%' } },
      ],
    },
    { name: 'theme', type: 'text', label: 'Theme' },
    { name: 'body', type: 'richText', label: 'Overview & Body Content', editor: richEditor },
    { name: 'programme', type: 'richText', label: 'Programme / Agenda', editor: richEditor },
    {
      name: 'speakers',
      type: 'relationship',
      relationTo: 'people' as never,
      hasMany: true,
      label: 'Confirmed Speakers & Moderators',
    },
    {
      name: 'proceedingsFiles',
      type: 'array',
      label: 'Keynotes, Papers & Proceedings',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'file', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Photos & Media',
      fields: [{ name: 'media', type: 'upload', relationTo: 'media', required: true }],
    },
    link({
      appearances: ['primary', 'secondary'],
      overrides: {
        name: 'registrationLink',
        label: 'Registration / Enquiry Link (Optional)',
        required: false,
      },
    }),
    { name: 'contactEmail', type: 'email', label: 'Colloquium Contact Email' },
    {
      name: 'publishPermissionConfirmed',
      type: 'checkbox',
      label: 'Publication Permissions Confirmed',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'additionalDetails',
      type: 'array',
      label: 'Additional Details (Flexible Label + Rich Text)',
      admin: {
        description:
          'Add any extra labelled information (e.g. Dress code, Partners, Language) without developer changes.',
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'richText', required: true, editor: richEditor },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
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
    afterChange: [revalidateEdition, auditAfterChange],
    afterDelete: [revalidateEditionDelete, auditAfterDelete],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
