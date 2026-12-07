import type { GlobalConfig } from 'payload'

import { isJournalEditorOrAbove } from '@/access/roles'
import { placeholderGuardGlobalHook } from '@/hooks/placeholderGuard'
import { createGlobalRevalidateHook } from '@/hooks/revalidateContent'

export const JournalSettings: GlobalConfig = {
  slug: 'journal-settings',
  label: 'Journal Settings',
  admin: {
    group: 'Knowledge & Engagement',
    description:
      'Controls SPM-JARD operational status (Forthcoming vs Live), ISSN display, and external OJS links. ISSN only displays publicly when "ISSN Confirmed" is ticked.',
  },
  access: {
    read: () => true,
    update: isJournalEditorOrAbove,
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      label: 'Journal Operational Status',
      required: true,
      defaultValue: 'forthcoming',
      options: [
        { label: 'Forthcoming (show Status Notice instead of submit/archive links)', value: 'forthcoming' },
        { label: 'Live (OJS portal active)', value: 'live' },
      ],
    },
    {
      name: 'forthcomingNotice',
      type: 'textarea',
      label: 'Forthcoming Status Notice',
      defaultValue:
        'SPM Journal of Applied Research and Development (SPM-JARD) submission and archive portals are forthcoming. Verified publication details and submission links will be published here once confirmed.',
    },
    {
      name: 'officialTitle',
      type: 'text',
      label: 'Official Journal Title',
      defaultValue: 'SPM Journal of Applied Research and Development (SPM-JARD)',
    },
    {
      name: 'publisher',
      type: 'text',
      label: 'Publisher',
      defaultValue: 'SPM Professionals',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'issn',
          type: 'text',
          label: 'Print ISSN (Optional)',
          admin: { width: '33%' },
        },
        {
          name: 'eissn',
          type: 'text',
          label: 'Electronic eISSN (Optional)',
          admin: { width: '33%' },
        },
        {
          name: 'issnConfirmed',
          type: 'checkbox',
          label: 'ISSN Formally Assigned & Confirmed',
          defaultValue: false,
          admin: {
            width: '34%',
            description: 'ISSN/eISSN will ONLY render publicly when this box is ticked.',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'frequency',
          type: 'text',
          label: 'Publication Frequency',
          admin: { width: '33%' },
        },
        {
          name: 'language',
          type: 'text',
          label: 'Language',
          admin: { width: '33%' },
        },
        {
          name: 'accessModel',
          type: 'text',
          label: 'Access Model',
          admin: { width: '34%' },
        },
      ],
    },
    {
      name: 'contactEmail',
      type: 'email',
      label: 'Journal Editorial Contact Email',
    },
    {
      name: 'ojsUrl',
      type: 'text',
      label: 'OJS Portal URL',
      admin: {
        description: 'External Open Journal Systems (OJS) base URL for current issues & archives.',
      },
    },
    {
      name: 'submissionUrl',
      type: 'text',
      label: 'OJS Manuscript Submission URL',
    },
    {
      name: 'reviewerRegistrationUrl',
      type: 'text',
      label: 'OJS Reviewer Registration URL',
    },
  ],
  hooks: {
    beforeChange: [placeholderGuardGlobalHook],
    afterChange: [createGlobalRevalidateHook('global_journal-settings', true)],
  },
}
