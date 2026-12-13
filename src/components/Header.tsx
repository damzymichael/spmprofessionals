'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { mainNav } from '@/content/site'
import { Icon, cn } from './ui'

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  const base = href.split('#')[0]
  return pathname === base || pathname.startsWith(base + '/')
}

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  // Close menus on navigation (state adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMobileOpen(false)
    setOpenMenu(null)
    setSearchOpen(false)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
        setSearchOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 bg-black text-on-midnight-navy border-b border-white',
      )}
    >
      <div className="w-full px-gutter-md lg:px-gutter-xl h-16 lg:h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <Link
          href="/"
          className="flex items-center shrink-0 rounded-sm"
          aria-label="SPM Professionals home"
        >
          <Image
            src="/spm_logo.png"
            alt="SPM Professionals"
            width={120}
            height={36}
            className="h-8 lg:h-9 w-auto"
            priority
          />
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-gutter-lg"
        >
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href)
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-block font-label text-label-sm uppercase tracking-wider py-gutter-xs border-b-2 transition-colors hover:text-spm-tangerine active:scale-95',
                    active ? 'border-spm-tangerine' : 'border-transparent',
                  )}
                >
                  {item.label}
                </Link>
              )
            }
            const open = openMenu === item.label
            return (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <div className="group/nav flex items-center">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => {
                      setOpenMenu(null)
                      e.currentTarget.blur()
                    }}
                    className={cn(
                      'inline-block font-label text-label-sm uppercase tracking-wider py-gutter-xs border-b-2 transition-colors hover:text-spm-tangerine active:scale-95',
                      active ? 'border-spm-tangerine' : 'border-transparent',
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={`Show ${item.label} menu`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setOpenMenu(open ? null : item.label)
                    }}
                    className="inline-flex items-center hover:text-spm-tangerine"
                  >
                    <Icon
                      name="expand_more"
                      className={cn(
                        'text-[16px] transition-[transform,color] group-hover/nav:text-spm-tangerine',
                        open && 'rotate-180 text-spm-tangerine',
                      )}
                    />
                  </button>
                </div>
                <div
                  className={cn(
                    'absolute top-full pt-3 w-80',
                    item.alignRight ? 'right-0' : 'left-1/2 -translate-x-1/2',
                    open ? 'block' : 'hidden group-focus-within:block',
                  )}
                >
                  <ul className="bg-surface text-text-primary border border-border-subtle rounded-md shadow-lg py-2 px-1.5 flex flex-col gap-1">
                    {item.children.map((child) => (
                      <li key={child.href + child.label}>
                        <Link
                          href={child.href}
                          onClick={(e) => {
                            // Close the dropdown: clear hover/click state and drop focus so
                            // group-focus-within no longer keeps it visible.
                            setOpenMenu(null)
                            e.currentTarget.blur()
                          }}
                          className="block px-4 py-2.5 rounded-sm text-body-md text-center text-text-primary hover:bg-spm-tangerine hover:text-white focus-visible:bg-spm-tangerine focus-visible:text-white transition-colors"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm lg:gap-gutter-md shrink-0">
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-sm border border-current/25 hover:border-spm-tangerine transition-colors"
          >
            <Icon name={searchOpen ? 'close' : 'search'} className="text-[20px]" />
          </button>
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center min-h-11 px-gutter-md lg:px-gutter-lg py-gutter-xs rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember transition-[background-color,transform] duration-200 hover:scale-[1.03] active:scale-95"
          >
            Contact
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center min-w-11 min-h-11 rounded-sm border border-current/25"
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="text-[24px]" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden bg-surface text-text-primary border-t border-border-subtle px-gutter-md py-gutter-md max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <ul className="divide-y divide-border-subtle font-label text-label-md text-deep-navy">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href)
              const expanded = mobileSection === item.label
              return (
                <li key={item.label}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={cn(
                        'flex-1 flex items-center min-h-11 uppercase',
                        active && 'text-spm-tangerine',
                      )}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`Show ${item.label} links`}
                        onClick={() => setMobileSection(expanded ? null : item.label)}
                        className="min-w-11 min-h-11 inline-flex items-center justify-center"
                      >
                        <Icon
                          name="expand_more"
                          className={cn(
                            'text-[20px] transition-transform',
                            expanded && 'rotate-180',
                          )}
                        />
                      </button>
                    )}
                  </div>
                  {item.children && expanded && (
                    <ul className="pb-gutter-sm pl-gutter-md flex flex-col">
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="flex items-center min-h-10 font-body text-body-sm text-text-secondary hover:text-spm-tangerine, hover:underline"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
            <li className="sm:hidden pt-gutter-sm">
              <Link
                href="/contact"
                className="flex items-center justify-center min-h-11 rounded-sm bg-spm-tangerine text-on-primary"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}

      {searchOpen && (
        <div
          id="header-search-panel"
          className="bg-surface text-text-primary border-t border-border-subtle"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-md">
            <form
              role="search"
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md"
              onSubmit={(e) => {
                e.preventDefault()
                const q = new FormData(e.currentTarget).get('q')?.toString() ?? ''
                router.push(`/search?q=${encodeURIComponent(q)}`)
              }}
            >
              <label htmlFor="global-search-input" className="sr-only">
                Search
              </label>
              <div className="relative flex-1 flex items-center">
                <Icon
                  name="search"
                  className="text-[20px] text-text-secondary absolute left-3 pointer-events-none"
                />
                <input
                  id="global-search-input"
                  name="q"
                  type="search"
                  autoFocus
                  placeholder="Search research, reports, insights, projects and pages…"
                  className="w-full min-h-11 pl-10 pr-gutter-md py-gutter-sm rounded-sm bg-soft-tint border border-border-subtle text-body-md text-text-primary placeholder:text-text-secondary focus:border-deep-navy focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="min-h-11 px-gutter-lg rounded-sm bg-midnight-navy text-on-secondary font-label text-label-md hover:bg-mid-navy"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  )
}
