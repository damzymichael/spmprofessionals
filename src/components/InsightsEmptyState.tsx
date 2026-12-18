import { Icon, cn } from './ui'

/**
 * Shown where insight articles are listed but none are published yet (or the
 * CMS is unreachable). Ghost cards keep the section's footprint.
 */
export function InsightsEmptyState({
  slots = 3,
  title = 'New analysis is on its way',
  body = 'Our latest articles will appear here shortly. Subscribe to the SPM newsletter to receive them as they are published.',
  className,
}: {
  slots?: number
  title?: string
  body?: string
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <div aria-hidden="true" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
        {Array.from({ length: slots }, (_, n) => (
          <div
            key={n}
            className={cn(
              'bg-surface/70 border border-dashed border-placeholder-border rounded-md p-gutter-lg min-h-64 flex flex-col gap-gutter-sm',
              n > 0 && 'hidden md:flex',
              n > 1 && 'md:hidden lg:flex',
            )}
          >
            <div className="flex items-center justify-between">
              <span className="h-6 w-28 rounded-full bg-border-subtle/70" />
              <span className="h-3 w-16 rounded-sm bg-border-subtle/50" />
            </div>
            <span className="h-5 w-11/12 rounded-sm bg-border-subtle/60" />
            <span className="h-5 w-2/3 rounded-sm bg-border-subtle/60" />
            <span className="h-3 w-full rounded-sm bg-border-subtle/40" />
            <span className="h-3 w-4/5 rounded-sm bg-border-subtle/40" />
            <span className="mt-auto pt-gutter-sm border-t border-border-subtle h-3 w-1/2 rounded-sm bg-border-subtle/50" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-gutter-md">
        <div
          role="status"
          className="bg-surface/95 backdrop-blur-sm border border-border-subtle rounded-md shadow-md px-gutter-lg py-gutter-md max-w-md flex flex-col items-center text-center gap-gutter-xs"
        >
          <span className="w-10 h-10 rounded-full bg-spm-tangerine/10 text-spm-tangerine inline-flex items-center justify-center">
            <Icon name="description" className="text-[20px]" />
          </span>
          <p className="font-title text-title-md font-bold text-text-primary">{title}</p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">{body}</p>
        </div>
      </div>
    </div>
  )
}
