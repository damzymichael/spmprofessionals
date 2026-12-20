import {
  formatResearchDate,
  type ResearchFilterOption,
  type ResearchRecord,
  type ResearchSection,
} from '@/content/research'
import type { Document, Publication, PublicationTopic, PublicationType } from '@/payload-types'
import type { Where } from 'payload'

async function payloadClient() {
  // Imported lazily so an unreachable DB degrades to the empty state instead of crashing the page.
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
}

const toRecord = (d: Publication): ResearchRecord | null => {
  const type = typeof d.type === 'object' ? (d.type as PublicationType) : null
  const topic = typeof d.topic === 'object' ? (d.topic as PublicationTopic) : null
  if (!type || !topic) return null
  const file = typeof d.file === 'object' && d.file ? (d.file as Document) : null
  const dateISO = d.date.slice(0, 10)
  return {
    id: String(d.id),
    slug: d.slug ?? String(d.id),
    type: type.name,
    typeSlug: type.slug ?? '',
    section: type.section,
    notice: type.notice ?? undefined,
    title: d.title,
    date: formatResearchDate(dateISO),
    dateISO,
    year: dateISO.slice(0, 4),
    byline: d.byline,
    series: d.series,
    topic: topic.name,
    topicSlug: topic.slug ?? '',
    sector: d.sector ?? undefined,
    coverage: d.coverage ?? undefined,
    method: d.method ?? undefined,
    summary: d.summary,
    findings: (d.findings ?? []).map((f) => f.text),
    keywords: (d.keywords ?? []).map((k) => k.keyword),
    citation: d.citation,
    identifier: d.identifier ?? undefined,
    download: file?.url
      ? { url: file.url, filename: file.filename ?? 'publication.pdf', filesize: file.filesize ?? undefined }
      : undefined,
  }
}

/** Published publications, newest first, optionally for one research page. Returns [] if the CMS is unreachable. */
export async function getPublications({
  section,
  limit,
}: { section?: ResearchSection; limit?: number } = {}): Promise<ResearchRecord[]> {
  try {
    const payload = await payloadClient()
    const where: Where = section
      ? { and: [{ published: { equals: true } }, { 'type.section': { equals: section } }] }
      : { published: { equals: true } }
    const res = await payload.find({
      collection: 'publications',
      where,
      sort: '-date',
      depth: 1,
      ...(limit ? { limit } : { pagination: false }),
    })
    return res.docs.map(toRecord).filter((r): r is ResearchRecord => r !== null)
  } catch (err) {
    console.error('[research] Could not load publications from Payload:', err)
    return []
  }
}

/** One published publication by slug, only if its type belongs to the given research page. */
export async function getPublication(section: ResearchSection, slug: string): Promise<ResearchRecord | null> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'publications',
      where: { and: [{ slug: { equals: slug } }, { published: { equals: true } }] },
      depth: 1,
      limit: 1,
    })
    const record = res.docs[0] ? toRecord(res.docs[0]) : null
    return record?.section === section ? record : null
  } catch (err) {
    console.error('[research] Could not load publication from Payload:', err)
    return null
  }
}

/** Filter options for a research page: its publication types, and all topics. */
export async function getResearchFilters(
  section: ResearchSection,
): Promise<{ types: ResearchFilterOption[]; topics: ResearchFilterOption[] }> {
  try {
    const payload = await payloadClient()
    const [types, topics] = await Promise.all([
      payload.find({
        collection: 'publication-types',
        where: { section: { equals: section } },
        sort: 'order',
        depth: 0,
        pagination: false,
      }),
      payload.find({ collection: 'publication-topics', sort: 'name', depth: 0, pagination: false }),
    ])
    return {
      types: types.docs.map((t) => ({ slug: t.slug ?? String(t.id), label: t.pluralName })),
      topics: topics.docs.map((t) => ({ slug: t.slug ?? String(t.id), label: t.name })),
    }
  } catch (err) {
    console.error('[research] Could not load research filters from Payload:', err)
    return { types: [], topics: [] }
  }
}
