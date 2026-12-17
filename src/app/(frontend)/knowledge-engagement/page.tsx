import type { Metadata } from 'next'
import Link from 'next/link'

import { Icon, PageHero, Section } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Knowledge & Engagement',
  description:
    'Knowledge & Engagement at SPM Professionals: the Paul Alaje Colloquium and SPM-Academy.',
}

const items = [
  {
    title: 'Paul Alaje Colloquium',
    body: 'A platform for policy dialogue, bringing together economists, policymakers and practitioners on the issues shaping Nigeria and Africa.',
    href: 'https://tpacolloquium.org',
    external: true,
    icon: 'forum',
    cta: 'Visit tpacolloquium.org',
  },
  {
    title: 'SPM-Academy',
    body: 'Practical learning programmes in economics, data and policy for researchers, analysts and professionals. Coming soon.',
    href: '/academy',
    external: false,
    icon: 'school',
    cta: 'Learn more',
  },
]

export default function KnowledgeEngagementPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Knowledge & Engagement' }]}
        title="Knowledge & Engagement"
        standfirst="Through dialogue and learning, we share evidence and build capacity beyond our advisory work."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {items.map((it) => (
            <Link
              key={it.title}
              href={it.href}
              {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:border-black hover:shadow-lg"
            >
              <span className="w-12 h-12 rounded-sm inline-flex items-center justify-center bg-tangerine-glow text-spm-tangerine group-hover:bg-spm-tangerine group-hover:text-white transition-colors">
                <Icon name={it.icon} className="text-[26px]" />
              </span>
              <h2 className="font-title text-title-lg text-text-primary group-hover:text-white transition-colors">
                {it.title}
              </h2>
              <p className="font-body text-body-md text-text-secondary group-hover:text-white/85 transition-colors">
                {it.body}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 font-label text-label-md text-spm-tangerine">
                {it.cta}
                <Icon name={it.external ? 'open_in_new' : 'arrow_forward'} className="text-[18px]" />
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
