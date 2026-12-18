import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

import { insightCategories } from '../content/site'

/** Refresh every page that lists or shows this article after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/')
    revalidatePath('/insight')
    // All category pages and all article pages (each shows "More insight").
    revalidatePath('/insight/[category]', 'page')
    revalidatePath('/insight/[category]/[slug]', 'page')
  } catch {
    // Not running inside Next (e.g. the seed script) — nothing to revalidate.
  }
}

const afterChange: CollectionAfterChangeHook = async ({ doc }) => {
  await revalidate()
  return doc
}

const afterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await revalidate()
  return doc
}

export const Insights: CollectionConfig = {
  slug: 'insights',
  labels: { singular: 'Insight article', plural: 'Insight articles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'author', 'date', 'featured', 'published'],
    group: 'Insight',
    description:
      'Articles shown on /insight, its category pages and the home page (latest three). Newest first by publish date.',
  },
  access: {
    read: () => true,
  },
  defaultSort: '-date',
  hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: { width: '50%', description: 'URL: /insight/<category>/<slug>. Lowercase, hyphens.' },
        },
        {
          name: 'category',
          type: 'select',
          required: true,
          options: insightCategories.map((c) => ({ label: c.title, value: c.slug })),
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'standfirst',
      type: 'textarea',
      required: true,
      admin: { description: 'One- or two-sentence summary shown on cards and under the title.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'author', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', type: 'text', required: true, admin: { width: '50%', description: 'e.g. Chief Economist' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'date',
          label: 'Publish date',
          type: 'date',
          required: true,
          index: true,
          admin: { width: '50%', date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' } },
        },
        {
          name: 'readingTime',
          type: 'text',
          required: true,
          defaultValue: '5 minutes',
          admin: { width: '50%', description: 'e.g. 6 minutes' },
        },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      admin: {
        description:
          'The full article. The first paragraph is shown with a drop cap; use Heading 2 for section headings. Supports bold, italics, links, lists and quotes.',
      },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this article from the site.' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Show as the featured article on /insight. If several are ticked, the newest wins; if none, the newest article is featured.',
      },
    },
  ],
}
