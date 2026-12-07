import type { GlobalConfig } from 'payload'

import { isPublisherOrAdmin } from '@/access/roles'
import { link } from '@/fields/link'
import { spmBlocks } from '@/blocks/spm/configs'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    group: 'Site',
    description:
      'Controls the homepage hero (headline, supporting copy, buttons, looping video & poster image) and the ordered, reorderable modules below it.',
  },
  access: {
    read: () => true,
    update: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero Section',
      fields: [
        {
          name: 'headline',
          type: 'text',
          required: true,
          defaultValue: 'Research. Intelligence. Policy. Impact.',
        },
        {
          name: 'supportingCopy',
          type: 'textarea',
          required: true,
          defaultValue:
            'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes. We combine analytical expertise, practical experience and multidisciplinary perspectives to help organisations respond to complex economic, social and institutional challenges.',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'video',
              type: 'upload',
              relationTo: 'media',
              label: 'Background Hero Video (MP4/WebM)',
              admin: {
                width: '50%',
                description:
                  'Silent, looping video, ~10–15 seconds, 1080p or lower, MP4 (H.264) or WebM, ideally a few MB. Always add a poster image below.',
              },
            },
            {
              name: 'posterImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Hero Poster Image (Fallback)',
              admin: {
                width: '50%',
                description:
                  'Shown immediately while video loads, on mobile/slow connections, or when reduced motion is enabled.',
              },
            },
          ],
        },
        link({
          appearances: ['primary', 'secondary'],
          overrides: {
            name: 'primaryCta',
            label: 'Primary Button',
          },
        }),
        link({
          appearances: ['secondary', 'primary'],
          overrides: {
            name: 'secondaryCta',
            label: 'Secondary Button',
          },
        }),
      ],
    },
    {
      name: 'modules',
      type: 'blocks',
      label: 'Homepage Modules (Reorderable)',
      blocks: spmBlocks,
      admin: {
        initCollapsed: true,
        description:
          'Add, reorder, or hide homepage sections. Modules connected to empty collections (such as unverified stats or unconsented testimonials) automatically hide themselves.',
      },
    },
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_homepage', false)],
  },
}
