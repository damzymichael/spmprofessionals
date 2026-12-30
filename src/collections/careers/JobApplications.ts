import type { CollectionConfig, Field } from 'payload'

const signedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)

const submitted = (name: string, label: string, type: 'text' | 'textarea' = 'text'): Field =>
  ({ name, label, type, admin: { readOnly: true } }) as Field

/**
 * Applications sent through the website form. Created only by /api/careers/apply.
 * CVs are personal data and are emailed to HR, never stored in the public file library.
 */
export const JobApplications: CollectionConfig = {
  slug: 'job-applications',
  labels: { singular: 'Application', plural: 'Applications' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'position', 'preferredLocation', 'status', 'createdAt'],
    group: 'Careers',
    description: 'Applications sent through the website form. The CV is attached to the email in the HR inbox.',
  },
  access: { create: () => false, read: signedIn, update: signedIn, delete: signedIn },
  defaultSort: '-createdAt',
  fields: [
    submitted('position', 'Applied for'),
    submitted('preferredLocation', 'Preferred location'),
    submitted('name', 'Full name'),
    { name: 'email', type: 'text', index: true, admin: { readOnly: true } },
    submitted('telephone', 'Telephone'),
    submitted('link', 'LinkedIn or portfolio'),
    submitted('areaOfInterest', 'Area of interest'),
    submitted('message', 'About the applicant', 'textarea'),
    { name: 'files', label: 'Files sent to the HR inbox', type: 'text', hasMany: true, admin: { readOnly: true } },
    {
      name: 'vacancy',
      label: 'Job',
      type: 'relationship',
      relationTo: 'vacancies',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Shortlisted', value: 'shortlisted' },
        { label: 'Interview', value: 'interview' },
        { label: 'Hired', value: 'hired' },
        { label: 'Rejected', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'notes', label: 'Internal notes', type: 'textarea', admin: { position: 'sidebar' } },
  ],
}
