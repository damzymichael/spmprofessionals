import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import {
  contributorOwnOrEditorAbove,
  enforcePublishPermission,
  isContentCreatorOrAbove,
  isPublisherOrAdmin,
  publishedOrStaff,
} from '@/access/roles'
import { approvalStatusFields } from '@/fields/approvalStatus'
import { auditAfterChange, auditAfterDelete } from '@/hooks/auditLogHook'
import { placeholderGuardCollectionHook } from '@/hooks/placeholderGuard'
import { populateLastEditedBy } from '@/hooks/populateLastEditedBy'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { createCollectionRevalidateHooks } from '@/hooks/revalidateContent'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

const { afterChange: revalidateProject, afterDelete: revalidateProjectDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => [
      '/track-record',
      '/track-record/projects',
      '/research/projects',
      doc?.slug ? `/track-record/projects/${doc.slug}` : '/track-record/projects',
    ],
    tags: () => ['collection_projects'],
  })

export const Projects: CollectionConfig = {
  slug: 'projects',
  trash: true,
  admin: {
    group: 'Track Record',
    useAsTitle: 'title',
    defaultColumns: ['title', 'sector', 'status', 'confidentiality', '_status'],
    description:
      'Public-facing and anonymised project records. Use Confidentiality = Anonymised to hide identifying client details, or Hidden to keep internal.',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'projects' as never,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'projects' as never,
        req,
      }),
  },
  access: {
    create: isContentCreatorOrAbove,
    update: contributorOwnOrEditorAbove,
    delete: isPublisherOrAdmin,
    read: publishedOrStaff(['administrator', 'publisher', 'editor', 'contributor']),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'sector', type: 'text', required: true, index: true, admin: { width: '33%' } },
        { name: 'countryLocation', type: 'text', label: 'Country / Location', index: true, admin: { width: '33%' } },
        { name: 'period', type: 'text', label: 'Implementation Period', admin: { width: '34%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'completed',
          index: true,
          options: [
            { label: 'Completed', value: 'completed' },
            { label: 'Ongoing', value: 'ongoing' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'confidentiality',
          type: 'select',
          required: true,
          defaultValue: 'public',
          options: [
            { label: 'Public (Approved disclosure)', value: 'public' },
            { label: 'Anonymised (Hide client/identifying details)', value: 'anonymised' },
            { label: 'Hidden (Internal only)', value: 'hidden' },
          ],
          admin: { width: '34%' },
        },
        {
          name: 'fundedProject',
          type: 'checkbox',
          label: 'Show under Research -> Funded Projects',
          defaultValue: false,
          admin: { width: '33%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Project Details',
          fields: [
            { name: 'spmRole', type: 'text', label: 'SPM Role' },
            { name: 'summary', type: 'textarea', required: true, label: 'Short Summary' },
            { name: 'objectives', type: 'textarea', label: 'Objectives' },
            { name: 'methods', type: 'textarea', label: 'Methods & Approach' },
            { name: 'outputs', type: 'textarea', label: 'Outputs & Deliverables' },
            { name: 'outcomes', type: 'textarea', label: 'Outcomes & Evidence' },
            {
              name: 'clientFunderDisclosure',
              type: 'text',
              label: 'Client / Funder (Only if disclosure is approved)',
            },
            {
              name: 'evidenceReference',
              type: 'text',
              label: 'Internal Evidence Reference (Not shown publicly)',
              admin: {
                description: 'Internal note pointing to contract, sign-off, or permission record.',
              },
            },
            {
              name: 'relatedPublications',
              type: 'relationship',
              relationTo: 'publications' as never,
              hasMany: true,
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    ...approvalStatusFields,
    slugField(),
  ],
  hooks: {
    beforeChange: [
      populatePublishedAt,
      populateLastEditedBy,
      enforcePublishPermission(),
      placeholderGuardCollectionHook,
    ],
    afterChange: [revalidateProject, auditAfterChange],
    afterDelete: [revalidateProjectDelete, auditAfterDelete],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
