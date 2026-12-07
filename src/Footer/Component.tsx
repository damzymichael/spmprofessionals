import React from 'react'
import Link from 'next/link'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { resolveLinkHref, type LinkFieldValue } from '@/utilities/resolveLink'
import { NewsletterSignupForm } from '@/components/NewsletterSignupForm'

type FooterColumn = {
  id?: string | null
  heading: string
  links?: Array<{
    id?: string | null
    link?: LinkFieldValue
    hidden?: boolean | null
  }> | null
}

type FooterData = {
  columns?: FooterColumn[] | null
  legalLinks?: Array<{
    id?: string | null
    link?: LinkFieldValue
    hidden?: boolean | null
  }> | null
  showNewsletterSignup?: boolean | null
  newsletterHeading?: string | null
  newsletterBlurb?: string | null
}

type SiteSettingsData = {
  orgName?: string | null
  logoDark?: { url?: string | null; alt?: string | null } | null
  footerText?: string | null
  copyrightText?: string | null
  officialEmail?: string | null
  officialPhone?: string | null
  officeAddress?: string | null
  socialLinks?: Array<{ platform: string; url: string }> | null
}

export async function Footer() {
  let footerData: FooterData = {}
  let siteSettings: SiteSettingsData = {}

  try {
    footerData = (await getCachedGlobal('footer', 2)()) as FooterData
  } catch {
    footerData = {}
  }

  try {
    siteSettings = (await getCachedGlobal('site-settings' as never, 1)()) as unknown as SiteSettingsData
  } catch {
    siteSettings = {}
  }

  const currentYear = String(new Date().getFullYear())
  const rawCopyright =
    siteSettings?.copyrightText || `© ${currentYear} SPM Professionals. All rights reserved.`
  const copyright = rawCopyright.replace(/\{\{year\}\}/gi, currentYear)

  const columns = (footerData?.columns || []).filter((c) => c?.heading)
  const legalLinks = (footerData?.legalLinks || []).filter((l) => !l.hidden && l.link?.label)

  return (
    <footer className="bg-midnight-navy text-white border-t border-white/10 mt-auto">
      <div className="container py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Institutional Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src={siteSettings?.logoDark?.url || '/spm_logo.png'}
                alt={siteSettings?.logoDark?.alt || siteSettings?.orgName || 'SPM Professionals'}
                className="h-9 w-auto object-contain"
              />
            </Link>
            {siteSettings?.footerText && (
              <p className="text-sm leading-relaxed text-white/75">{siteSettings.footerText}</p>
            )}

            {/* Verified contact details — hidden when empty */}
            {(siteSettings?.officialEmail ||
              siteSettings?.officialPhone ||
              siteSettings?.officeAddress) && (
              <div className="pt-2 space-y-1 text-xs text-white/70">
                {siteSettings.officialEmail && (
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${siteSettings.officialEmail}`}
                      className="text-white hover:text-tangerine-ember underline"
                    >
                      {siteSettings.officialEmail}
                    </a>
                  </p>
                )}
                {siteSettings.officialPhone && <p>Tel: {siteSettings.officialPhone}</p>}
                {siteSettings.officeAddress && <p>{siteSettings.officeAddress}</p>}
              </div>
            )}

            {/* Social links */}
            {Array.isArray(siteSettings?.socialLinks) && siteSettings.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {siteSettings.socialLinks.map((s, i) => (
                  <a
                    key={`${s.platform}-${i}`}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-white/75 hover:text-tangerine-ember transition-colors"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            {columns.map((col, idx) => {
              const links = (col.links || []).filter((l) => !l.hidden && l.link?.label)
              return (
                <div key={col.id || `${col.heading}-${idx}`}>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-tangerine-ember mb-4">
                    {col.heading}
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {links.map((item, lIdx) => {
                      const href = resolveLinkHref(item.link)
                      return (
                        <li key={item.id || `fl-${lIdx}`}>
                          <Link
                            href={href}
                            target={item.link?.newTab ? '_blank' : undefined}
                            rel={item.link?.newTab ? 'noopener noreferrer' : undefined}
                            className="text-white/80 hover:text-white transition-colors"
                          >
                            {item.link?.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Newsletter Signup */}
          {footerData?.showNewsletterSignup !== false && (
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-tangerine-ember">
                {footerData?.newsletterHeading || 'SPM Newsletter'}
              </h2>
              {footerData?.newsletterBlurb && (
                <p className="text-sm text-white/75 leading-relaxed">
                  {footerData.newsletterBlurb}
                </p>
              )}
              <NewsletterSignupForm dark />
            </div>
          )}
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>{copyright}</p>
          {legalLinks.length > 0 && (
            <ul className="flex flex-wrap gap-5">
              {legalLinks.map((item, idx) => {
                const href = resolveLinkHref(item.link)
                return (
                  <li key={item.id || `legal-${idx}`}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {item.link?.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}
