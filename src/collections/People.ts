import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import {
  isContentCreatorOrAbove,
  isPublisherOrAdmin,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidatePeople, afterDelete: revalidatePeopleDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/about/leadership', '/insight'],
    tags: () => ['collection_people'],
  })

export const People: CollectionConfig = {
  slug: 'people',
  trash: true,
  admin: {
    group: 'People',
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'categories', 'consentToPublish', 'updatedAt'],
    description:
      'Leadership team, insight authors, Colloquium speakers, and Academy trainers. A profile ONLY renders publicly when "Consent to Publish" is ticked.',
  },
  access: {
    create: isContentCreatorOrAbove,
    update: isContentCreatorOrAbove,
    delete: isPublisherOrAdmin,
    read: ({ req: { user } }) => {
      if (user) return true
      return { consentToPublish: { equals: true } }
    },
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Full Name',
    },
    {
      name: 'title',
      type: 'text',
      label: 'Official Title / Role',
    },
    {
      name: 'categories',
      type: 'select',
      hasMany: true,
      required: true,
      options: [
        { label: 'Leadership', value: 'leadership' },
        { label: 'Author', value: 'author' },
        { label: 'Colloquium speaker', value: 'colloquium-speaker' },
        { label: 'Academy trainer', value: 'academy-trainer' },
      ],
    },
    {
      name: 'consentToPublish',
      type: 'checkbox',
      label: 'Consent to Publish Confirmed',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'REQUIRED: Tick only after obtaining written permission to publish name, bio, and photograph.',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Display Order',
      defaultValue: 10,
      admin: { position: 'sidebar' },
    },
    {
      name: 'bio',
      type: 'textarea',
      label: 'Biography (100–150 words recommended)',
    },
    {
      name: 'credentials',
      type: 'text',
      label: 'Credentials / Qualifications',
    },
    {
      name: 'expertise',
      type: 'array',
      label: 'Areas of Expertise',
      fields: [{ name: 'area', type: 'text', required: true }],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      label: 'Approved Headshot',
    },
    {
      name: 'links',
      type: 'array',
      label: 'Professional Profile Links (LinkedIn, ORCID, etc.)',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    ...approvalStatusFields,
    slugField({ fieldToUse: 'name' }),
  ],
  hooks: {
    beforeChange: [populateLastEditedBy, placeholderGuardCollectionHook],
    afterChange: [revalidatePeople, auditAfterChange],
    afterDelete: [revalidatePeopleDelete, auditAfterDelete],
  },
}
