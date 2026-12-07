import type { Block } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'
import { blockMetaFields } from '@/blocks/sharedFields'
import { FormBlock } from '@/blocks/Form/config'

const richTextEditor = lexicalEditor({
  features: ({ rootFeatures }) => [
    ...rootFeatures,
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    HorizontalRuleFeature(),
  ],
})

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero Banner', plural: 'Hero Banners' },
  fields: [
    ...blockMetaFields,
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Dark Institutional Navy', value: 'dark' },
        { label: 'Light Porcelain Slate', value: 'light' },
      ],
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow / Section Label (Optional)',
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'supportingCopy',
      type: 'textarea',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    link({
      appearances: ['primary', 'secondary'],
      overrides: { name: 'primaryCta', label: 'Primary Button (Optional)', required: false },
    }),
    link({
      appearances: ['secondary', 'text'],
      overrides: { name: 'secondaryCta', label: 'Secondary Button (Optional)', required: false },
    }),
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Rich Text', plural: 'Rich Text Sections' },
  fields: [
    ...blockMetaFields,
    {
      name: 'surface',
      type: 'select',
      defaultValue: 'white',
      options: [
        { label: 'White', value: 'white' },
        { label: 'Porcelain Slate (Tint)', value: 'slate' },
      ],
    },
    {
      name: 'narrow',
      type: 'checkbox',
      label: 'Narrow editorial column (recommended for reading)',
      defaultValue: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section Heading (Optional)',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: richTextEditor,
    },
  ],
}

export const ImageTextBlock: Block = {
  slug: 'imageText',
  labels: { singular: 'Image + Text', plural: 'Image + Text Sections' },
  fields: [
    ...blockMetaFields,
    {
      name: 'surface',
      type: 'select',
      defaultValue: 'white',
      options: [
        { label: 'White', value: 'white' },
        { label: 'Porcelain Slate (Tint)', value: 'slate' },
      ],
    },
    {
      name: 'mediaPosition',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Image on Right', value: 'right' },
        { label: 'Image on Left', value: 'left' },
      ],
    },
    {
      name: 'heading',
      type: 'text',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: richTextEditor,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    link({
      appearances: ['primary', 'secondary', 'text'],
      overrides: { name: 'cta', label: 'Optional Button / Link', required: false },
    }),
  ],
}

export const CardGridBlock: Block = {
  slug: 'cardGrid',
  labels: { singular: 'Card Grid', plural: 'Card Grids' },
  fields: [
    ...blockMetaFields,
    {
      name: 'surface',
      type: 'select',
      defaultValue: 'white',
      options: [
        { label: 'White', value: 'white' },
        { label: 'Porcelain Slate (Tint)', value: 'slate' },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: [
        { label: '2 Columns', value: '2' },
        { label: '3 Columns', value: '3' },
        { label: '4 Columns', value: '4' },
      ],
    },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'cards',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'badge', type: 'text', label: 'Eyebrow / Tag (Optional)' },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        link({
          appearances: ['text', 'primary', 'secondary'],
          overrides: { name: 'link', label: 'Card Link (Optional)', required: false },
        }),
      ],
    },
  ],
}

export const CollectionFeedBlock: Block = {
  slug: 'collectionFeed',
  labels: { singular: 'Collection Feed', plural: 'Collection Feeds' },
  fields: [
    ...blockMetaFields,
    {
      name: 'surface',
      type: 'select',
      defaultValue: 'white',
      options: [
        { label: 'White', value: 'white' },
        { label: 'Porcelain Slate (Tint)', value: 'slate' },
      ],
    },
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'collection',
      type: 'select',
      required: true,
      defaultValue: 'services',
      options: [
        { label: 'Services', value: 'services' },
        { label: 'Insights', value: 'insights' },
        { label: 'Publications (Research)', value: 'publications' },
        { label: 'Projects (Track Record)', value: 'projects' },
        { label: 'Case Studies', value: 'case-studies' },
        { label: 'People', value: 'people' },
        { label: 'Partners', value: 'partners' },
        { label: 'Testimonials', value: 'testimonials' },
        { label: 'Colloquium Editions', value: 'colloquium-editions' },
        { label: 'Academy Programmes', value: 'academy-programmes' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'layout',
          type: 'select',
          defaultValue: 'grid',
          options: [
            { label: 'Grid', value: 'grid' },
            { label: 'List', value: 'list' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'limit',
          type: 'number',
          defaultValue: 6,
          min: 1,
          max: 24,
          admin: { width: '33%' },
        },
        {
          name: 'featuredOnly',
          type: 'checkbox',
          label: 'Featured items only',
          defaultValue: false,
          admin: { width: '34%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      name: 'filterValue',
      type: 'text',
      label: 'Optional Filter (e.g. category slug or type)',
    },
    link({
      appearances: ['secondary', 'text'],
      overrides: { name: 'viewAllLink', label: '"View All" Link (Optional)', required: false },
    }),
  ],
}

export const CallToActionBandBlock: Block = {
  slug: 'ctaBand',
  labels: { singular: 'Call To Action Band', plural: 'Call To Action Bands' },
  fields: [
    ...blockMetaFields,
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'slate',
      options: [
        { label: 'Porcelain Slate (Light)', value: 'slate' },
        { label: 'Tangerine Glow (Accent)', value: 'glow' },
      ],
    },
    { name: 'heading', type: 'text', required: true },
    { name: 'copy', type: 'textarea' },
    link({
      appearances: ['primary', 'secondary'],
      overrides: { name: 'primaryCta', label: 'Primary Button' },
    }),
    link({
      appearances: ['secondary', 'text'],
      overrides: { name: 'secondaryCta', label: 'Secondary Button (Optional)', required: false },
    }),
  ],
}

export const StatsStripBlock: Block = {
  slug: 'statsStrip',
  labels: { singular: 'Stats Strip (Verified Only)', plural: 'Stats Strips' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 8,
      admin: {
        description:
          'Automatically pulls ONLY Impact Indicators marked "Verified". Hides the entire section if none are verified.',
      },
    },
  ],
}

export const LogoStripBlock: Block = {
  slug: 'logoStrip',
  labels: { singular: 'Logo Strip (Consented Partners)', plural: 'Logo Strips' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 12,
      min: 1,
      max: 24,
      admin: {
        description:
          'Automatically pulls ONLY Partners with "Permission Confirmed" ticked. Hides if none exist.',
      },
    },
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  labels: { singular: 'Testimonials (Consented Only)', plural: 'Testimonials Sections' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 3,
      min: 1,
      max: 12,
      admin: {
        description:
          'Automatically pulls ONLY Testimonials with "Consent Confirmed" ticked and not past their review-by date. Hides if none exist.',
      },
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ Accordion', plural: 'FAQ Accordions' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text', defaultValue: 'Frequently Asked Questions' },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText', required: true, editor: richTextEditor },
      ],
    },
  ],
}

