import React from 'react'
import { ChevronDown, Download, FileText, Info } from 'lucide-react'
import RichText from '@/components/RichText'
import { SectionWrapper } from '@/components/SectionWrapper'
import { LinkButton } from '@/components/LinkButton'
import type { LinkFieldValue } from '@/utilities/resolveLink'
import { TabsClient, type TabItem } from './TabsClient'

type MediaObj = {
  id?: string
  url?: string | null
  alt?: string | null
  isDecorative?: boolean | null
  credit?: string | null
  mimeType?: string | null
  filesize?: number | null
  filename?: string | null
} | null

function formatFileSize(bytes?: number | null): string {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function HeroBlockComponent(block: {
  anchorId?: string | null
  variant?: 'dark' | 'light' | null
  eyebrow?: string | null
  headline: string
  supportingCopy?: string | null
  image?: MediaObj
  primaryCta?: LinkFieldValue
  secondaryCta?: LinkFieldValue
}) {
  const isDark = block.variant !== 'light'

  return (
    <section
      id={block.anchorId || undefined}
      className={
        isDark
          ? 'bg-midnight-navy text-white py-14 lg:py-20 border-b border-white/10'
          : 'bg-porcelain-slate text-text-primary py-14 lg:py-20 border-b border-border-subtle'
      }
    >
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className={block.image?.url ? 'lg:col-span-7 space-y-5' : 'lg:col-span-9 space-y-5'}>
          {block.eyebrow && (
            <p
              className={`text-xs font-bold uppercase tracking-widest ${
                isDark ? 'text-tangerine-ember' : 'text-spm-tangerine'
              }`}
            >
              {block.eyebrow}
            </p>
          )}
          <h1
            className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${
              isDark ? 'text-white' : 'text-deep-navy'
            }`}
          >
            {block.headline}
          </h1>
          {block.supportingCopy && (
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                isDark ? 'text-white/85' : 'text-text-secondary'
              }`}
            >
              {block.supportingCopy}
            </p>
          )}
          {(block.primaryCta?.label || block.secondaryCta?.label) && (
            <div className="flex flex-wrap gap-3 pt-2">
              <LinkButton link={block.primaryCta} variant="primary" />
              <LinkButton
                link={block.secondaryCta}
                variant={isDark ? 'secondary-dark' : 'secondary'}
              />
            </div>
          )}
        </div>

        {block.image?.url && (
          <div className="lg:col-span-5">
            <img
              src={block.image.url}
              alt={block.image.isDecorative ? '' : block.image.alt || ''}
              className="w-full h-auto rounded-lg object-cover shadow-md"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export function RichTextBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  surface?: 'white' | 'slate' | null
  narrow?: boolean | null
  heading?: string | null
  content: unknown
}) {
  return (
    <SectionWrapper
      anchorId={block.anchorId}
      spacing={block.spacing}
      surface={block.surface === 'slate' ? 'slate' : 'white'}
    >
      <div className={block.narrow !== false ? 'max-w-3xl' : 'max-w-none'}>
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-5">
            {block.heading}
          </h2>
        )}
        <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-deep-navy prose-a:text-spm-tangerine">
          <RichText data={block.content as never} enableGutter={false} />
        </div>
      </div>
    </SectionWrapper>
  )
}

