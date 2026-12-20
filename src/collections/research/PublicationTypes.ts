import type { CollectionConfig } from 'payload'

import { researchHooks, slugify } from './revalidate'

export const PublicationTypes: CollectionConfig = {
  slug: 'publication-types',
  labels: { singular: 'Publication type', plural: 'Publication types' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'pluralName', 'section', 'order'],
    group: 'Research',
    description: 'Types used to classify research publications and to filter the Reports and Working Papers pages.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: researchHooks,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, unique: true, admin: { width: '50%', description: 'Singular, e.g. Policy brief' } },
        { name: 'pluralName', type: 'text', required: true, admin: { width: '50%', description: 'Used in the filter, e.g. Policy briefs' } },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { description: 'Filled in from the name if left empty.' },
      hooks: { beforeValidate: [({ value, data }) => value || (data?.name ? slugify(data.name) : value)] },
    },
    {
      name: 'section',
      type: 'select',
      required: true,
      defaultValue: 'reports',
      options: [
        { label: 'Reports page', value: 'reports' },
        { label: 'Working Papers & Policy Briefs page', value: 'working-papers' },
      ],
      admin: { description: 'Which research page lists publications of this type.' },
    },
    {
      name: 'notice',
      type: 'textarea',
      admin: {
        description:
          'Optional note shown at the top of each publication of this type, e.g. "Preliminary analysis circulated for comment…"',
      },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar', description: 'Order in the filter.' } },
  ],
}
