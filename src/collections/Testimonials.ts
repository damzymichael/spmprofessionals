import type { CollectionConfig } from 'payload'

import {
  isContentCreatorOrAbove,
  isPublisherOrAdmin,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'

const { afterChange: revalidateTestimonial, afterDelete: revalidateTestimonialDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/track-record', '/track-record/testimonials', '/'],
    tags: () => ['collection_testimonials'],
  })

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  trash: true,
  admin: {
    group: 'Track Record',
    useAsTitle: 'name',
    defaultColumns: ['name', 'organisation', 'consentConfirmed', 'reviewBy'],
    description:
      'Attributable client/partner feedback. ONLY renders publicly when "Consent Confirmed" is ticked and the review-by date has not passed.',
  },
  access: {
    create: isContentCreatorOrAbove,
    update: isContentCreatorOrAbove,
    delete: isPublisherOrAdmin,
    read: ({ req: { user } }) => {
      if (user) return true
      return { consentConfirmed: { equals: true } }
    },
  },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      label: 'Exact Approved Testimonial Text',
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, label: 'Full Name', admin: { width: '33%' } },
        { name: 'role', type: 'text', required: true, label: 'Position / Role', admin: { width: '33%' } },
        { name: 'organisation', type: 'text', required: true, label: 'Organisation', admin: { width: '34%' } },
      ],
    },
    { name: 'photo', type: 'upload', relationTo: 'media', label: 'Optional Approved Photo' },
    {
      type: 'row',
      fields: [
        {
          name: 'consentConfirmed',
          type: 'checkbox',
          label: 'Written Consent Confirmed',
          defaultValue: false,
          admin: { width: '34%' },
        },
        {
          name: 'consentDate',
          type: 'date',
          label: 'Consent Date',
          admin: { width: '33%' },
        },
        {
          name: 'reviewBy',
          type: 'date',
          label: 'Review-By / Expiry Date',
          admin: {
            width: '33%',
            description: 'Testimonial hides automatically after this date until renewed.',
          },
        },
      ],
    },
    ...approvalStatusFields,
  ],
  hooks: {
    beforeChange: [populateLastEditedBy, placeholderGuardCollectionHook],
    afterChange: [revalidateTestimonial, auditAfterChange],
    afterDelete: [revalidateTestimonialDelete, auditAfterDelete],
  },
}
