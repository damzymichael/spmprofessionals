import type { CollectionConfig } from 'payload'

/**
 * Downloadable files (PDFs) such as index methodology notes, technical data
 * files and release briefings. Stored on Cloudinary in production, on local
 * disk (/documents) in development.
 */
export const Documents: CollectionConfig = {
  slug: 'documents',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'filename', 'filesize', 'updatedAt'],
    group: 'Research',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    staticDir: 'documents',
    mimeTypes: ['application/pdf'],
  },
}
