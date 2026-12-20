import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

/** Refresh the About page after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/about')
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

export const Leadership: CollectionConfig = {
  slug: 'leadership',
  labels: { singular: 'Team member', plural: 'Leadership team' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'published'],
    group: 'About',
    description: 'Leadership team profiles on the About page, shown in the order they were added.',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'createdAt',
  hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, unique: true, admin: { width: '50%' } },
        {
          name: 'title',
          label: 'Job title',
          type: 'text',
          required: true,
          admin: { width: '50%', description: 'e.g. Head of Research' },
        },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Portrait headshot. It is cropped to a 4:5 frame, keeping the top of the image.' },
    },
    {
      name: 'linkedin',
      label: 'LinkedIn URL',
      type: 'text',
      admin: { description: 'Optional. The LinkedIn icon is hidden if empty.' },
    },
    {
      name: 'bio',
      type: 'textarea',
      required: true,
      admin: {
        rows: 14,
        description:
          'Separate paragraphs with a blank line. The first paragraph is always shown; the rest appear under "Read full bio".',
      },
    },
    {
      name: 'expertise',
      type: 'array',
      labels: { singular: 'Area', plural: 'Areas of expertise' },
      admin: { description: 'Short tags shown at the bottom of the card, e.g. Public finance.' },
      fields: [{ name: 'area', type: 'text', required: true }],
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this profile from the site.' },
    },
  ],
}
