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

const { afterChange: revalidateCaseStudy, afterDelete: revalidateCaseStudyDelete } =
  createCollectionRevalidateHooks({
    paths: (doc) => [
      '/track-record',
      '/track-record/case-studies',
      doc?.slug ? `/track-record/case-studies/${doc.slug}` : '/track-record/case-studies',
    ],
    tags: () => ['collection_case-studies'],
  })

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  trash: true,
  admin: {
    group: 'Track Record',
    useAsTitle: 'title',
    defaultColumns: ['title', 'sector', 'clientApproval', '_status', 'updatedAt'],
    description:
      'Structured case studies explaining challenge, context, methods, outputs, outcome evidence, and limitations.',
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
        { name: 'sector', type: 'text', admin: { width: '50%' } },
        {
          name: 'relatedProject',
          type: 'relationship',
          relationTo: 'projects' as never,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'clientApproval',
      type: 'checkbox',
      label: 'Client / Partner Approval Confirmed',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Confirm permission before naming client or disclosing identifying details.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Case Study Content',
          fields: [
            { name: 'challenge', type: 'textarea', required: true, label: 'The Challenge' },
            { name: 'context', type: 'textarea', label: 'Context' },
            { name: 'objectives', type: 'textarea', label: 'Objectives' },
            { name: 'scope', type: 'textarea', label: 'Scope' },
            { name: 'methods', type: 'textarea', label: 'Approach & Methodology' },
            { name: 'spmRole', type: 'textarea', label: 'SPM’s Role' },
            { name: 'activities', type: 'textarea', label: 'Key Activities' },
            { name: 'deliverables', type: 'textarea', label: 'Deliverables' },
            { name: 'outcomes', type: 'textarea', label: 'Outcomes & Supporting Evidence' },
            { name: 'evidence', type: 'textarea', label: 'Evidence Basis' },
            { name: 'lessons', type: 'textarea', label: 'Lessons Learned' },
            { name: 'limitations', type: 'textarea', label: 'Limitations & Caveats' },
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
    afterChange: [revalidateCaseStudy, auditAfterChange],
    afterDelete: [revalidateCaseStudyDelete, auditAfterDelete],
  },
  versions: {
    drafts: { autosave: { interval: 100 }, schedulePublish: true },
    maxPerDoc: 50,
  },
}
