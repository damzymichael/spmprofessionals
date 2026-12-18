import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

/** Refresh the pages that list projects after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/')
    revalidatePath('/track-record/projects')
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

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'sector', 'status', 'period', 'featuredOrder', 'published'],
    group: 'Track Record',
    description:
      'Project records shown on /track-record/projects. Projects with a home page position also appear on the home page.',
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
        {
          name: 'sector',
          type: 'text',
          required: true,
          admin: { width: '50%', description: 'Used for the sector filter, e.g. Public finance.' },
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'ongoing',
          options: [
            { label: 'Ongoing', value: 'ongoing' },
            { label: 'Completed', value: 'completed' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      admin: { description: "SPM's role on the assignment." },
    },
    {
      type: 'row',
      fields: [
        { name: 'period', type: 'text', required: true, admin: { width: '50%', description: 'e.g. 2025–2026' } },
        { name: 'location', type: 'text', required: true, admin: { width: '50%' } },
      ],
    },
    {
      name: 'client',
      type: 'text',
      required: true,
      defaultValue: 'Client withheld — disclosure not approved',
      admin: { description: 'Name the client only if they have approved disclosure.' },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this project from the site.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'List order on the projects page. Lower numbers appear first.' },
    },
    {
      name: 'featuredOrder',
      label: 'Home page position',
      type: 'number',
      min: 1,
      max: 3,
      admin: {
        position: 'sidebar',
        description: '1–3 to feature on the home page (left to right). Leave empty to not feature.',
      },
    },
  ],
}
