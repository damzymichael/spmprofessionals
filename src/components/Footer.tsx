import Image from 'next/image'
import Link from 'next/link'
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

import { services, site } from '@/content/site'
import { NewsletterForm } from './Forms'

const usefulLinks = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact us', href: '/contact' },
]

const socials = [
  { label: 'Facebook', href: site.socialLinks.facebook, Icon: FaFacebook },
  { label: 'LinkedIn', href: site.socialLinks.linkedin, Icon: FaLinkedin },
  { label: 'X', href: site.socialLinks.x, Icon: FaXTwitter },
  { label: 'Instagram', href: site.socialLinks.instagram, Icon: FaInstagram },
]

const linkClass =
  'inline-block py-1 transition-[color,transform] duration-200 hover:text-spm-tangerine hover:translate-x-1'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-black text-on-midnight-navy">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl pt-section pb-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <Image
            src="/spm_logo.png"
            alt="SPM Professionals"
            width={210}
            height={60}
            className="h-14 lg:h-16 w-auto self-start"
          />
          <p className="font-body text-body-md text-on-midnight-navy/85 max-w-prose">
            {site.footerCopy}
          </p>
        </div>

        <nav aria-label="Our services" className="lg:col-span-3 flex flex-col gap-gutter-md">
          <h2 className="font-label text-label-lg uppercase text-spm-tangerine">Our Services</h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-midnight-navy">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Useful links" className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h2 className="font-label text-label-lg uppercase text-spm-tangerine">Useful Links</h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-midnight-navy">
            {usefulLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div id="newsletter" className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="bg-[#1b1b1b]">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md font-body text-body-md">
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-xs sm:gap-gutter-lg">
            <span>© 2011 - {year} SPM Professionals</span>
            <span className="flex items-center gap-gutter-md text-body-sm text-on-midnight-navy/70">
              <Link href="/privacy" className="transition-colors hover:text-spm-tangerine">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-spm-tangerine">
                Terms of Use
              </Link>
            </span>
          </div>
          <ul className="flex items-center gap-gutter-lg">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SPM Professionals on ${label}`}
                  className="inline-flex text-spm-tangerine transition-[color,transform] duration-200 hover:text-on-midnight-navy hover:scale-110 active:scale-95"
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
