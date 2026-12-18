import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

/** Refresh the case studies page after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/track-record/case-studies')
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

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'sector', 'period', 'location', 'published'],
    group: 'Track Record',
    description:
      'Case studies shown on /track-record/case-studies. State the limitation as well as the result, and name the client only with approval.',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, unique: true },
    {
      type: 'row',
      fields: [
        { name: 'sector', type: 'text', required: true, admin: { width: '50%', description: 'e.g. Public finance' } },
        { name: 'role', label: "SPM's role", type: 'text', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'period', type: 'text', required: true, admin: { width: '33%', description: 'e.g. 2025' } },
        { name: 'location', type: 'text', required: true, admin: { width: '33%' } },
        {
          name: 'client',
          type: 'text',
          required: true,
          defaultValue: 'Withheld — disclosure not approved',
          admin: { width: '34%' },
        },
      ],
    },
    { name: 'challenge', type: 'textarea', required: true },
    { name: 'approach', type: 'textarea', required: true },
    {
      name: 'outputs',
      type: 'array',
      minRows: 1,
      labels: { singular: 'Output', plural: 'Outputs' },
      fields: [{ name: 'item', type: 'text', required: true }],
      admin: { description: 'Deliverables, one per row.' },
    },
    { name: 'outcome', type: 'textarea', required: true, admin: { description: 'What changed, with evidence.' } },
    {
      name: 'limitations',
      type: 'textarea',
      required: true,
      admin: { description: 'What the case study cannot claim (attribution, data gaps, sustainability).' },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this case study from the site.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