export function ImageTextBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  surface?: 'white' | 'slate' | null
  mediaPosition?: 'left' | 'right' | null
  heading?: string | null
  content: unknown
  image?: MediaObj
  cta?: LinkFieldValue
}) {
  const imageLeft = block.mediaPosition === 'left'

  return (
    <SectionWrapper
      anchorId={block.anchorId}
      spacing={block.spacing}
      surface={block.surface === 'slate' ? 'slate' : 'white'}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div
          className={`lg:col-span-7 space-y-4 ${imageLeft ? 'lg:order-2' : 'lg:order-1'}`}
        >
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-deep-navy">
            <RichText data={block.content as never} enableGutter={false} />
          </div>
          {block.cta?.label && (
            <div className="pt-2">
              <LinkButton link={block.cta} />
            </div>
          )}
        </div>

        <div className={`lg:col-span-5 ${imageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
          {block.image?.url ? (
            <figure className="space-y-2">
              <img
                src={block.image.url}
                alt={block.image.isDecorative ? '' : block.image.alt || ''}
                className="w-full h-auto rounded-lg object-cover border border-border-subtle"
              />
              {block.image.credit && (
                <figcaption className="text-xs text-text-secondary">
                  Credit: {block.image.credit}
                </figcaption>
              )}
            </figure>
          ) : (
            <div
              aria-hidden="true"
              className="aspect-[4/3] w-full rounded-lg bg-placeholder-bg border border-placeholder-border flex items-center justify-center"
            >
              <div className="h-12 w-12 rounded-full bg-deep-navy/10" />
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function CardGridBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  surface?: 'white' | 'slate' | null
  columns?: string | null
  heading?: string | null
  intro?: string | null
  cards?: Array<{
    id?: string | null
    image?: MediaObj
    badge?: string | null
    title: string
    text?: string | null
    link?: LinkFieldValue
  }> | null
}) {
  const cards = block.cards || []
  if (cards.length === 0) return null

  const colClass =
    block.columns === '4'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : block.columns === '2'
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

  return (
    <SectionWrapper
      anchorId={block.anchorId}
      spacing={block.spacing}
      surface={block.surface === 'slate' ? 'slate' : 'white'}
    >
      {(block.heading || block.intro) && (
        <div className="max-w-3xl mb-8 space-y-3">
          {block.heading && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
              {block.heading}
            </h2>
          )}
          {block.intro && <p className="text-base text-text-secondary leading-relaxed">{block.intro}</p>}
        </div>
      )}

      <div className={`grid ${colClass} gap-6`}>
        {cards.map((card, idx) => (
          <article
            key={card.id || `${card.title}-${idx}`}
            className="bg-white rounded-lg border border-border-subtle p-6 flex flex-col justify-between shadow-xs hover:border-deep-navy/30 transition-colors"
          >
            <div className="space-y-3">
              {card.image?.url && (
                <img
                  src={card.image.url}
                  alt={card.image.isDecorative ? '' : card.image.alt || ''}
                  className="w-full h-44 object-cover rounded mb-3"
                />
              )}
              {card.badge && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-spm-tangerine">
                  {card.badge}
                </span>
              )}
              <h3 className="font-title text-lg font-bold text-deep-navy">{card.title}</h3>
              {card.text && <p className="text-sm text-text-secondary leading-relaxed">{card.text}</p>}
            </div>

            {card.link?.label && (
              <div className="pt-4 mt-4 border-t border-border-subtle">
                <LinkButton link={card.link} variant="text" />
              </div>
            )}
          </article>
        ))}
      </div>
    </SectionWrapper>
  )
}

export function CallToActionBandComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  variant?: 'slate' | 'glow' | null
  heading: string
  copy?: string | null
  primaryCta?: LinkFieldValue
  secondaryCta?: LinkFieldValue
}) {
  const isGlow = block.variant === 'glow'

  return (
    <SectionWrapper
      anchorId={block.anchorId}
      spacing={block.spacing}
      surface={isGlow ? 'white' : 'slate'}
    >
      <div
        className={`rounded-xl p-8 lg:p-12 border flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
          isGlow
            ? 'bg-tangerine-glow border-spm-tangerine/20'
            : 'bg-white border-border-subtle shadow-xs'
        }`}
      >
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
            {block.heading}
          </h2>
          {block.copy && <p className="text-base text-text-secondary leading-relaxed">{block.copy}</p>}
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <LinkButton link={block.primaryCta} variant="primary" />
          <LinkButton link={block.secondaryCta} variant="secondary" />
        </div>
      </div>
    </SectionWrapper>
  )
}

export function FaqBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  items?: Array<{ id?: string | null; question: string; answer: unknown }> | null
}) {
  const items = block.items || []
  if (items.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      <div className="max-w-3xl">
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-6">
            {block.heading}
          </h2>
        )}
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {items.map((item, idx) => (
            <details key={item.id || `faq-${idx}`} className="group py-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-deep-navy hover:text-spm-tangerine transition-colors">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-text-secondary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 prose prose-slate max-w-none text-sm">
                <RichText data={item.answer as never} enableGutter={false} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export function DownloadsListComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  intro?: string | null
  items?: Array<{
    id?: string | null
    title: string
    description?: string | null
    file?: MediaObj
    version?: string | null
    releaseDate?: string | null
  }> | null
}) {
  const items = (block.items || []).filter((i) => i.file?.id || i.file?.url)
  if (items.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="slate">
      <div className="max-w-4xl space-y-6">
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
            {block.heading}
          </h2>
        )}
        {block.intro && <p className="text-base text-text-secondary">{block.intro}</p>}

        <ul className="space-y-3">
          {items.map((item, idx) => {
            const downloadHref = item.file?.id ? `/api/download/${item.file.id}` : item.file?.url || '#'
            const sizeStr = formatFileSize(item.file?.filesize)
            const typeStr = item.file?.mimeType?.includes('pdf')
              ? 'PDF'
              : item.file?.filename?.split('.').pop()?.toUpperCase() || 'FILE'

            return (
              <li
                key={item.id || `dl-${idx}`}
                className="bg-white rounded-lg border border-border-subtle p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-spm-tangerine shrink-0" aria-hidden="true" />
                    <h3 className="font-bold text-deep-navy">{item.title}</h3>
                  </div>
                  {item.description && (
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  )}
                  <div className="flex flex-wrap gap-3 text-xs text-text-secondary pt-1 font-mono">
                    <span>Type: {typeStr}</span>
                    {sizeStr && <span>Size: {sizeStr}</span>}
                    {item.version && <span>Version: {item.version}</span>}
                    {item.releaseDate && (
                      <span>Date: {new Date(item.releaseDate).toLocaleDateString('en-GB')}</span>
                    )}
                  </div>
                </div>
                <a
                  href={downloadHref}
                  className="inline-flex items-center justify-center gap-2 rounded bg-deep-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-mid-navy transition-colors shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </SectionWrapper>
  )
}

export function TimelineBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  items?: Array<{ id?: string | null; period: string; title: string; description?: string | null }> | null
}) {
  const items = block.items || []
  if (items.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      <div className="max-w-3xl">
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-8">
            {block.heading}
          </h2>
        )}
        <ol className="relative border-l-2 border-border-subtle pl-6 space-y-8">
          {items.map((item, idx) => (
            <li key={item.id || `tl-${idx}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full bg-spm-tangerine border-2 border-white"
              />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-spm-tangerine">
                {item.period}
              </span>
              <h3 className="font-title text-lg font-bold text-deep-navy mt-1">{item.title}</h3>
              {item.description && (
                <p className="text-sm text-text-secondary mt-1 leading-relaxed">{item.description}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  )
}

export function VideoEmbedBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  videoFile?: MediaObj
  embedUrl?: string | null
  caption?: string | null
  transcript?: string | null
}) {
  if (!block.videoFile?.url && !block.embedUrl) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      <div className="max-w-4xl space-y-4">
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy">
            {block.heading}
          </h2>
        )}

        {block.videoFile?.url ? (
          <video controls className="w-full rounded-lg border border-border-subtle bg-black">
            <source src={block.videoFile.url} />
          </video>
        ) : block.embedUrl ? (
          <div className="aspect-video w-full overflow-hidden rounded-lg border border-border-subtle">
            <iframe
              src={block.embedUrl}
              title={block.heading || 'Embedded video'}
              className="h-full w-full"
              allowFullScreen
            />
          </div>
        ) : null}

        {block.caption && <p className="text-sm text-text-secondary">{block.caption}</p>}

        {block.transcript && (
          <details className="rounded-lg border border-border-subtle bg-soft-tint p-4">
            <summary className="cursor-pointer text-sm font-bold text-deep-navy">
              View Transcript
            </summary>
            <div className="mt-3 text-sm text-text-secondary whitespace-pre-line leading-relaxed">
              {block.transcript}
            </div>
          </details>
        )}
      </div>
    </SectionWrapper>
  )
}

