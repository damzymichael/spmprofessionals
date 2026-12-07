import type { GlobalConfig } from 'payload'

import { isPublisherOrAdmin } from '@/access/roles'
import { link } from '@/fields/link'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header & Menu',
  admin: {
    group: 'Site',
    description:
      'Controls the primary navigation bar (max 2 levels), dropdown items, Contact button, and search toggle.',
  },
  access: {
    read: () => true,
    update: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      label: 'Navigation Items',
      maxRows: 9,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
        description:
          'Primary menu items in display order. Add children to create a dropdown (e.g. Knowledge & Engagement -> SPM Journal, Paul Alaje Colloquium, SPM-Academy).',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'hidden',
              type: 'checkbox',
              label: 'Hide from menu',
              defaultValue: false,
              admin: { width: '25%', style: { alignSelf: 'flex-end' } },
            },
            {
              name: 'hasLink',
              type: 'checkbox',
              label: 'Item is clickable link',
              defaultValue: true,
              admin: { width: '25%', style: { alignSelf: 'flex-end' } },
            },
          ],
        },
        link({
          appearances: false,
          disableLabel: true,
          overrides: {
            admin: {
              condition: (_, siblingData) => Boolean(siblingData?.hasLink),
            },
          },
        }),
        {
          name: 'children',
          type: 'array',
          label: 'Dropdown Children (Level 2)',
          admin: {
            initCollapsed: true,
            description: 'Optional dropdown links under this menu item.',
          },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                  admin: { width: '70%' },
                },
                {
                  name: 'hidden',
                  type: 'checkbox',
                  label: 'Hide',
                  defaultValue: false,
                  admin: { width: '30%', style: { alignSelf: 'flex-end' } },
                },
              ],
            },
            link({
              appearances: false,
              disableLabel: true,
            }),
          ],
        },
      ],
    },
    link({
      appearances: false,
      overrides: {
        name: 'contactButton',
        label: 'Persistent Contact Button',
        admin: {
          description: 'Primary Contact button shown in the top-right of the header.',
        },
      },
    }),
    {
      name: 'showSearch',
      type: 'checkbox',
      label: 'Show Search Icon in Header',
      defaultValue: true,
    },
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_header', true)],
  },
}
