import type { Metadata } from 'next'
import { Crimson_Pro, Lato, Spline_Sans_Mono } from 'next/font/google'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { site } from '@/content/site'
import './globals.css'

const crimsonPro = Crimson_Pro({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-crimson-pro', display: 'swap' })
const lato = Lato({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-lato', display: 'swap' })
const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
})

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SPM Professionals │ Economic Research, Policy Advisory & Development Solutions',
    template: '%s │ SPM Professionals',
  },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website', locale: 'en_GB' },
  icons: { icon: [{ url: '/spm_logo.png', sizes: '32x32' }, { url: '/spm_logo.png', type: 'image/svg+xml' }] },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${crimsonPro.variable} ${lato.variable} ${splineSansMono.variable}`}>
      <head>
        {/* Icon font uses display=block so ligature names never flash as text */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
        />
      </head>
      <body className="bg-surface text-text-primary font-body antialiased min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded focus:bg-spm-tangerine focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-on-primary"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
