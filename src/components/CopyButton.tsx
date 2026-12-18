'use client'

import { useState } from 'react'

import { Icon, cn } from './ui'

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked (e.g. insecure context) — the text stays selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        'inline-flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-sm border font-label text-label-sm transition-colors',
        copied
          ? 'border-status-success text-status-success'
          : 'border-border-subtle text-text-primary hover:border-spm-tangerine hover:text-spm-tangerine',
        className,
      )}
    >
      <Icon name={copied ? 'check' : 'content_copy'} className="text-[16px]" />
      <span aria-live="polite">{copied ? 'Copied' : 'Copy citation'}</span>
    </button>
  )
}
