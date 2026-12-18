import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

/** Refresh every page that renders indices after an edit in the admin. */
const revalidate = async (slug?: string) => {
  try {
    const { revalidatePath } = await import('next/cache')
    for (const p of ['/', '/research', '/research/economic-intelligence', '/track-record/economic-intelligence']) {
      revalidatePath(p)
    }
    if (slug) revalidatePath(`/research/indices/${slug}`)
  } catch {
    // Not running inside Next (e.g. the seed script) — nothing to revalidate.
  }
}

const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc }) => {
  await revalidate(doc?.slug)
  if (previousDoc?.slug && previousDoc.slug !== doc?.slug) await revalidate(previousDoc.slug)
  return doc
}

const afterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await revalidate(doc?.slug)
  return doc
}

const download = (name: string, label: string, description: string) => ({
  name,
  label,
  type: 'upload' as const,
  relationTo: 'documents' as const,
  admin: { description },
})

export const Indices: CollectionConfig = {
  slug: 'indices',
  labels: { singular: 'Index', plural: 'Indices' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['code', 'name', 'published', 'order', 'updatedAt'],
    group: 'Research',
    description:
      'SPM Economic Intelligence indices. Shown on the home page, Research hub, Economic Intelligence page and each index profile.',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'code', type: 'text', required: true, admin: { width: '25%', description: 'e.g. EMI' } },
        { name: 'name', type: 'text', required: true, admin: { width: '75%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: { width: '33%', description: 'URL: /research/indices/<slug>' },
        },
        {
          name: 'order',
          type: 'number',
          defaultValue: 0,
          admin: { width: '33%', description: 'Lower numbers appear first.' },
        },
        {
          name: 'accent',
          type: 'select',
          defaultValue: 'navy',
          options: [
            { label: 'Midnight navy', value: 'navy' },
            { label: 'SPM tangerine', value: 'tangerine' },
            { label: 'Tangerine ember', value: 'ember' },
          ],
          admin: { width: '33%', description: 'Top border colour of the index card.' },
        },
      ],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this index from the site.' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Profile',
          fields: [
            { name: 'purpose', type: 'textarea', required: true, admin: { description: 'One-sentence summary shown on cards and the page header.' } },
            { name: 'framework', type: 'textarea', required: true, admin: { description: '"What it measures" paragraph.' } },
            {
              type: 'row',
              fields: [
                { name: 'coverage', type: 'text', required: true, admin: { width: '50%', description: 'e.g. National, quarterly' } },
                { name: 'frequency', type: 'text', required: true, admin: { width: '50%' } },
              ],
            },
            {
              name: 'dimensions',
              type: 'array',
              labels: { singular: 'Dimension', plural: 'Dimensions' },
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'body', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Data',
          fields: [
            {
              name: 'latest',
              type: 'group',
              admin: { description: 'Latest headline reading. Leave blank if no release yet.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'period', type: 'text', admin: { width: '33%', description: 'e.g. 2024 Q4' } },
                    { name: 'value', type: 'number', admin: { width: '33%' } },
                    { name: 'change', type: 'text', admin: { width: '33%', description: 'e.g. +0.8' } },
                  ],
                },
              ],
            },
            {
              name: 'seriesNote',
              type: 'text',
              defaultValue: 'Illustrative series — not for citation',
              admin: { description: 'Status label shown on the chart. Clear it once the series is confirmed.' },
            },
            {
              name: 'series',
              type: 'array',
              labels: { singular: 'Data point', plural: 'Series' },
              admin: { description: 'Chronological order, oldest first. At least two points are needed to draw the chart.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'period', type: 'text', required: true, admin: { width: '50%', description: 'e.g. 2024 Q4 or 2024' } },
                    { name: 'value', type: 'number', required: true, admin: { width: '50%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Release & downloads',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'version', type: 'text', admin: { width: '50%', description: 'Series version quoted in citations, e.g. v1.0' } },
                { name: 'releaseDate', type: 'date', admin: { width: '50%', date: { pickerAppearance: 'dayOnly' } } },
              ],
            },
            {
              name: 'downloads',
              type: 'group',
              admin: { description: 'Upload a PDF to make it downloadable. Empty slots show as "Not yet available".' },
              fields: [
                download('methodology', 'Methodology document', 'Framework, indicators, weights and limitations.'),
                download('technicalData', 'Technical data file', 'Series values, sources and data vintage.'),
                download('releaseBriefing', 'Release briefing', 'Short briefing accompanying the latest release.'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
