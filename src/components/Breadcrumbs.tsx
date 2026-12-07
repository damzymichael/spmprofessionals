import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export type BreadcrumbItem = {
  label: string
  href?: string
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[]
  dark?: boolean
}) {
  if (!items || items.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          dark ? 'text-white/75' : 'text-text-secondary'
        }`}
      >
        <li>
          <Link
            href="/"
            className={`hover:underline ${dark ? 'hover:text-white' : 'hover:text-text-primary'}`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`hover:underline ${
                    dark ? 'hover:text-white' : 'hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isLast ? (dark ? 'text-white font-semibold' : 'text-text-primary font-semibold') : ''}
                >
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
