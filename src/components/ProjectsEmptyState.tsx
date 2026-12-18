import Link from 'next/link'

import { site } from '@/content/site'
import { Icon, cn } from './ui'

/**
 * Shown where project records are listed but none are published yet (or the
 * CMS is unreachable). Ghost cards keep the section's footprint.
 */
export function ProjectsEmptyState({ slots = 3, className }: { slots?: number; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className={cn('grid grid-cols-1 gap-gutter-lg', slots >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}
      >
        {Array.from({ length: slots }, (_, n) => (
          <div
            key={n}
            className="bg-soft-tint/60 border border-dashed border-placeholder-border rounded p-gutter-lg min-h-56 flex flex-col gap-gutter-sm"
          >
            <span className="h-5 w-24 rounded-full bg-border-subtle/70" />
            <span className="h-4 w-11/12 rounded-sm bg-border-subtle/60" />
            <span className="h-4 w-3/4 rounded-sm bg-border-subtle/60" />
            <span className="mt-auto h-3 w-1/2 rounded-sm bg-border-subtle/50" />
            <span className="h-3 w-2/5 rounded-sm bg-border-subtle/40" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-gutter-md">
        <div
          role="status"
          className="bg-surface/95 backdrop-blur-sm border border-border-subtle rounded-md shadow-md px-gutter-lg py-gutter-md max-w-md flex flex-col items-center text-center gap-gutter-xs"
        >
          <span className="w-10 h-10 rounded-full bg-spm-tangerine/10 text-spm-tangerine inline-flex items-center justify-center">
            <Icon name="cases" className="text-[20px]" />
          </span>
          <p className="font-title text-title-md font-bold text-text-primary">Project records are being updated</p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">
            Our record of completed and ongoing assignments will appear here shortly. To discuss our experience in your
            sector,{' '}
            <Link href="/contact" className="text-spm-tangerine underline underline-offset-2 hover:text-tangerine-ember">
              contact us
            </Link>{' '}
            or email{' '}
            <a
              href={`mailto:${site.contact.email}`}
              className="text-spm-tangerine underline underline-offset-2 hover:text-tangerine-ember"
            >
              {site.contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