export function TabsBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  heading?: string | null
  tabs?: TabItem[] | null
}) {
  const tabs = block.tabs || []
  if (tabs.length === 0) return null

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      <div className="max-w-4xl">
        {block.heading && (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-6">
            {block.heading}
          </h2>
        )}
        <TabsClient tabs={tabs} />
      </div>
    </SectionWrapper>
  )
}

export function StatusNoticeBlockComponent(block: {
  anchorId?: string | null
  spacing?: string | null
  variant?: 'forthcoming' | 'info' | null
  title?: string | null
  message: string
  cta?: LinkFieldValue
}) {
  const isForthcoming = block.variant !== 'info'

  return (
    <SectionWrapper anchorId={block.anchorId} spacing={block.spacing} surface="white">
      <div
        role="status"
        className={`max-w-3xl rounded-lg border p-6 flex items-start gap-4 ${
          isForthcoming
            ? 'bg-porcelain-slate border-deep-navy/15 text-deep-navy'
            : 'bg-status-info-bg border-status-info/20 text-status-info'
        }`}
      >
        <Info className="h-5 w-5 shrink-0 mt-0.5 text-spm-tangerine" aria-hidden="true" />
        <div className="space-y-2">
          {block.title && <h2 className="font-title text-lg font-bold">{block.title}</h2>}
          <p className="text-sm sm:text-base leading-relaxed text-text-primary">{block.message}</p>
          {block.cta?.label && (
            <div className="pt-1">
              <LinkButton link={block.cta} variant="text" />
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
