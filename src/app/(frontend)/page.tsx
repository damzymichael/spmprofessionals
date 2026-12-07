import React from 'react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { HomepageHero } from '@/components/HomepageHero'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import type { LinkFieldValue } from '@/utilities/resolveLink'

export const revalidate = 60

type HomepageData = {
  hero?: {
    headline?: string | null
    supportingCopy?: string | null
    primaryCta?: LinkFieldValue
    secondaryCta?: LinkFieldValue
    video?: { url?: string | null } | null
    posterImage?: { url?: string | null } | null
  } | null
  modules?: Array<{ blockType: string; hidden?: boolean | null; [key: string]: unknown }> | null
}

export async function generateMetadata(): Promise<Metadata> {
  let siteSettings: Record<string, unknown> = {}
  try {
    siteSettings = (await getCachedGlobal('site-settings' as never, 1)()) as unknown as Record<
      string,
      unknown
    >
  } catch {
    siteSettings = {}
  }
  const orgName = (siteSettings?.orgName as string) || 'SPM Professionals'
  const tagline = (siteSettings?.tagline as string) || 'Research. Intelligence. Policy. Impact.'

  return {
    title: `${orgName} — ${tagline}`,
    description:
      'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes.',
  }
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()

  let homepage: HomepageData = {}
  try {
    homepage = (await getCachedGlobal('homepage' as never, 2)()) as unknown as HomepageData
  } catch {
    homepage = {}
  }

  const hero = homepage?.hero
  const modules = homepage?.modules || []

  return (
    <div>
      {draft && <LivePreviewListener />}

      <HomepageHero
        headline={hero?.headline || 'Research. Intelligence. Policy. Impact.'}
        supportingCopy={
          hero?.supportingCopy ||
          'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes.'
        }
        primaryCta={hero?.primaryCta}
        secondaryCta={hero?.secondaryCta}
        videoUrl={hero?.video?.url}
        posterUrl={hero?.posterImage?.url}
      />

      {modules.length > 0 && <RenderBlocks blocks={modules} />}
    </div>
  )
}
