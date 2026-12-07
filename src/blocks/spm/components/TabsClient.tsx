'use client'

import React, { useState } from 'react'
import RichText from '@/components/RichText'

export type TabItem = {
  id?: string | null
  label: string
  content: unknown
}

export function TabsClient({ tabs }: { tabs: TabItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0)

  if (!tabs || tabs.length === 0) return null

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIdx((idx + 1) % tabs.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIdx((idx - 1 + tabs.length) % tabs.length)
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Section tabs"
        className="flex flex-wrap border-b border-border-subtle gap-2 mb-6"
      >
        {tabs.map((tab, idx) => {
          const isSelected = idx === activeIdx
          return (
            <button
              key={tab.id || `${tab.label}-${idx}`}
              type="button"
              role="tab"
              id={`tab-${idx}`}
              aria-selected={isSelected}
              aria-controls={`tabpanel-${idx}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`px-4 py-2.5 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-spm-tangerine text-deep-navy'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {tabs.map((tab, idx) => (
        <div
          key={tab.id || `panel-${idx}`}
          role="tabpanel"
          id={`tabpanel-${idx}`}
          aria-labelledby={`tab-${idx}`}
          hidden={idx !== activeIdx}
          className="prose prose-slate max-w-none"
        >
          {idx === activeIdx && tab.content ? (
            <RichText data={tab.content as never} enableGutter={false} />
          ) : null}
        </div>
      ))}
    </div>
  )
}
