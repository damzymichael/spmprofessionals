'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { resolveLinkHref, type LinkFieldValue } from '@/utilities/resolveLink'

export type NavChildItem = {
  id?: string | null
  label: string
  hidden?: boolean | null
  link?: LinkFieldValue
}

export type NavItem = {
  id?: string | null
  label: string
  hidden?: boolean | null
  hasLink?: boolean | null
  link?: LinkFieldValue
  children?: NavChildItem[] | null
}

export type HeaderClientProps = {
  navItems: NavItem[]
  contactButton?: LinkFieldValue
  showSearch: boolean
  logoUrl: string
  logoAlt: string
  orgName: string
}

export function HeaderClient({
  navItems,
  contactButton,
  showSearch,
  logoUrl,
  logoAlt,
  orgName,
}: HeaderClientProps) {
  const pathname = usePathname()
  const [openDropdownIdx, setOpenDropdownIdx] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef<Record<number, HTMLButtonElement | null>>({})

  const visibleItems = (navItems || []).filter((item) => !item.hidden)
  const contactHref = contactButton ? resolveLinkHref(contactButton) : '/contact'
  const contactLabel = contactButton?.label || 'Contact'

  // Close menus on route change
  useEffect(() => {
    setOpenDropdownIdx(null)
    setMobileMenuOpen(false)
  }, [pathname])

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (openDropdownIdx !== null) {
          const idx = openDropdownIdx
          setOpenDropdownIdx(null)
          triggerRefs.current[idx]?.focus()
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false)
        }
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdownIdx(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [openDropdownIdx, mobileMenuOpen])

  const isActivePath = (href: string) => {
    if (!href || href === '#') return false
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-midnight-navy text-white border-b border-white/10 shadow-sm"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spm-tangerine"
          aria-label={`${orgName} Home`}
        >
          <img
            src={logoUrl}
            alt={logoAlt}
            className="h-8 lg:h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          {visibleItems.map((item, idx) => {
            const visibleChildren = (item.children || []).filter((c) => !c.hidden)
            const hasChildren = visibleChildren.length > 0
            const itemHref = item.hasLink !== false ? resolveLinkHref(item.link) : '#'
            const isItemActive =
              (itemHref !== '#' && isActivePath(itemHref)) ||
              visibleChildren.some((c) => isActivePath(resolveLinkHref(c.link)))
            const isOpen = openDropdownIdx === idx

            return (
              <div
                key={item.id || `${item.label}-${idx}`}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdownIdx(idx)}
                onMouseLeave={() => hasChildren && setOpenDropdownIdx(null)}
              >
                <div className="flex items-center">
                  {hasChildren ? (
                    item.hasLink !== false && itemHref !== '#' ? (
                      <div className="flex items-center">
                        <Link
                          href={itemHref}
                          aria-current={isActivePath(itemHref) ? 'page' : undefined}
                          className={`px-2.5 py-2 text-xs font-bold tracking-wider uppercase transition-colors rounded-l-sm ${
                            isItemActive
                              ? 'text-tangerine-ember'
                              : 'text-white/90 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          ref={(el) => {
                            triggerRefs.current[idx] = el
                          }}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`nav-dropdown-${idx}`}
                          aria-label={`${item.label} submenu`}
                          onClick={() => setOpenDropdownIdx(isOpen ? null : idx)}
                          className={`p-1.5 text-white/80 hover:text-white transition-colors rounded-r-sm ${
                            isOpen ? 'text-tangerine-ember' : ''
                          }`}
                        >
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    ) : (
                      <button
                        ref={(el) => {
                          triggerRefs.current[idx] = el
                        }}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`nav-dropdown-${idx}`}
                        onClick={() => setOpenDropdownIdx(isOpen ? null : idx)}
                        className={`flex items-center gap-1 px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors rounded-sm ${
                          isItemActive || isOpen
                            ? 'text-tangerine-ember'
                            : 'text-white/90 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )
                  ) : (
                    <Link
                      href={itemHref}
                      aria-current={isActivePath(itemHref) ? 'page' : undefined}
                      className={`px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors rounded-sm ${
                        isItemActive
                          ? 'text-tangerine-ember'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>

                {/* Dropdown panel */}
                {hasChildren && isOpen && (
                  <div
                    id={`nav-dropdown-${idx}`}
                    className="absolute left-0 top-full pt-1 min-w-[260px] z-50"
                  >
                    <ul className="bg-white text-text-primary rounded-md shadow-xl border border-border-subtle py-2">
                      {visibleChildren.map((child, cIdx) => {
                        const childHref = resolveLinkHref(child.link)
                        const childActive = isActivePath(childHref)
                        return (
                          <li key={child.id || `${child.label}-${cIdx}`}>
                            <Link
                              href={childHref}
                              target={child.link?.newTab ? '_blank' : undefined}
                              rel={child.link?.newTab ? 'noopener noreferrer' : undefined}
                              aria-current={childActive ? 'page' : undefined}
                              className={`block px-4 py-2.5 text-sm transition-colors ${
                                childActive
                                  ? 'bg-tangerine-glow text-spm-tangerine font-bold'
                                  : 'text-text-primary hover:bg-porcelain-slate hover:text-deep-navy'
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Right utilities: Search + Contact + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {showSearch && (
            <Link
              href="/search"
              aria-label="Search website"
              className="p-2 text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </Link>
          )}

          <Link
            href={contactHref}
            target={contactButton?.newTab ? '_blank' : undefined}
            rel={contactButton?.newTab ? 'noopener noreferrer' : undefined}
            className="hidden sm:inline-flex items-center justify-center rounded bg-spm-tangerine px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-tangerine-ember transition-colors"
          >
            {contactLabel}
          </Link>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden p-2 text-white hover:bg-white/10 rounded-md transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden bg-deep-navy border-t border-white/10 px-4 py-4 max-h-[80vh] overflow-y-auto"
        >
          <ul className="space-y-1">
            {visibleItems.map((item, idx) => {
              const visibleChildren = (item.children || []).filter((c) => !c.hidden)
              const hasChildren = visibleChildren.length > 0
              const itemHref = item.hasLink !== false ? resolveLinkHref(item.link) : '#'
              const isExpanded = mobileOpenIdx === idx

              return (
                <li key={item.id || `mobile-${item.label}-${idx}`} className="border-b border-white/10 pb-1">
                  {hasChildren ? (
                    <div>
                      <div className="flex items-center justify-between">
                        {item.hasLink !== false && itemHref !== '#' ? (
                          <Link
                            href={itemHref}
                            className="flex-1 py-3 text-sm font-bold uppercase tracking-wider text-white"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setMobileOpenIdx(isExpanded ? null : idx)}
                            className="flex-1 text-left py-3 text-sm font-bold uppercase tracking-wider text-white"
                          >
                            {item.label}
                          </button>
                        )}
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`Toggle ${item.label} submenu`}
                          onClick={() => setMobileOpenIdx(isExpanded ? null : idx)}
                          className="p-2.5 text-white/80 hover:text-white"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {isExpanded && (
                        <ul className="pl-4 pb-2 space-y-1">
                          {visibleChildren.map((child, cIdx) => {
                            const childHref = resolveLinkHref(child.link)
                            return (
                              <li key={child.id || `mchild-${cIdx}`}>
                                <Link
                                  href={childHref}
                                  className="block py-2 text-sm text-white/85 hover:text-tangerine-ember"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={itemHref}
                      className="block py-3 text-sm font-bold uppercase tracking-wider text-white hover:text-tangerine-ember"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              )
            })}
            <li className="pt-3">
              <Link
                href={contactHref}
                className="block w-full text-center rounded bg-spm-tangerine px-4 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-tangerine-ember"
              >
                {contactLabel}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
