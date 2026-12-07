import type { CollectionConfig } from 'payload'

import { isJournalEditorOrAbove, isPublisherOrAdmin } from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidateBoard, afterDelete: revalidateBoardDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/journal', '/journal/editorial-board'],
    tags: () => ['collection_editorial-board'],
  })

export const EditorialBoard: CollectionConfig = {
  slug: 'editorial-board',
  trash: true,
  admin: {
    group: 'Knowledge & Engagement',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'affiliation', 'consentConfirmed', 'order'],
    description:
      'SPM-JARD Editorial Board members. ONLY renders publicly when "Consent Confirmed" is ticked.',
  },
  access: {
    create: isJournalEditorOrAbove,
    update: isJournalEditorOrAbove,
    delete: isPublisherOrAdmin,
    read: ({ req: { user } }) => {
      if (user) return true
      return { consentConfirmed: { equals: true } }
    },
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Full Name' },
    { name: 'role', type: 'text', required: true, label: 'Editorial Role (e.g. Editor-in-Chief)' },
    { name: 'affiliation', type: 'text', required: true, label: 'Institutional Affiliation' },
    { name: 'country', type: 'text', label: 'Country' },
    { name: 'expertise', type: 'text', label: 'Subject Expertise' },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Approved Photo (Optional)' },
    {
      name: 'consentConfirmed',
      type: 'checkbox',
      label: 'Appointment & Consent to Publish Confirmed',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    { name: 'order', type: 'number', defaultValue: 1, admin: { position: 'sidebar' } },
    ...approvalStatusFields,
  ],
  hooks: {
    beforeChange: [populateLastEditedBy, placeholderGuardCollectionHook],
    afterChange: [revalidateBoard, auditAfterChange],
    afterDelete: [revalidateBoardDelete, auditAfterDelete],
  },
}
