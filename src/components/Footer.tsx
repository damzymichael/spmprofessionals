import Image from 'next/image'
import Link from 'next/link'

import { footerLinks, site } from '@/content/site'
import { NewsletterForm } from './Forms'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-midnight-navy text-on-midnight-navy pt-section pb-gutter-xl border-t border-mid-navy">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <Image src="/spm_logo.png" alt="SPM Professionals" width={140} height={40} className="h-10 w-auto self-start" />
            <p className="font-body text-body-md text-on-midnight-navy/85 max-w-prose">{site.footerCopy}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-gutter-xs font-body text-body-sm text-on-midnight-navy/85">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-tangerine-ember inline-block py-1">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div id="newsletter" className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <NewsletterForm variant="dark" />
            <div className="pt-gutter-sm">
              <span className="font-mono text-caption text-on-midnight-navy/75">{site.social}</span>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-on-midnight-navy/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md font-caption text-caption text-on-midnight-navy/75">
          <span>© {year} SPM Professionals. All rights reserved.</span>
          <div className="flex items-center gap-gutter-lg">
            <Link href="/privacy" className="hover:text-on-midnight-navy">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-on-midnight-navy">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
