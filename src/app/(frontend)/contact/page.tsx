import type { Metadata } from 'next'

import { ContactForm } from '@/components/Forms'
import { Icon, PageHero } from '@/components/ui'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact SPM Professionals │ Research, Advisory & Partnerships',
  description:
    'Contact SPM Professionals to discuss a project, request information about our research or learn more about working with SPM.',
}

const linkClass = 'hover:text-spm-tangerine underline-offset-2 hover:underline'

const toTel = (n: string) => `tel:+234${n.replace(/^0/, '')}`

const mapQuery = encodeURIComponent(site.contact.address + ', Nigeria')

const details: { icon: string; label: string; value: React.ReactNode }[] = [
  {
    icon: 'mail',
    label: 'Email',
    value: (
      <a href={`mailto:${site.contact.email}`} className={linkClass}>
        {site.contact.email}
      </a>
    ),
  },
  {
    icon: 'call',
    label: 'Telephone',
    value: (
      <span className="flex flex-col">
        {site.contact.phones.map((n) => (
          <a key={n} href={toTel(n)} className={linkClass}>
            {n}
          </a>
        ))}
      </span>
    ),
  },
  { icon: 'location_on', label: 'Office', value: site.contact.address },
  { icon: 'schedule', label: 'Business hours', value: site.contact.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact SPM Professionals"
        crumbs={[{ label: 'About', href: '/about' }, { label: 'Contact' }]}
        standfirst="We welcome enquiries from institutions, businesses, development organisations, researchers, prospective authors, reviewers and members of the media. Contact us to discuss a project, request information about our research or learn more about working with SPM."
      />
      <section id="contact-form" className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-deep-navy">Send us an enquiry</h2>
            <ContactForm />
          </div>
          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-deep-navy">Contact details</h2>
              <dl className="flex flex-col gap-gutter-md">
                {details.map((d) => (
                  <div key={d.label} className="flex gap-gutter-sm">
                    <Icon name={d.icon} className="text-[22px] text-spm-tangerine mt-0.5" />
                    <div className="flex flex-col">
                      <dt className="font-label text-label-sm uppercase tracking-wider text-text-secondary">{d.label}</dt>
                      <dd className="font-mono text-body-sm text-text-primary">{d.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border border-border-subtle rounded-md overflow-hidden aspect-[4/3]">
              <iframe
                title="SPM Professionals office location"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
