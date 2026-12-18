import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionConfig } from 'payload'

/** Refresh the pages that show testimonials after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/')
    revalidatePath('/track-record')
    revalidatePath('/track-record/testimonials')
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

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'organisation', 'showOnHome', 'published'],
    group: 'Track Record',
    description:
      'Client testimonials shown on /track-record/testimonials. Up to three marked "Show on home page" also appear on the home page. Publish only with permission.',
  },
  access: {
    read: () => true,
  },
  defaultSort: 'order',
  hooks: { afterChange: [afterChange], afterDelete: [afterDelete] },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      required: true,
      admin: { description: 'The approved testimonial text, without quotation marks.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        {
          name: 'role',
          type: 'text',
          required: true,
          admin: { width: '50%', description: 'Position, e.g. General Manager' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'organisation',
          type: 'text',
          admin: { width: '50%', description: 'Optional. Shown after the role.' },
        },
        {
          name: 'rating',
          type: 'number',
          min: 1,
          max: 5,
          defaultValue: 5,
          admin: { width: '50%', description: 'Stars shown (1–5). Leave empty to hide the stars.' },
        },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional square headshot. Initials are shown if empty.' },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this testimonial from the site.' },
    },
    {
      name: 'showOnHome',
      label: 'Show on home page',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'The first three (by order) appear on the home page.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
