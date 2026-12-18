'use client'

import { useMemo, useState } from 'react'

import type { Project, ProjectStatus } from '@/content/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectsEmptyState } from './ProjectsEmptyState'
import { Icon, cn } from './ui'

const selectClass =
  'min-h-11 px-gutter-md pr-gutter-xl rounded-sm bg-surface border border-border-subtle font-body text-body-sm text-text-primary hover:border-spm-tangerine focus:border-spm-tangerine focus:outline-none'

/** Filterable project records: sector, status and keyword. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const [sector, setSector] = useState('all')
  const [status, setStatus] = useState<'all' | ProjectStatus>('all')
  const [query, setQuery] = useState('')
  const sectors = useMemo(() => [...new Set(projects.map((p) => p.sector))].sort(), [projects])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (sector === 'all' || p.sector === sector) &&
        (status === 'all' || p.status === status) &&
        (!q || [p.title, p.sector, p.role, p.location].some((f) => f.toLowerCase().includes(q))),
    )
  }, [projects, sector, status, query])

  const filtered = sector !== 'all' || status !== 'all' || query !== ''

  if (!projects.length) return <ProjectsEmptyState slots={2} />

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div role="search" aria-label="Filter projects" className="flex flex-col lg:flex-row lg:items-end gap-gutter-md">
        <label className="flex flex-col gap-1 flex-1">
          <span className="font-label text-label-sm text-text-secondary">Keyword</span>
          <span className="relative flex items-center">
            <Icon name="search" className="text-[18px] text-text-secondary absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, role or location"
              className="w-full min-h-11 pl-10 pr-gutter-md rounded-sm bg-surface border border-border-subtle font-body text-body-sm text-text-primary placeholder:text-text-secondary hover:border-spm-tangerine focus:border-spm-tangerine focus:outline-none"
            />
          </span>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-text-secondary">Sector</span>
          <select value={sector} onChange={(e) => setSector(e.target.value)} className={selectClass}>
            <option value="all">All sectors</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-text-secondary">Status</span>
          <div className="flex gap-1 p-1 rounded-sm bg-surface border border-border-subtle">
            {(['all', 'ongoing', 'completed'] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
                className={cn(
                  'min-h-9 px-gutter-md rounded-sm font-label text-label-sm capitalize',
                  status === s ? 'bg-black text-white' : 'text-text-primary hover:bg-tangerine-glow hover:text-spm-tangerine',
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-mono text-caption uppercase tracking-widest text-text-secondary" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'record' : 'records'}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setSector('all')
              setStatus('all')
              setQuery('')
            }}
            className="font-label text-label-sm text-text-primary hover:text-spm-tangerine"
          >
            Clear filters
          </button>
        )}
      </div>

      {shown.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {shown.map((p) => (
            <ProjectCard key={p.title} project={p} detailed />
          ))}
        </div>
      ) : (
        <p className="font-body text-body-md text-text-secondary py-gutter-xl text-center">
          No projects match these filters.
        </p>
      )}
    </div>
  )
}
