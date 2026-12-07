'use client'

import React, { useState } from 'react'
import { BarChart3, Table as TableIcon } from 'lucide-react'

export type DataPoint = {
  period: string
  value: number
  kind: 'observed' | 'estimate' | 'projection'
}

export function IndexChart({
  title,
  units,
  source,
  notes,
  dataPoints,
}: {
  title: string
  units?: string | null
  source?: string | null
  notes?: string | null
  dataPoints: DataPoint[]
}) {
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart')

  if (!dataPoints || dataPoints.length === 0) return null

  const values = dataPoints.map((d) => d.value)
  const minVal = Math.min(...values)
  const maxVal = Math.max(...values)
  const range = maxVal - minVal || 1
  const padMin = minVal - range * 0.1
  const padMax = maxVal + range * 0.1
  const padRange = padMax - padMin || 1

  const width = 680
  const height = 260
  const padL = 52
  const padR = 24
  const padT = 20
  const padB = 42
  const plotW = width - padL - padR
  const plotH = height - padT - padB

  const coords = dataPoints.map((d, i) => {
    const x =
      dataPoints.length === 1
        ? padL + plotW / 2
        : padL + (i / (dataPoints.length - 1)) * plotW
    const y = padT + plotH - ((d.value - padMin) / padRange) * plotH
    return { ...d, x, y }
  })

  return (
    <div className="bg-white rounded-lg border border-border-subtle p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-title text-lg font-bold text-deep-navy">{title}</h3>
          {units && <p className="text-xs text-text-secondary">Units: {units}</p>}
        </div>
        <div className="inline-flex rounded border border-border-subtle bg-soft-tint p-0.5 self-start">
          <button
            type="button"
            onClick={() => setViewMode('chart')}
            aria-pressed={viewMode === 'chart'}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              viewMode === 'chart'
                ? 'bg-deep-navy text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chart</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              viewMode === 'table'
                ? 'bg-deep-navy text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <TableIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View as table</span>
          </button>
        </div>
      </div>

      {viewMode === 'chart' ? (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label={`${title}${units ? ` (${units})` : ''}. Switch to table view for exact values.`}
              className="w-full min-w-[480px] h-auto"
            >
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                const y = padT + plotH * (1 - t)
                const val = (padMin + padRange * t).toFixed(1)
                return (
                  <g key={i}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={width - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#5A6578"
                    >
                      {val}
                    </text>
                  </g>
                )
              })}

              {/* Segments with distinct dash patterns by kind */}
              {coords.map((pt, i) => {
                if (i === 0) return null
                const prev = coords[i - 1]
                const isProj = pt.kind === 'projection'
                const isEst = pt.kind === 'estimate'
                return (
                  <line
                    key={`seg-${i}`}
                    x1={prev.x}
                    y1={prev.y}
                    x2={pt.x}
                    y2={pt.y}
                    stroke={isProj ? '#FF5500' : isEst ? '#0F766E' : '#0F2036'}
                    strokeWidth="2.5"
                    strokeDasharray={isProj ? '3 4' : isEst ? '7 4' : undefined}
                  />
                )
              })}

              {/* Distinct marker shapes (circle=observed, square=estimate, triangle=projection) */}
              {coords.map((pt, i) => (
                <g key={`pt-${i}`}>
                  {pt.kind === 'observed' && (
                    <circle cx={pt.x} cy={pt.y} r="4.5" fill="#0F2036" stroke="#FFFFFF" strokeWidth="1.5" />
                  )}
                  {pt.kind === 'estimate' && (
                    <rect
                      x={pt.x - 4.5}
                      y={pt.y - 4.5}
                      width="9"
                      height="9"
                      fill="#0F766E"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  )}
                  {pt.kind === 'projection' && (
                    <polygon
                      points={`${pt.x},${pt.y - 6} ${pt.x - 5},${pt.y + 4} ${pt.x + 5},${pt.y + 4}`}
                      fill="#FF5500"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                  )}
                  <text
                    x={pt.x}
                    y={height - 14}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#5A6578"
                  >
                    {pt.period}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Accessible Legend with shape + line pattern + text */}
          <div className="flex flex-wrap gap-5 text-xs text-text-secondary pt-1">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-5 h-0.5 bg-deep-navy" aria-hidden="true" />
              <span>● Observed</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-5 border-t-2 border-dashed border-data-teal" aria-hidden="true" />
              <span>■ Estimate</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-5 border-t-2 border-dotted border-spm-tangerine" aria-hidden="true" />
              <span>▲ Projection</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-border-subtle bg-porcelain-slate">
                <th className="py-2.5 px-3 font-bold text-deep-navy">Period</th>
                <th className="py-2.5 px-3 font-bold text-deep-navy">
                  Value {units ? `(${units})` : ''}
                </th>
                <th className="py-2.5 px-3 font-bold text-deep-navy">Data Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {dataPoints.map((d, i) => (
                <tr key={i}>
                  <td className="py-2 px-3 font-mono">{d.period}</td>
                  <td className="py-2 px-3 font-mono font-bold text-deep-navy">{d.value}</td>
                  <td className="py-2 px-3 capitalize">{d.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(source || notes) && (
        <div className="border-t border-border-subtle pt-3 text-xs text-text-secondary space-y-1">
          {source && <p>Source: {source}</p>}
          {notes && <p>Notes: {notes}</p>}
        </div>
      )}
    </div>
  )
}
