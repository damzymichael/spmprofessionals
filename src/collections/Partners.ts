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

const { afterChange: revalidatePartner, afterDelete: revalidatePartnerDelete } =
  createCollectionRevalidateHooks({
    paths: () => ['/about/partners', '/track-record/partnerships', '/'],
    tags: () => ['collection_partners'],
  })

export const Partners: CollectionConfig = {
  slug: 'partners',
  trash: true,
  admin: {
    group: 'Track Record',
    useAsTitle: 'name',
    defaultColumns: ['name', 'relationshipType', 'permissionConfirmed', 'updatedAt'],
    description:
      'Institutional partners, clients, funders, and collaborators. ONLY renders publicly when "Permission Confirmed" is ticked.',
  },
  access: {
    create: isContentCreatorOrAbove,
    update: isContentCreatorOrAbove,
    delete: isPublisherOrAdmin,
    read: ({ req: { user } }) => {
      if (user) return true
      return { permissionConfirmed: { equals: true } }
    },
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: 'Organisation Name' },
    {
      name: 'relationshipType',
      type: 'select',
      required: true,
      label: 'Relationship Type',
      options: [
        { label: 'Institutional partner', value: 'Institutional partner' },
        { label: 'Research collaborator', value: 'Research collaborator' },
        { label: 'Consortium member', value: 'Consortium member' },
        { label: 'Technical partner', value: 'Technical partner' },
        { label: 'Client', value: 'Client' },
        { label: 'Funder', value: 'Funder' },
        { label: 'Event partner', value: 'Event partner' },
      ],
    },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Approved Logo' },
    { name: 'link', type: 'text', label: 'Website URL (Optional)' },
    { name: 'scope', type: 'textarea', label: 'Collaboration Scope' },
    { name: 'period', type: 'text', label: 'Collaboration Period' },
    {
      name: 'permissionConfirmed',
      type: 'checkbox',
      label: 'Permission Confirmed to Display Name & Logo',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    ...approvalStatusFields,
  ],
  hooks: {
    beforeChange: [populateLastEditedBy, placeholderGuardCollectionHook],
    afterChange: [revalidatePartner, auditAfterChange],
    afterDelete: [revalidatePartnerDelete, auditAfterDelete],
  },
}
