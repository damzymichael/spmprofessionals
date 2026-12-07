import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'
import { cloudinaryAdapter, isCloudinaryConfigured } from '@/lib/cloudinaryAdapter'
import { isPublisherOrAdmin } from '@/access/roles'

import { Page, Post } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<Post | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | SPM Professionals` : 'SPM Professionals'
}

const generateURL: GenerateURL<Post | Page> = ({ doc }) => {
  const url = getServerSideURL()
  return doc?.slug ? `${url}/${doc.slug}` : url
}

const basePlugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'services', 'insights', 'publications', 'projects'] as never,
    overrides: {
      admin: {
        group: 'Settings',
      },
      access: {
        create: isPublisherOrAdmin,
        update: isPublisherOrAdmin,
        delete: isPublisherOrAdmin,
      },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'Source path (e.g. /old-page). Changes apply immediately on next request.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['pages', 'categories'],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      admin: {
        group: 'Forms',
      },
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
    },
    formSubmissionOverrides: {
      admin: {
        group: 'Forms',
      },
      access: {
        read: isPublisherOrAdmin,
        update: isPublisherOrAdmin,
        delete: isPublisherOrAdmin,
      },
    },
  }),
  searchPlugin({
    collections: [
      'pages',
      'services',
      'insights',
      'publications',
      'indices',
      'projects',
      'case-studies',
      'colloquium-editions',
      'academy-programmes',
    ] as never,
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      admin: {
        group: 'Settings',
      },
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]

if (isCloudinaryConfigured()) {
  basePlugins.push(
    cloudStoragePlugin({
      collections: {
        media: {
          adapter: cloudinaryAdapter({
            cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
            apiKey: process.env.CLOUDINARY_API_KEY || '',
            apiSecret: process.env.CLOUDINARY_API_SECRET || '',
            folder: process.env.CLOUDINARY_FOLDER || 'spm-professionals',
          }),
          disableLocalStorage: true,
        },
      },
    }),
  )
}

export const plugins: Plugin[] = basePlugins
