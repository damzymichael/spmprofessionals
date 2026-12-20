import type { CollectionConfig } from 'payload'

import { researchHooks, slugify } from './revalidate'

export const Publications: CollectionConfig = {
  slug: 'publications',
  labels: { singular: 'Publication', plural: 'Publications' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'topic', 'date', 'published'],
    group: 'Research',
    description:
      'Research reports, working papers and policy briefs. The type decides which research page a publication appears on.',
  },
  access: { read: () => true },
  defaultSort: '-date',
  hooks: researchHooks,
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Used in the URL. Filled in from the title if left empty.' },
      hooks: { beforeValidate: [({ value, data }) => value || (data?.title ? slugify(data.title) : value)] },
    },
    {
      type: 'row',
      fields: [
        { name: 'type', type: 'relationship', relationTo: 'publication-types', required: true, admin: { width: '50%' } },
        { name: 'topic', type: 'relationship', relationTo: 'publication-topics', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'date',
          label: 'Publication date',
          type: 'date',
          required: true,
          index: true,
          admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
        },
        { name: 'series', type: 'text', required: true, admin: { width: '50%', description: 'e.g. SPM Working Papers' } },
      ],
    },
    {
      name: 'byline',
      label: 'Author(s)',
      type: 'text',
      required: true,
      admin: { description: 'Authors, or the programme it is published under when no author is named.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'sector', type: 'text', admin: { width: '50%' } },
        { name: 'coverage', type: 'text', admin: { width: '50%', description: 'Geographic and time coverage' } },
      ],
    },
    { name: 'summary', label: 'Summary / abstract', type: 'textarea', required: true },
    {
      name: 'findings',
      label: 'Key findings',
      type: 'array',
      labels: { singular: 'Finding', plural: 'Findings' },
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    { name: 'method', label: 'Method and scope', type: 'textarea' },
    {
      name: 'keywords',
      type: 'array',
      labels: { singular: 'Keyword', plural: 'Keywords' },
      fields: [{ name: 'keyword', type: 'text', required: true }],
    },
    { name: 'citation', label: 'Suggested citation', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        { name: 'identifier', type: 'text', admin: { width: '50%', description: 'DOI, ISBN or series number, if assigned.' } },
        {
          name: 'file',
          label: 'Full publication (PDF)',
          type: 'upload',
          relationTo: 'documents',
          admin: { width: '50%', description: 'Leave empty to show "Request a copy".' },
        },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this publication from the site.' },
    },
  ],
}
