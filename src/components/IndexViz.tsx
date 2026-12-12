import Link from 'next/link'

import type { IndexInfo } from '@/content/site'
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
        <span className="font-mono text-caption text-status-warning">
          Illustrative series — not for citation
        </span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto"
        role="img"
        aria-label={`${index.name} illustrative series from ${data[0].period} (${data[0].value}) to ${last.period} (${last.value}).`}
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
