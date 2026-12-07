import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import { PayloadRequest } from 'payload'

const collectionPrefixMap: Record<string, string> = {
  pages: '',
  services: '/services',
  insights: '/insight',
  posts: '/insight',
  publications: '/research',
  indices: '/research/indices',
  projects: '/track-record/projects',
  'case-studies': '/track-record/case-studies',
  'colloquium-editions': '/colloquium',
  'academy-programmes': '/academy',
}

type Props = {
  collection: string
  slug: string
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  const encodedSlug = encodeURIComponent(slug)
  const prefix = collectionPrefixMap[collection] ?? ''

  const encodedParams = new URLSearchParams({
    path: `${prefix}/${encodedSlug}`,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${encodedParams.toString()}`
}
