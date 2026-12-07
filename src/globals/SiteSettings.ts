import type { GlobalConfig } from 'payload'

import { isAdministrator, isPublisherOrAdmin } from '@/access/roles'
import { link } from '@/fields/link'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Site',
    description:
      'Organisation name, logos, official contact details, social links, and copyright text. Empty contact fields are automatically hidden on the public website.',
  },
  access: {
    read: () => true,
    update: isPublisherOrAdmin,
  },
  fields: [
    {
      name: 'orgName',
      type: 'text',
      label: 'Organisation Name',
      defaultValue: 'SPM Professionals',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      defaultValue: 'Research. Intelligence. Policy. Impact.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'logoLight',
          type: 'upload',
          relationTo: 'media',
          label: 'Logo (for light backgrounds)',
          admin: { width: '50%' },
        },
        {
          name: 'logoDark',
          type: 'upload',
          relationTo: 'media',
          label: 'Logo (for dark hero / footer)',
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Official Contact Details (Leave blank if unconfirmed — blank fields stay hidden)',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'officialEmail',
              type: 'email',
              label: 'Official Email',
              admin: { width: '50%' },
            },
            {
              name: 'officialPhone',
              type: 'text',
              label: 'Official Telephone',
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'officeAddress',
          type: 'textarea',
          label: 'Office Address',
        },
        {
          name: 'businessHours',
          type: 'text',
          label: 'Business Hours',
          admin: {
            description: 'Example: Monday – Friday, 08:30 – 17:00 WAT',
          },
        },
        {
          name: 'mapEmbedUrl',
          type: 'text',
          label: 'Map Embed URL (Optional)',
          admin: {
            description: 'Verified Google Maps or OpenStreetMap embed URL. Leave blank to hide the map.',
          },
        },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Social Media Links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'X (Twitter)', value: 'x' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'footerText',
      type: 'textarea',
      label: 'Footer Organisation Description',
      defaultValue:
        'SPM Professionals is a multidisciplinary research, advisory and development organisation providing economic intelligence, applied research, policy advisory and capacity-development solutions. We work to support informed decisions, stronger institutions and sustainable outcomes.',
    },
    {
      name: 'copyrightText',
      type: 'text',
      label: 'Copyright Text',
      defaultValue: '© {{year}} SPM Professionals. All rights reserved.',
      admin: {
        description: 'Use {{year}} to automatically insert the current year.',
      },
    },
    {
      name: 'defaultSeoImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Default Social Sharing Image (OG)',
    },
    link({
      appearances: false,
      overrides: {
        name: 'privacyNoticeLink',
        label: 'Privacy Notice Link',
      },
    }),
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_site-settings', true)],
  },
}
