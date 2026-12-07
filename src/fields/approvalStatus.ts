import type { Field } from 'payload'

export const approvalStatusFields: Field[] = [
  {
    name: 'approvalStatus',
    type: 'select',
    label: 'Approval Status',
    defaultValue: 'draft',
    options: [
      { label: 'Draft', value: 'draft' },
      { label: 'In review', value: 'in-review' },
      { label: 'Approved', value: 'approved' },
    ],
    admin: {
      position: 'sidebar',
      description: 'Internal editorial sign-off status: Draft -> In review -> Approved.',
    },
  },
  {
    name: 'lastEditedBy',
    type: 'relationship',
    relationTo: 'users',
    label: 'Last Edited By',
    admin: {
      position: 'sidebar',
      readOnly: true,
      description: 'Automatically recorded when a staff member saves changes.',
    },
  },
  {
    name: 'createdBy',
    type: 'relationship',
    relationTo: 'users',
    label: 'Created By',
    admin: {
      position: 'sidebar',
      readOnly: true,
    },
  },
]
