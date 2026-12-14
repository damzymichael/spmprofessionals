import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Icon, PageHero, Placeholder, cn } from '@/components/ui'
import { journalPages, type JournalBlock } from '@/content/journal'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return journalPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = journalPages.find((p) => p.slug === slug)
  if (!page) return {}
  return { title: `${page.title} │ SPM-JARD`, description: page.standfirst }
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function Block({ block }: { block: JournalBlock }) {
  const h = <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">{block.heading}</h2>
  switch (block.type) {
    case 'text':
      return (
        <>
          {h}
          {block.body.map((p) => (
            <p key={p} className="font-body text-body-lg text-text-secondary text-pretty">
              {p}
            </p>
          ))}
        </>
      )
    case 'placeholder':
      return (
        <>
          {h}
          <Placeholder>{block.body}</Placeholder>
        </>
      )
    case 'fields':
      return (
        <>
          {h}
          <dl className="flex flex-col divide-y divide-border-subtle border border-border-subtle rounded-md">
            {block.items.map((f) => (
              <div key={f.label} className="p-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-xs">
                <dt className="font-label text-label-md text-deep-navy">{f.label}</dt>
                <dd className="sm:col-span-2 font-mono text-body-sm text-text-secondary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul'
      return (
        <>
          {h}
          {block.intro && <p className="font-body text-body-lg text-text-secondary">{block.intro}</p>}
          <ListTag className={cn('grid grid-cols-1 gap-gutter-sm', !block.ordered && 'sm:grid-cols-2')}>
            {block.items.map((item, i) => (
              <li key={item} className="flex items-start gap-gutter-sm bg-soft-tint border border-border-subtle rounded-sm p-gutter-md font-body text-body-md">
                {block.ordered ? (
                  <span className="w-7 h-7 shrink-0 rounded-full bg-deep-navy text-on-secondary inline-flex items-center justify-center font-mono text-label-sm">
                    {i + 1}
                  </span>
                ) : (
                  <Icon name="check_box" className="text-[20px] text-spm-tangerine mt-0.5" />
                )}
                {item}
              </li>
            ))}
          </ListTag>
        </>
      )
    }
  }
}

export default async function JournalSubPage({ params }: Props) {
  const { slug } = await params
  const page = journalPages.find((p) => p.slug === slug)
  if (!page) notFound()

  return (
    <>
      <PageHero
        eyebrow="SPM-JARD"
        title={page.title}
        crumbs={[{ label: 'SPM Journal', href: '/journal' }, { label: page.title }]}
        standfirst={page.standfirst}
      />
      <section className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <nav aria-label="Journal sections" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-wider text-text-secondary">SPM-JARD</span>
              <ul className="flex flex-wrap lg:flex-col gap-gutter-sm lg:gap-gutter-xs lg:border-l lg:border-border-subtle">
                <li>
                  <Link href="/journal" className="block px-gutter-md py-gutter-xs rounded-full lg:rounded-none border lg:border-0 border-border-subtle bg-porcelain-slate lg:bg-transparent font-body text-body-md text-deep-navy lg:text-text-secondary hover:text-spm-tangerine hover:border-spm-tangerine">
                    About SPM-JARD
                  </Link>
                </li>
                {journalPages.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/journal/${p.slug}`}
                      aria-current={p.slug === slug ? 'page' : undefined}
                      className={cn(
                        'block px-gutter-md py-gutter-xs rounded-full lg:rounded-none border lg:border-0 lg:-ml-px lg:border-l-2 font-body text-body-md transition-colors',
                        p.slug === slug
                          ? 'bg-spm-tangerine text-white border-spm-tangerine lg:bg-transparent lg:text-deep-navy lg:font-bold'
                          : 'bg-porcelain-slate border-border-subtle text-deep-navy lg:bg-transparent lg:text-text-secondary lg:border-transparent hover:text-spm-tangerine hover:border-spm-tangerine',
                      )}
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="lg:col-span-9 flex flex-col gap-gutter-xl max-w-3xl">
            {page.blocks.map((b) => (
              <div key={b.heading} id={anchor(b.heading)} className="flex flex-col gap-gutter-md">
                <Block block={b} />
              </div>
            ))}
            <div className="pt-gutter-lg border-t border-border-subtle flex flex-wrap gap-gutter-md">
              <Link href="/contact" className="inline-flex items-center gap-1 font-label text-label-md text-deep-navy hover:text-spm-tangerine">
                Journal enquiries <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
