import Link from 'next/link'

import type { IndexDownload, IndexInfo } from '@/content/site'
import { site } from '@/content/site'
import { Icon, cn } from './ui'

/** Index family card: code, full name, purpose and coverage, with a hover-animated arrow. */
export function IndexCard({ index, compact }: { index: IndexInfo; compact?: boolean }) {
  return (
    <Link
      href={`/research/indices/${index.slug}`}
      className={cn(
        'group bg-soft-tint border border-border-subtle border-t-4 rounded flex flex-col gap-gutter-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-x-spm-tangerine hover:border-b-spm-tangerine active:scale-[0.98]',
        index.accent,
        compact ? 'p-gutter-lg' : 'p-gutter-xl',
      )}
    >
      <div className="flex items-start justify-between gap-gutter-sm">
        <span className="font-display text-headline-md text-text-primary">{index.code}</span>
        <Icon
          name="arrow_forward"
          className="text-[18px] text-text-secondary transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-spm-tangerine"
        />
      </div>
      <span className="font-title text-body-md font-bold text-text-primary group-hover:text-spm-tangerine transition-colors">
        {index.name}
      </span>
      {!compact && (
        <p className="font-body text-body-sm text-text-secondary text-pretty">{index.purpose}</p>
      )}
      <span className="mt-auto pt-gutter-xs font-mono text-caption uppercase tracking-widest text-text-secondary">
        {index.coverage}
      </span>
    </Link>
  )
}

/** Simple responsive line chart for an index series (SVG, no dependencies). */
export function IndexChart({ index }: { index: IndexInfo }) {
  const data = index.series
  if (data.length < 2) {
    return (
      <figure className="bg-surface border border-dashed border-placeholder-border rounded p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
        <ChartGhost />
        <figcaption className="flex flex-col gap-gutter-xs items-center">
          <span className="font-title text-title-lg text-text-primary">No series published yet</span>
          <span className="font-body text-body-sm text-text-secondary max-w-prose">
            The {index.code} series will appear here with its first confirmed release. Release
            dates are listed in the release calendar.
          </span>
        </figcaption>
      </figure>
    )
  }
  const W = 760
  const H = 320
  const pad = { top: 20, right: 24, bottom: 44, left: 48 }
  const values = data.map((d) => d.value)
  const rawMin = Math.min(...values)
  const rawMax = Math.max(...values)
  const step = rawMax - rawMin > 10 ? 5 : 2
  const min = Math.floor((rawMin - 1) / step) * step
  const max = Math.ceil((rawMax + 1) / step) * step
  const ticks: number[] = []
  for (let t = min; t <= max; t += step) ticks.push(t)

  const x = (i: number) => pad.left + (i * (W - pad.left - pad.right)) / (data.length - 1)
  const y = (v: number) => pad.top + ((max - v) * (H - pad.top - pad.bottom)) / (max - min)
  const line = data
    .map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`)
    .join(' ')
  const area = `${line} L${x(data.length - 1)},${H - pad.bottom} L${x(0)},${H - pad.bottom} Z`
  const last = data[data.length - 1]
  const labelEvery = data.length > 8 ? 2 : 1

  return (
    <figure className="bg-surface border border-border-subtle rounded p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-text-primary">
          {index.code} — index points, {data[0].period} to {last.period}
        </span>
        {index.seriesNote && (
          <span className="font-mono text-caption text-status-warning">{index.seriesNote}</span>
        )}
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label={`${index.name} series from ${data[0].period} (${data[0].value}) to ${last.period} (${last.value}).`}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={pad.left}
              x2={W - pad.right}
              y1={y(t)}
              y2={y(t)}
              stroke="#e2e8f0"
              strokeWidth={1}
            />
            <text
              x={pad.left - 8}
              y={y(t)}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={12}
              fill="#5a6578"
            >
              {t}
            </text>
          </g>
        ))}
        {data.map(
          (d, i) =>
            (i % labelEvery === 0 || i === data.length - 1) && (
              <text
                key={d.period}
                x={x(i)}
                y={H - pad.bottom + 22}
                textAnchor="middle"
                fontSize={12}
                fill="#5a6578"
              >
                {d.period}
              </text>
            ),
        )}
        <path d={area} fill="#ff5500" opacity={0.08} />
        <path
          d={line}
          fill="none"
          stroke="#ff5500"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {data.map((d, i) => (
          <circle
            key={d.period}
            cx={x(i)}
            cy={y(d.value)}
            r={i === data.length - 1 ? 5 : 3}
            fill="#ff5500"
            stroke="#fff"
            strokeWidth={1.5}
          >
            <title>{`${d.period}: ${d.value}`}</title>
          </circle>
        ))}
        <text
          x={x(data.length - 1) - 8}
          y={y(last.value) - 12}
          textAnchor="end"
          fontSize={13}
          fontWeight={700}
          fill="#111317"
        >
          {last.value}
        </text>
      </svg>
    </figure>
  )
}

/** Decorative flat-line chart used by empty states. */
function ChartGhost({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 48" aria-hidden="true" className={cn('w-28 h-auto text-border-subtle', className)}>
      {[8, 20, 32, 44].map((y) => (
        <line key={y} x1="0" x2="120" y1={y} y2={y} stroke="currentColor" strokeWidth="1" />
      ))}
      <path
        d="M2,34 L22,30 L42,32 L62,24 L82,26 L102,18 L118,20"
        fill="none"
        stroke="#ff5500"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Shown wherever the index family is listed but no index is published yet
 * (or the CMS is unreachable). Keeps the grid footprint with ghost cards so
 * the section does not collapse.
 */
export function IndicesEmptyState({
  slots = 4,
  compact,
  className,
}: {
  slots?: number
  compact?: boolean
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className={cn(
          'grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg',
          slots >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2',
        )}
      >
        {Array.from({ length: slots }, (_, n) => (
          <div
            key={n}
            className={cn(
              'bg-soft-tint/60 border border-dashed border-placeholder-border border-t-4 border-t-border-subtle rounded flex flex-col gap-gutter-sm',
              compact ? 'p-gutter-lg min-h-48' : 'p-gutter-xl min-h-56',
            )}
          >
            <span className="h-7 w-16 rounded-sm bg-border-subtle/70" />
            <span className="h-3.5 w-4/5 rounded-sm bg-border-subtle/60" />
            {!compact && <span className="h-3 w-3/5 rounded-sm bg-border-subtle/40" />}
            <span className="mt-auto h-2.5 w-2/5 rounded-sm bg-border-subtle/50" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-gutter-md">
        <div
          role="status"
          className="bg-surface/95 backdrop-blur-sm border border-border-subtle rounded-md shadow-md px-gutter-lg py-gutter-md max-w-md flex flex-col items-center text-center gap-gutter-xs"
        >
          <ChartGhost className="w-20" />
          <p className="font-title text-title-md font-bold text-text-primary">
            Indices are being prepared
          </p>
          <p className="font-body text-body-sm text-text-secondary text-pretty">
            Our index family will be published here with full methodology. For early access or
            data enquiries, email{' '}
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

const formatSize = (bytes: number | null) => {
  if (!bytes) return null
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`
}

