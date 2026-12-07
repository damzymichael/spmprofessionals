import type { Field } from 'payload'

export const blockMetaFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'hidden',
        type: 'checkbox',
        label: 'Hide this section',
        defaultValue: false,
        admin: {
          width: '33%',
          description: 'Temporarily hide without deleting.',
        },
      },
      {
        name: 'anchorId',
        type: 'text',
        label: 'Anchor ID (Optional)',
        admin: {
          width: '33%',
          description: 'Optional URL hash target (e.g. "overview").',
        },
      },
      {
        name: 'spacing',
        type: 'select',
        label: 'Section Spacing',
        defaultValue: 'md',
        options: [
          { label: 'None', value: 'none' },
          { label: 'Compact', value: 'sm' },
          { label: 'Standard', value: 'md' },
          { label: 'Spacious', value: 'lg' },
        ],
        admin: {
          width: '34%',
        },
      },
    ],
  },
]
