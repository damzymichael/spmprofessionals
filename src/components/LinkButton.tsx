import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { resolveLinkHref, type LinkFieldValue } from '@/utilities/resolveLink'

export function LinkButton({
  link,
  variant,
  className = '',
}: {
  link?: LinkFieldValue
  variant?: 'primary' | 'secondary' | 'secondary-dark' | 'text'
  className?: string
}) {
  if (!link?.label) return null
  const href = resolveLinkHref(link)
  const resolvedVariant =
    variant ||
    (link.appearance === 'secondary' || link.appearance === 'outline'
      ? 'secondary'
      : link.appearance === 'text'
        ? 'text'
        : 'primary')

  const styles =
    resolvedVariant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 rounded bg-spm-tangerine px-6 py-3 text-sm font-bold text-white hover:bg-tangerine-ember transition-colors'
      : resolvedVariant === 'secondary-dark'
        ? 'inline-flex items-center justify-center gap-2 rounded border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors'
        : resolvedVariant === 'secondary'
          ? 'inline-flex items-center justify-center gap-2 rounded border border-deep-navy bg-transparent px-6 py-3 text-sm font-bold text-deep-navy hover:bg-deep-navy hover:text-white transition-colors'
          : 'inline-flex items-center gap-1.5 text-sm font-bold text-spm-tangerine hover:text-tangerine-ember underline underline-offset-4 transition-colors'

  return (
    <Link
      href={href}
      target={link.newTab ? '_blank' : undefined}
      rel={link.newTab ? 'noopener noreferrer' : undefined}
      className={`${styles} ${className}`}
    >
      <span>{link.label}</span>
      {resolvedVariant === 'text' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Link>
  )
}
