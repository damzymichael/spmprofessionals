import React from 'react'
import Link from 'next/link'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { resolveLinkHref, type LinkFieldValue } from '@/utilities/resolveLink'

type AnnouncementData = {
  enabled?: boolean
  text?: string
  link?: LinkFieldValue
  startDate?: string
  endDate?: string
}

export async function AnnouncementBar() {
  let data: AnnouncementData | null = null
  try {
    data = (await getCachedGlobal('announcement' as never, 1)()) as unknown as AnnouncementData
  } catch {
    return null
  }

  if (!data?.enabled || !data?.text) return null

  const now = new Date()
  if (data.startDate && new Date(data.startDate) > now) return null
  if (data.endDate && new Date(data.endDate) < now) return null

  const href = data.link ? resolveLinkHref(data.link) : null
  const hasValidHref = href && href !== '#'

  return (
    <div
      role="region"
      aria-label="Site announcement"
      className="bg-deep-navy text-white border-b border-white/10 py-2 px-4 text-center text-sm"
    >
      <div className="container flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>{data.text}</span>
        {hasValidHref && data.link?.label && (
          <Link
            href={href}
            target={data.link.newTab ? '_blank' : undefined}
            rel={data.link.newTab ? 'noopener noreferrer' : undefined}
            className="font-bold text-tangerine-ember underline underline-offset-4 hover:text-white transition-colors"
          >
            {data.link.label}
          </Link>
        )}
      </div>
    </div>
  )
}
