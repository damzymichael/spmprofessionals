import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon } from '@/components/ui'

export const metadata: Metadata = {
  title: 'SPM-Academy — Coming Soon',
  description: 'SPM-Academy, the learning arm of SPM Professionals, is coming soon.',
}

export default function AcademyPage() {
  return (
    <section className="relative overflow-hidden bg-porcelain-slate text-text-primary min-h-[85vh] flex items-center pt-28 lg:pt-36 pb-section">
      {/* Decorative tangerine glows */}
      <div aria-hidden="true" className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-spm-tangerine/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-24 w-[22rem] h-[22rem] rounded-full bg-spm-tangerine/10 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-md bg-spm-tangerine text-white">
          <Icon name="school" className="text-[34px]" />
        </span>
        <span className="font-label text-label-sm uppercase tracking-[0.3em] text-spm-tangerine">
          Knowledge &amp; Engagement
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-balance">
          SPM-Academy is coming soon
        </h1>
        <p className="font-standfirst text-body-md lg:text-standfirst text-text-secondary text-pretty max-w-prose">
          We are building a learning platform for researchers, analysts and professionals, with
          practical programmes in economics, data and policy. Check back soon for programmes and
          registration details.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-sm pt-gutter-sm">
          <Link
            href="/contact"
            className="inline-flex items-center gap-gutter-xs min-h-11 px-gutter-lg rounded-sm bg-spm-tangerine text-on-primary font-label text-label-lg hover:bg-tangerine-ember transition-colors"
          >
            Get in touch
            <Icon name="arrow_forward" className="text-[18px]" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center min-h-11 px-gutter-lg rounded-sm border border-text-primary/30 bg-surface font-label text-label-lg hover:border-spm-tangerine hover:text-spm-tangerine transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}