export const DownloadsListBlock: Block = {
  slug: 'downloadsList',
  labels: { singular: 'Downloads List', plural: 'Downloads Lists' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text', defaultValue: 'Downloads' },
    { name: 'intro', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'file', type: 'upload', relationTo: 'media', required: true },
        { name: 'version', type: 'text', label: 'Version (e.g. v1.0)' },
        { name: 'releaseDate', type: 'date', label: 'Release Date' },
      ],
    },
  ],
}

export const TimelineBlock: Block = {
  slug: 'timeline',
  labels: { singular: 'Timeline', plural: 'Timelines' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'period', type: 'text', required: true, label: 'Date / Period' },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}

export const VideoEmbedBlock: Block = {
  slug: 'videoEmbed',
  labels: { singular: 'Video Embed', plural: 'Video Embeds' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    { name: 'videoFile', type: 'upload', relationTo: 'media', label: 'Uploaded Video File' },
    { name: 'embedUrl', type: 'text', label: 'External Embed URL (YouTube/Vimeo)' },
    { name: 'caption', type: 'text', label: 'Caption' },
    {
      name: 'transcript',
      type: 'textarea',
      label: 'Transcript (Required for accessibility when video has speech)',
    },
  ],
}

export const TabsBlock: Block = {
  slug: 'tabs',
  labels: { singular: 'Tabs', plural: 'Tab Sections' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    {
      name: 'tabs',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'content', type: 'richText', required: true, editor: richTextEditor },
      ],
    },
  ],
}

export const ContactStripBlock: Block = {
  slug: 'contactStrip',
  labels: { singular: 'Contact Strip', plural: 'Contact Strips' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text', defaultValue: 'Start a Conversation' },
    { name: 'copy', type: 'textarea' },
    link({
      appearances: ['primary', 'secondary'],
      overrides: { name: 'cta', label: 'Contact Button', required: false },
    }),
  ],
}

export const IndexSpotlightBlock: Block = {
  slug: 'indexSpotlight',
  labels: { singular: 'Index Spotlight', plural: 'Index Spotlights' },
  fields: [
    ...blockMetaFields,
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    link({
      appearances: ['secondary', 'text'],
      overrides: { name: 'cta', label: 'Explore Link (Optional)', required: false },
    }),
  ],
}

export const StatusNoticeBlock: Block = {
  slug: 'statusNotice',
  labels: { singular: 'Status Notice (Forthcoming)', plural: 'Status Notices' },
  fields: [
    ...blockMetaFields,
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'forthcoming',
      options: [
        { label: 'Forthcoming / Pending Info', value: 'forthcoming' },
        { label: 'Info Notice', value: 'info' },
      ],
    },
    { name: 'title', type: 'text', label: 'Notice Title (Optional)' },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      defaultValue: 'Information for this section will be published soon.',
    },
    link({
      appearances: ['secondary', 'text'],
      overrides: { name: 'cta', label: 'Optional Link', required: false },
    }),
  ],
}

export const spmBlocks: Block[] = [
  HeroBlock,
  RichTextBlock,
  ImageTextBlock,
  CardGridBlock,
  CollectionFeedBlock,
  CallToActionBandBlock,
  StatsStripBlock,
  LogoStripBlock,
  TestimonialsBlock,
  FaqBlock,
  DownloadsListBlock,
  TimelineBlock,
  VideoEmbedBlock,
  TabsBlock,
  ContactStripBlock,
  IndexSpotlightBlock,
  StatusNoticeBlock,
  FormBlock,
]
