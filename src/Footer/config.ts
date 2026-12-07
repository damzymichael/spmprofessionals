import type { GlobalConfig } from 'payload'

import { isPublisherOrAdmin } from '@/access/roles'
import { link } from '@/fields/link'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: {
    group: 'Site',
    description:
      'Controls footer link columns, legal links, and the footer newsletter signup blurb.',
  },
  access: {
    read: () => true,
    update: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'columns',
      type: 'array',
      label: 'Link Columns',
      maxRows: 4,
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'heading',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          fields: [
            link({
              appearances: false,
            }),
            {
              name: 'hidden',
              type: 'checkbox',
              label: 'Hide link',
              defaultValue: false,
            },
          ],
        },
      ],
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Legal & Utility Links',
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'hidden',
          type: 'checkbox',
          label: 'Hide link',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'showNewsletterSignup',
      type: 'checkbox',
      label: 'Show Newsletter Signup in Footer',
      defaultValue: true,
    },
    {
      name: 'newsletterHeading',
      type: 'text',
      label: 'Newsletter Heading',
      defaultValue: 'SPM Newsletter',
    },
    {
      name: 'newsletterBlurb',
      type: 'textarea',
      label: 'Newsletter Blurb',
      defaultValue:
        'Stay informed about SPM research, economic intelligence, policy analysis, journal publications, events and institutional updates. Subscribe to receive selected updates from SPM Professionals. You can unsubscribe at any time.',
    },
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_footer', true)],
  },
}
