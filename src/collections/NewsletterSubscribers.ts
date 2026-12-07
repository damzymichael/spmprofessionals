import type { CollectionConfig } from 'payload'

import { isPublisherOrAdmin } from '@/access/roles'

export const NewsletterSubscribers: CollectionConfig = {
  slug: 'newsletter-subscribers',
  admin: {
    group: 'Forms',
    useAsTitle: 'email',
    defaultColumns: ['email', 'status', 'consentedAt', 'createdAt'],
    description:
      'Double opt-in newsletter subscribers. Only "Confirmed" subscribers are active. Restricted to Administrators and Publishers.',
  },
  access: {
    read: isPublisherOrAdmin,
    create: isPublisherOrAdmin,
    update: isPublisherOrAdmin,
    delete: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pending Confirmation', value: 'pending' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Unsubscribed', value: 'unsubscribed' },
      ],
    },
    {
      name: 'consentText',
      type: 'textarea',
      required: true,
    },
    {
      name: 'consentedAt',
      type: 'date',
      required: true,
    },
    {
      name: 'confirmToken',
      type: 'text',
      admin: { hidden: true },
    },
    {
      name: 'unsubscribeToken',
      type: 'text',
      admin: { hidden: true },
    },
  ],
  timestamps: true,
}
