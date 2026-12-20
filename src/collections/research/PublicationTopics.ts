import type { CollectionConfig } from 'payload'

import { researchHooks, slugify } from './revalidate'

export const PublicationTopics: CollectionConfig = {
  slug: 'publication-topics',
  labels: { singular: 'Publication topic', plural: 'Publication topics' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order'],
    group: 'Research',
    description: 'Topics used to classify research publications and to filter the research pages.',
  },
  access: { read: () => true },
  defaultSort: 'name',
  hooks: researchHooks,
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { description: 'Filled in from the name if left empty.' },
      hooks: { beforeValidate: [({ value, data }) => value || (data?.name ? slugify(data.name) : value)] },
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