/** One row per index document: downloadable when uploaded, clearly marked when not. */
export function IndexDownloads({ downloads }: { downloads: IndexDownload[] }) {
  return (
    <ul className="flex flex-col gap-gutter-sm">
      {downloads.map((d) =>
        d.url ? (
          <li key={d.key}>
            <a
              href={d.url}
              download={d.filename ?? true}
              target="_blank"
              rel="noopener"
              className="group flex items-center justify-between gap-gutter-md bg-surface border border-border-subtle rounded-sm p-gutter-md transition-all duration-300 hover:border-spm-tangerine hover:shadow-md"
            >
              <span className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-10 h-10 shrink-0 rounded-sm bg-spm-tangerine/10 text-spm-tangerine inline-flex items-center justify-center">
                  <Icon name="description" className="text-[22px]" />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="font-label text-label-md text-text-primary group-hover:text-spm-tangerine transition-colors">
                    {d.label}
                  </span>
                  <span className="font-mono text-caption text-text-secondary truncate">
                    PDF{formatSize(d.filesize) ? ` · ${formatSize(d.filesize)}` : ''}
                  </span>
                </span>
              </span>
              <span className="flex items-center gap-gutter-xs font-label text-label-sm text-text-primary group-hover:text-spm-tangerine transition-colors">
                Download
                <Icon name="download" className="text-[18px] transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>
          </li>
        ) : (
          <li
            key={d.key}
            className="flex items-center justify-between gap-gutter-md bg-soft-tint border border-dashed border-placeholder-border rounded-sm p-gutter-md"
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-10 h-10 shrink-0 rounded-sm bg-border-subtle/60 text-text-secondary inline-flex items-center justify-center">
                <Icon name="description" className="text-[22px]" />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-text-secondary">{d.label}</span>
                <span className="font-body text-body-sm text-text-secondary">
                  Not yet available — published with the next release.
                </span>
              </span>
            </span>
            <span className="shrink-0 px-gutter-sm py-1 rounded-full border border-border-subtle font-mono text-caption uppercase tracking-widest text-text-secondary">
              Coming soon
            </span>
          </li>
        ),
      )}
    </ul>
  )
}
