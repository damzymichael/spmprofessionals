import type { CollectionConfig } from 'payload'

import { isAdministrator } from '@/access/roles'

export const AuditLog: CollectionConfig = {
  slug: 'audit-log',
  admin: {
    group: 'Settings',
    useAsTitle: 'summary',
    defaultColumns: ['action', 'collectionSlug', 'documentTitle', 'actorEmail', 'createdAt'],
    description: 'Read-only record of content creates, updates, publishes, unpublishes, deletes, and logins.',
  },
  access: {
    read: isAdministrator,
    create: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    {
      name: 'summary',
      type: 'text',
      required: true,
      admin: { readOnly: true },
    },
    {
      name: 'action',
      type: 'select',
      required: true,
      options: [
        { label: 'Create', value: 'create' },
        { label: 'Update', value: 'update' },
        { label: 'Publish', value: 'publish' },
        { label: 'Unpublish', value: 'unpublish' },
        { label: 'Delete', value: 'delete' },
        { label: 'Login', value: 'login' },
      ],
      admin: { readOnly: true },
    },
    {
      name: 'collectionSlug',
      type: 'text',
      required: true,
      index: true,
      admin: { readOnly: true },
    },
    {
      name: 'documentId',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'documentTitle',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'actor',
      type: 'relationship',
      relationTo: 'users',
      admin: { readOnly: true },
    },
    {
      name: 'actorEmail',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'details',
      type: 'text',
      admin: { readOnly: true },
    },
  ],
  timestamps: true,
}
