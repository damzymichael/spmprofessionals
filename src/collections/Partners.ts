import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
} from 'payload'

/** The relationship types a partner can have. Hardcoded here; add an option to offer a new type. */
export const partnerRelationships = [
  { label: 'Institutional partner', value: 'institutional-partner' },
  { label: 'Research collaborator', value: 'research-collaborator' },
  { label: 'Consortium member', value: 'consortium-member' },
  { label: 'Technical partner', value: 'technical-partner' },
  { label: 'Client', value: 'client' },
  { label: 'Funder', value: 'funder' },
  { label: 'Event partner', value: 'event-partner' },
] as const

export type PartnerRelationship = (typeof partnerRelationships)[number]['value']

const ABOUT_MESSAGE = 'Required when "Show on About page" is ticked.'

/** Optional, unless the partner is shown on the About page. */
// Typed loosely so the same check fits the select, text and textarea fields.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const requiredForAbout = (value: unknown, { siblingData }: any): string | true =>
  siblingData?.showOnAbout && !(typeof value === 'string' ? value.trim() : value) ? ABOUT_MESSAGE : true

/** Refresh the pages that show partners after an edit in the admin. */
const revalidate = async () => {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/')
    revalidatePath('/about')
    revalidatePath('/track-record/partnerships')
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

export const Partners: CollectionConfig = {
  slug: 'partners',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'relationship', 'showOnHome', 'showOnAbout', 'published'],
    group: 'Track Record',
    description:
      'Partner organisations. "Show on home page" adds the logo to the scrolling strip; "Show on About page" adds a card to the About and Partnerships pages, which needs a relationship, description and period.',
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
          name: 'website',
          type: 'text',
          admin: { width: '50%', description: 'Optional, e.g. https://example.org' },
        },
      ],
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Transparent or white-background logo. WebP or PNG works best.' },
    },
    {
      name: 'relationship',
      type: 'select',
      options: [...partnerRelationships],
      validate: requiredForAbout,
      admin: { description: `The type of partnership. ${ABOUT_MESSAGE}` },
    },
    {
      name: 'description',
      label: 'Relationship description',
      type: 'textarea',
      validate: requiredForAbout,
      admin: { description: `One or two sentences on what the partnership covers. ${ABOUT_MESSAGE}` },
    },
    {
      name: 'period',
      label: 'Collaboration period',
      type: 'text',
      validate: requiredForAbout,
      admin: { description: `e.g. 2021 – present. ${ABOUT_MESSAGE}` },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick to hide this partner everywhere.' },
    },
    {
      name: 'showOnHome',
      label: 'Show on home page',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Adds the logo to the scrolling strip on the home page.' },
    },
    {
      name: 'showOnAbout',
      label: 'Show on About page',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Adds a card to the About and Partnerships pages. Fill in relationship, description and period.',
      },
    },
  ],
}
