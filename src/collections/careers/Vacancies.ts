import type { CollectionConfig } from 'payload'

import { employmentTypes, workModes } from '../../content/careerOptions'
import { slugify } from '../research/revalidate'
import { careersHooks } from './revalidate'

const isGoogleForm = (value: string) => {
  try {
    const { protocol, hostname, pathname } = new URL(value)
    return protocol === 'https:' && (hostname === 'forms.gle' || (hostname === 'docs.google.com' && pathname.startsWith('/forms/')))
  } catch {
    return false
  }
}

const options = (values: readonly string[]) => values.map((v) => ({ label: v, value: v }))

export const Vacancies: CollectionConfig = {
  slug: 'vacancies',
  labels: { singular: 'Job', plural: 'Jobs' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'employmentType', 'deadline', 'published'],
    group: 'Careers',
    description:
      'Jobs on the careers page. A job closes by itself after its deadline. To take one down sooner, untick "Published".',
  },
  access: {
    // Unpublished jobs are only visible to signed-in admins.
    read: ({ req }) => (req.user ? true : { published: { equals: true } }),
  },
  defaultSort: '-createdAt',
  hooks: careersHooks,
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { description: 'Web address of the job. Filled in from the title if left empty; must be different for every job.' },
      hooks: {
        beforeValidate: [
          ({ value, data, originalDoc }) => {
            const source = value || originalDoc?.slug || data?.title
            return source ? slugify(source) : value
          },
        ],
      },
    },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'relationship', relationTo: 'job-categories', required: true, admin: { width: '50%' } },
        {
          name: 'employmentType',
          type: 'select',
          required: true,
          defaultValue: 'Full-time',
          options: options(employmentTypes),
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'locations',
          type: 'text',
          hasMany: true,
          required: true,
          admin: {
            width: '50%',
            description: 'Type a location and press Enter. With more than one, applicants choose the one they prefer.',
          },
        },
        {
          name: 'workMode',
          type: 'select',
          required: true,
          defaultValue: 'On-site',
          options: options(workModes),
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'salaryMin',
          label: 'Remuneration per year (₦)',
          type: 'number',
          min: 0,
          admin: { width: '50%', description: 'Yearly amount, or the lowest amount of a range. Leave empty to hide it.' },
        },
        {
          name: 'salaryMax',
          label: 'Up to (₦, optional)',
          type: 'number',
          min: 0,
          validate: (value: number | null | undefined, { siblingData }: { siblingData: { salaryMin?: number | null } }) => {
            if (value == null) return true
            if (siblingData?.salaryMin == null) return 'Fill in the lowest amount first.'
            return value >= siblingData.salaryMin || 'This must not be lower than the first amount.'
          },
          admin: { width: '50%', description: 'Highest amount, if the pay is a range.' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'department', type: 'text', admin: { width: '33%' } },
        { name: 'startDate', type: 'text', admin: { width: '33%', description: 'e.g. Immediate or February 2027' } },
        { name: 'reportsTo', type: 'text', admin: { width: '34%' } },
      ],
    },
    { name: 'summary', type: 'textarea', required: true, admin: { description: 'One or two sentences shown in the list of jobs.' } },
    {
      name: 'description',
      label: 'About the role',
      type: 'textarea',
      required: true,
      admin: { rows: 6, description: 'Leave an empty line between paragraphs.' },
    },
    {
      name: 'responsibilities',
      type: 'textarea',
      admin: { rows: 6, description: 'One per line. Each line becomes a bullet point.' },
    },
    { name: 'requirements', type: 'textarea', admin: { rows: 6, description: 'One per line.' } },
    { name: 'desirable', type: 'textarea', admin: { rows: 4, description: 'Nice to have. One per line.' } },
    {
      name: 'applicationMethod',
      label: 'How do people apply?',
      type: 'radio',
      required: true,
      defaultValue: 'website',
      options: [
        { label: 'Form on this website', value: 'website' },
        { label: 'Google Form', value: 'google-form' },
      ],
      admin: {
        description:
          'Google Form applications go to Google only: they are not listed under Applications and get no confirmation email from this website.',
      },
    },
    {
      name: 'googleFormUrl',
      label: 'Google Form link',
      type: 'text',
      validate: (value: string | null | undefined, { siblingData }: { siblingData: { applicationMethod?: string } }) =>
        siblingData?.applicationMethod !== 'google-form' ||
        isGoogleForm(value ?? '') ||
        'Paste the full link to the form, starting with https://docs.google.com/forms/ or https://forms.gle/.',
      admin: { condition: (_, siblingData) => siblingData?.applicationMethod === 'google-form' },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Tick to show this job on the site.' },
    },
    {
      name: 'announce',
      label: 'Announce on home page',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Shows the job in the moving message at the bottom of the home page while it is open.' },
    },
    {
      name: 'deadline',
      label: 'Application deadline',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMMM yyyy' },
        description: 'Last day to apply (Nigerian time). Leave empty for "Open until filled".',
      },
    },
  ],
}
