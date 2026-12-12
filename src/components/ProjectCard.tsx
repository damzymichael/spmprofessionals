import type { Project } from '@/content/projects'
import { cn } from './ui'

export function StatusChip({ status }: { status: Project['status'] }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-sm font-label text-label-sm capitalize',
        status === 'ongoing' ? 'bg-spm-tangerine text-white' : 'bg-black text-white',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('w-1.5 h-1.5 rounded-full bg-white', status === 'ongoing' && 'animate-pulse')}
      />
      {status}
    </span>
  )
}

export function ProjectCard({ project, detailed }: { project: Project; detailed?: boolean }) {
  return (
    <article className="group bg-surface border border-border-subtle border-t-4 border-t-spm-tangerine rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-x-spm-tangerine hover:border-b-spm-tangerine">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-caption uppercase tracking-widest text-spm-tangerine">{project.sector}</span>
          <StatusChip status={project.status} />
        </div>
        <h3 className="font-headline text-headline-sm text-text-primary text-balance">{project.title}</h3>
        <p className="font-body text-body-sm text-text-secondary">
          <span className="font-label text-text-primary">SPM role:</span> {project.role}
        </p>
      </div>
      <dl
        className={cn(
          'grid gap-gutter-sm pt-gutter-sm border-t border-border-subtle',
          detailed ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        {[
          ['Period', project.period],
          ...(detailed
            ? [
                ['Location', project.location],
                ['Client', project.client],
              ]
            : []),
        ].map(([k, v]) => (
          <div key={k} className={cn('flex flex-col gap-0.5', k === 'Client' && 'col-span-2')}>
            <dt className="font-mono text-caption uppercase tracking-widest text-text-secondary">{k}</dt>
            <dd className="font-body text-body-sm text-text-primary">{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
