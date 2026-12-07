import React, { Fragment } from 'react'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import {
  CallToActionBandComponent,
  CardGridBlockComponent,
  DownloadsListComponent,
  FaqBlockComponent,
  HeroBlockComponent,
  ImageTextBlockComponent,
  RichTextBlockComponent,
  StatusNoticeBlockComponent,
  TabsBlockComponent,
  TimelineBlockComponent,
  VideoEmbedBlockComponent,
} from '@/blocks/spm/components/BasicBlocks'
import {
  CollectionFeedComponent,
  ContactStripComponent,
  IndexSpotlightComponent,
  LogoStripComponent,
  StatsStripComponent,
  TestimonialsBlockComponent,
} from '@/blocks/spm/components/DynamicBlocks'

type AnyBlockComponent = React.ComponentType<Record<string, unknown>>

const blockComponents: Record<string, AnyBlockComponent> = {
  // SPM Blocks
  hero: HeroBlockComponent as unknown as AnyBlockComponent,
  richText: RichTextBlockComponent as unknown as AnyBlockComponent,
  imageText: ImageTextBlockComponent as unknown as AnyBlockComponent,
  cardGrid: CardGridBlockComponent as unknown as AnyBlockComponent,
  collectionFeed: CollectionFeedComponent as unknown as AnyBlockComponent,
  ctaBand: CallToActionBandComponent as unknown as AnyBlockComponent,
  statsStrip: StatsStripComponent as unknown as AnyBlockComponent,
  logoStrip: LogoStripComponent as unknown as AnyBlockComponent,
  testimonials: TestimonialsBlockComponent as unknown as AnyBlockComponent,
  faq: FaqBlockComponent as unknown as AnyBlockComponent,
  downloadsList: DownloadsListComponent as unknown as AnyBlockComponent,
  timeline: TimelineBlockComponent as unknown as AnyBlockComponent,
  videoEmbed: VideoEmbedBlockComponent as unknown as AnyBlockComponent,
  tabs: TabsBlockComponent as unknown as AnyBlockComponent,
  contactStrip: ContactStripComponent as unknown as AnyBlockComponent,
  indexSpotlight: IndexSpotlightComponent as unknown as AnyBlockComponent,
  statusNotice: StatusNoticeBlockComponent as unknown as AnyBlockComponent,
  formBlock: FormBlock as unknown as AnyBlockComponent,
  // Legacy template blocks
  archive: ArchiveBlock as unknown as AnyBlockComponent,
  content: ContentBlock as unknown as AnyBlockComponent,
  cta: CallToActionBlock as unknown as AnyBlockComponent,
  mediaBlock: MediaBlock as unknown as AnyBlockComponent,
}

export const RenderBlocks: React.FC<{
  blocks: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }>
}> = ({ blocks }) => {
  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0
  if (!hasBlocks) return null

  return (
    <Fragment>
      {blocks.map((block, index) => {
        if (block.hidden) return null
        const { blockType } = block
        if (blockType && blockType in blockComponents) {
          const Block = blockComponents[blockType]
          if (Block) {
            return <Block key={String(block.id || index)} {...block} />
          }
        }
        return null
      })}
    </Fragment>
  )
}
