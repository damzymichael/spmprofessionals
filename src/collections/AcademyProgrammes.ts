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

const { afterChange: revalidateProg, afterDelete: revalidateProgDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => ['/academy', doc?.slug ? `/academy/${doc.slug}` : '/academy'],
    tags: () => ['collection_academy-programmes'],
  })

export const AcademyProgrammes: CollectionConfig = {
  slug: 'academy-programmes',
  trash: true,
  admin: {
    group: 'Knowledge & Engagement',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', '_status', 'updatedAt'],
    description:
      'SPM-Academy programmes and courses. Every field except Title and Slug is optional; empty fields hide automatically. Use Additional Details for custom labelled rows.',
  },
  access: {
    create: isContentCreatorOrAbove,
    update: contributorOwnOrEditorAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor']),
  },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Programme Title' },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'text', label: 'Programme Category', admin: { width: '50%' } },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'upcoming',
          options: [
            { label: 'Upcoming', value: 'upcoming' },
            { label: 'Ongoing', value: 'ongoing' },
            { label: 'Completed', value: 'completed' },
            { label: 'Archived', value: 'archived' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    { name: 'description', type: 'textarea', label: 'Programme Description' },
    { name: 'body', type: 'richText', label: 'Full Programme Overview', editor: richEditor },
    {
      name: 'learningObjectives',
      type: 'array',
      label: 'Learning Objectives',
      fields: [{ name: 'objective', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        { name: 'audience', type: 'text', label: 'Target Audience', admin: { width: '50%' } },
        { name: 'entryRequirements', type: 'text', label: 'Entry Requirements', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'deliveryMode', type: 'text', label: 'Delivery Mode', admin: { width: '33%' } },
        { name: 'duration', type: 'text', label: 'Duration', admin: { width: '33%' } },
        { name: 'dates', type: 'text', label: 'Scheduled Dates', admin: { width: '34%' } },
      ],
    },
    { name: 'fees', type: 'text', label: 'Fees (Optional)' },
    {
      name: 'trainers',
      type: 'relationship',
      relationTo: 'people' as never,
      hasMany: true,
      label: 'Confirmed Trainers / Facilitators',
    },
    link({
      appearances: ['primary', 'secondary'],
      overrides: {
        name: 'registrationLink',
        label: 'Registration / Application Link (Optional)',
        required: false,
      },
    }),
    {
      name: 'certificateArrangement',
      type: 'textarea',
      label: 'Certificate Arrangement Wording (Do not claim unconfirmed accreditation)',
    },
    {
      name: 'additionalDetails',
      type: 'array',
      label: 'Additional Details (Flexible Label + Rich Text)',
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
    afterChange: [revalidateProg, auditAfterChange],
    afterDelete: [revalidateProgDelete, auditAfterDelete],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
