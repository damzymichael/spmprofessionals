import type { CollectionConfig } from 'payload'

import { categoryIcons } from '../../content/careerOptions'
import { careersHooks } from './revalidate'

export const JobCategories: CollectionConfig = {
  slug: 'job-categories',
  labels: { singular: 'Job category', plural: 'Job categories' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'icon', 'order'],
    group: 'Careers',
    description: 'Cards shown under "Available opportunities" on the careers page. Open roles are counted automatically.',
  },
  access: { read: () => true },
  defaultSort: 'order',
  hooks: careersHooks,
  fields: [
    { name: 'title', type: 'text', required: true, unique: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'icon',
      type: 'select',
      required: true,
      defaultValue: 'cases',
      options: categoryIcons,
      admin: { description: 'Pick the picture shown on the card.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
