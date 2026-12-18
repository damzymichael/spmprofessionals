import { journalPages } from './journal'
import { indexSeedData as indices } from '../seed/indices-data'
import { insightCategories, services, site, trackRecordSections } from './site'

export type SearchEntry = { title: string; href: string; type: string; excerpt: string }

export const searchIndex: SearchEntry[] = [
  { title: 'Home', href: '/', type: 'Page', excerpt: site.description },
  {
    title: 'About SPM Professionals',
    href: '/about',
    type: 'Page',
    excerpt: 'Who we are, vision, mission and values, leadership team and institutional partnerships.',
  },
  {
    title: 'Careers',
    href: '/about/careers',
    type: 'Page',
    excerpt: 'Jobs, internships, fellowships, consultancy and volunteer opportunities at SPM Professionals.',
  },
  { title: 'Contact', href: '/contact', type: 'Page', excerpt: 'Contact SPM Professionals to discuss a project or enquiry.' },
  { title: 'Services', href: '/services', type: 'Page', excerpt: 'Research, advisory and development services.' },
  ...services.map((s) => ({
    title: s.title,
    href: `/services/${s.slug}`,
    type: 'Service',
    excerpt: `${s.summary} ${s.capabilities.join(', ')}`,
  })),
  { title: 'Research', href: '/research', type: 'Page', excerpt: 'Applied research, reports, working papers and funded projects.' },
  {
    title: 'SPM Economic Intelligence',
    href: '/research/economic-intelligence',
    type: 'Research',
    excerpt: 'Index development, quantitative analysis, research publications and data-led communication.',
  },
  ...indices.map((i) => ({
    title: `${i.code} index profile`,
    href: `/research/indices/${i.slug}`,
    type: 'Index',
    excerpt: `${i.code} — SPM Economic Intelligence index profile, methodology and releases.`,
  })),
  { title: 'Reports', href: '/research/reports', type: 'Research', excerpt: 'Detailed research, analysis and recommendations.' },
  {
    title: 'Working Papers & Policy Briefs',
    href: '/research/working-papers',
    type: 'Research',
    excerpt: 'Emerging analysis, research findings and policy implications.',
  },
  { title: 'Funded Projects', href: '/research/projects', type: 'Research', excerpt: 'Research and development projects with partners.' },
  {
    title: 'SPM Journal (SPM-JARD)',
    href: '/journal',
    type: 'Journal',
    excerpt: 'SPM Journal of Applied Research and Development — aims, scope and publication information.',
  },
  ...journalPages.map((p) => ({ title: `${p.title} — SPM-JARD`, href: `/journal/${p.slug}`, type: 'Journal', excerpt: p.standfirst })),
  { title: 'Paul Alaje Colloquium', href: 'https://tpacolloquium.org', type: 'Knowledge & Engagement', excerpt: 'Colloquium editions, programmes and proceedings.' },
  { title: 'SPM-Academy', href: '/academy', type: 'Knowledge & Engagement', excerpt: 'SPM-Academy is coming soon.' },
  { title: 'Insights', href: '/insight', type: 'Insight', excerpt: 'Analysis, commentary and the SPM newsletter.' },
  ...insightCategories.map((c) => ({ title: c.title, href: `/insight/${c.slug}`, type: 'Insight', excerpt: c.description })),
  { title: 'Track Record', href: '/track-record', type: 'Page', excerpt: 'Experience, projects, case studies and impact.' },
  ...trackRecordSections.map((t) => ({ title: t.title, href: `/track-record/${t.slug}`, type: 'Track Record', excerpt: t.intro })),
  { title: 'Privacy Policy', href: '/privacy', type: 'Legal', excerpt: 'How SPM Professionals handles personal information.' },
  { title: 'Terms of Use', href: '/terms', type: 'Legal', excerpt: 'Terms governing use of this website.' },
]
