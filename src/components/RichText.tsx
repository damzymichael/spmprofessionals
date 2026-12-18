import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as PayloadRichText,
} from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import { cn } from '@/components/ui'

/** Internal links picked in the editor ("link to document") → site URLs. */
const internalDocToHref = ({ linkNode }: { linkNode: { fields: { doc?: unknown } } }) => {
  const ref = linkNode.fields.doc as { relationTo?: string; value?: unknown } | undefined
  const value = ref?.value as { slug?: string; category?: string } | string | undefined
  if (typeof value !== 'object' || !value?.slug) return '#'
  if (ref?.relationTo === 'insights' && value.category) return `/insight/${value.category}/${value.slug}`
  if (ref?.relationTo === 'indices') return `/research/indices/${value.slug}`
  return '#'
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
})

/** Typography for long-form rich text, matched to the site's design tokens. */
const prose = [
  'flex flex-col gap-gutter-md font-body text-body-md lg:text-body-lg text-text-primary',
  '[&_p]:text-pretty',
  // Headings: H2 starts a new section, H3/H4 sub-sections.
  '[&_h2]:font-headline [&_h2]:text-headline-sm lg:[&_h2]:text-headline-md [&_h2]:mt-gutter-md',
  '[&_h3]:font-headline [&_h3]:text-headline-sm [&_h3]:mt-gutter-sm',
  '[&_h4]:font-label [&_h4]:text-label-lg',
  '[&_strong]:font-semibold [&_em]:italic',
  '[&_a]:underline [&_a]:underline-offset-4 [&_a]:text-deep-navy hover:[&_a]:text-spm-tangerine',
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li]:mt-1',
  '[&_blockquote]:border-l-4 [&_blockquote]:border-spm-tangerine [&_blockquote]:pl-gutter-md [&_blockquote]:italic',
  '[&_hr]:border-border-subtle',
  '[&_img]:w-full [&_img]:h-auto',
  '[&_code]:font-mono [&_code]:text-[0.9em] [&_code]:bg-soft-tint [&_code]:px-1',
].join(' ')

/** Larger opening paragraph with a tangerine drop cap. */
const dropCap = [
  '[&>p:first-child]:lg:text-standfirst',
  '[&>p:first-child]:first-letter:font-display [&>p:first-child]:first-letter:text-[3.5rem]',
  '[&>p:first-child]:first-letter:leading-none [&>p:first-child]:first-letter:float-left',
  '[&>p:first-child]:first-letter:mr-2 [&>p:first-child]:first-letter:text-spm-tangerine',
].join(' ')

/** Renders a Payload (Lexical) rich-text value with the site's typography. */
export function RichText({
  data,
  className,
  dropCap: withDropCap = false,
}: {
  data: SerializedEditorState | null | undefined
  className?: string
  /** Style the first paragraph as an article intro with a drop cap. */
  dropCap?: boolean
}) {
  if (!data?.root?.children?.length) return null
  return (
    <PayloadRichText
      data={data}
      converters={converters}
      className={cn(prose, withDropCap && dropCap, className)}
    />
  )
}
