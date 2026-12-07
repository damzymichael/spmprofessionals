import type { GlobalConfig } from 'payload'

import { isAdministrator } from '@/access/roles'

export const EnquiryRouting: GlobalConfig = {
  slug: 'enquiry-routing',
  label: 'Enquiry Routing',
  admin: {
    group: 'Site',
    description:
      'Configure which email address(es) receive contact form submissions for each enquiry type.',
  },
  access: {
    read: isAdministrator,
    update: isAdministrator,
  },
  fields: [
    {
      name: 'defaultRecipients',
      type: 'text',
      label: 'Default Fallback Recipient Email(s)',
      admin: {
        description: 'Comma-separated email addresses used if a specific enquiry type has no route.',
      },
    },
    {
      name: 'routes',
      type: 'array',
      label: 'Routing Rules by Enquiry Type',
      fields: [
        {
          name: 'enquiryType',
          type: 'select',
          required: true,
          options: [
            { label: 'Consulting and advisory', value: 'consulting' },
            { label: 'Research collaboration', value: 'research' },
            { label: 'Training and capacity building', value: 'training' },
            { label: 'Monitoring and evaluation', value: 'me' },
            { label: 'Journal and manuscript enquiries', value: 'journal' },
            { label: 'Media enquiries', value: 'media' },
            { label: 'Partnership enquiries', value: 'partnership' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'recipients',
          type: 'text',
          required: true,
          label: 'Recipient Email(s)',
          admin: {
            description: 'One or more email addresses, separated by commas.',
          },
        },
      ],
    },
  ],
}
