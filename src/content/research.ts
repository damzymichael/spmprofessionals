/**
 * Research publication types and helpers. Publications, their types and topics live in
 * Payload (collections `publications`, `publication-types`, `publication-topics`);
 * initial data is in src/seed/publications-data.ts.
 */

/** Which research listing page a publication type belongs to. */
export type ResearchSection = 'reports' | 'working-papers'

export type ResearchRecord = {
  id: string
  slug: string
  /** Type name, e.g. "Policy brief". */
  type: string
  typeSlug: string
  section: ResearchSection
  /** Optional note shown on the detail page for this type (e.g. working paper disclaimer). */
  notice?: string
  title: string
  /** Display date, e.g. "18 November 2026". */
  date: string
  /** YYYY-MM-DD, for sorting and filtering. */
  dateISO: string
  year: string
  /** Authors, or the programme the record is published under when no author is named. */
  byline: string
  series: string
  topic: string
  topicSlug: string
  sector?: string
  coverage?: string
  method?: string
  summary: string
  findings: string[]
  keywords: string[]
  citation: string
  identifier?: string
  download?: { url: string; filename: string; filesize?: number }
}

export type ResearchFilterOption = { slug: string; label: string }

export const researchSections: Record<ResearchSection, { label: string; href: string }> = {
  reports: { label: 'Reports', href: '/research/reports' },
  'working-papers': { label: 'Working Papers & Policy Briefs', href: '/research/working-papers' },
}

export const researchHref = (r: Pick<ResearchRecord, 'section' | 'slug'>) => `/research/${r.section}/${r.slug}`

export const formatResearchDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
