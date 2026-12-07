import type { CollectionConfig } from 'payload'
import { ValidationError } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { isContentCreatorOrAbove, isEditorOrAbove } from '../access/roles'
import { auditAfterChange, auditAfterDelete } from '../hooks/auditLogHook'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  admin: {
    group: 'Media',
    defaultColumns: ['filename', 'alt', 'mimeType', 'filesize', 'updatedAt'],
    description:
      'Images, PDFs, datasets, and hero videos (stored on Cloudinary in production). Keep images under 5 MB; hero videos should be silent, looping MP4/WebM (10–15s, 1080p or lower, ideally under 5 MB; up to 50 MB via direct upload).',
  },
  access: {
    create: isContentCreatorOrAbove,
    delete: isEditorOrAbove,
    read: anyone,
    update: isContentCreatorOrAbove,
  },
  fields: [
    {
      name: 'isDecorative',
      type: 'checkbox',
      label: 'Decorative image only (no alt text needed)',
      defaultValue: false,
      admin: {
        description:
          'Tick ONLY for purely decorative visuals. Informative images MUST have descriptive alt text for screen readers.',
      },
    },
    {
      name: 'alt',
      type: 'text',
      label: 'Alternative Text (Alt)',
      admin: {
        description:
          'Required for all informative images. Describe what the image shows for visitors using screen readers.',
        condition: (_, siblingData) => !siblingData?.isDecorative,
      },
    },
    {
      name: 'credit',
      type: 'text',
      label: 'Credit / Attribution',
      admin: {
        description: 'Photographer, illustrator, or source credit where required.',
      },
    },
    {
      name: 'caption',
      type: 'richText',
      label: 'Caption',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    {
      name: 'transcript',
      type: 'textarea',
      label: 'Transcript / Audio Description',
      admin: {
        description: 'For video or audio interviews/media: provide a text transcript for accessibility.',
      },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        const mimeType = String(data.mimeType || '')
        const isImage = mimeType.startsWith('image/')
        if (isImage && !data.isDecorative && (!data.alt || !String(data.alt).trim())) {
          throw new ValidationError({
            errors: [
              {
                message:
                  'Alternative Text (Alt) is required for informative images. Either enter descriptive alt text or tick "Decorative image only".',
                path: 'alt',
              },
            ],
          })
        }
        return data
      },
    ],
    afterChange: [auditAfterChange],
    afterDelete: [auditAfterDelete],
  },
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    mimeTypes: [
      'image/*',
      'video/mp4',
      'video/webm',
      'video/ogg',
      'application/pdf',
      'text/csv',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/zip',
    ],
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}
