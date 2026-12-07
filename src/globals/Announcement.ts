import type { GlobalConfig } from 'payload'

import { isPublisherOrAdmin } from '@/access/roles'
import { link } from '@/fields/link'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const Announcement: GlobalConfig = {
  slug: 'announcement',
  label: 'Announcement Bar',
  admin: {
    group: 'Site',
    description:
      'Optional top-of-site banner for calls for papers, upcoming Colloquium editions, or important notices.',
  },
  access: {
    read: () => true,
    update: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      label: 'Show Announcement Bar',
      defaultValue: false,
    },
    {
      name: 'text',
      type: 'text',
      label: 'Announcement Text',
    },
    link({
      appearances: false,
      overrides: {
        name: 'link',
        label: 'Optional Link',
        required: false,
      },
    }),
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          type: 'date',
          label: 'Start Date (Optional)',
          admin: { width: '50%' },
        },
        {
          name: 'endDate',
          type: 'date',
          label: 'End Date (Optional)',
          admin: { width: '50%' },
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_announcement', true)],
  },
}
