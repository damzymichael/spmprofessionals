import React from 'react'

const SPACING_CLASSES: Record<string, string> = {
  none: 'py-0',
  sm: 'py-8 lg:py-10',
  md: 'py-12 lg:py-16',
  lg: 'py-16 lg:py-22',
}

export function SectionWrapper({
  anchorId,
  spacing = 'md',
  surface = 'white',
  className = '',
  children,
}: {
  anchorId?: string | null
  spacing?: string | null
  surface?: 'white' | 'slate' | 'soft'
  className?: string
  children: React.ReactNode
}) {
  const padClass = SPACING_CLASSES[spacing || 'md'] || SPACING_CLASSES.md
  const bgClass =
    surface === 'slate'
      ? 'bg-porcelain-slate'
      : surface === 'soft'
        ? 'bg-soft-tint'
        : 'bg-surface'

  return (
    <section id={anchorId || undefined} className={`${bgClass} ${padClass} ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}
