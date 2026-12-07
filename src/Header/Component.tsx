import React from 'react'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { AnnouncementBar } from '@/components/AnnouncementBar'
import { HeaderClient, type HeaderClientProps } from './Component.client'

export async function Header() {
  let headerData: Record<string, unknown> = {}
  let siteSettings: Record<string, unknown> = {}

  try {
    headerData = (await getCachedGlobal('header', 2)()) as unknown as Record<string, unknown>
  } catch {
    headerData = {}
  }

  try {
    siteSettings = (await getCachedGlobal('site-settings' as never, 1)()) as unknown as Record<string, unknown>
  } catch {
    siteSettings = {}
  }

  const navItems = Array.isArray(headerData?.navItems)
    ? (headerData.navItems as HeaderClientProps['navItems'])
    : []

  const logoDark = siteSettings?.logoDark as { url?: string; alt?: string } | null | undefined
  const orgName = (siteSettings?.orgName as string) || 'SPM Professionals'

  return (
    <>
      <AnnouncementBar />
      <HeaderClient
        navItems={navItems}
        contactButton={headerData?.contactButton as HeaderClientProps['contactButton']}
        showSearch={headerData?.showSearch !== false}
        logoUrl={logoDark?.url || '/spm_logo.png'}
        logoAlt={logoDark?.alt || orgName}
        orgName={orgName}
      />
    </>
  )
}
