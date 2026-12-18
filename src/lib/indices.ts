import type { IndexDownload, IndexInfo } from '@/content/site'
import type { Document, Index } from '@/payload-types'

const ACCENTS: Record<string, string> = {
  navy: 'border-t-midnight-navy',
  tangerine: 'border-t-spm-tangerine',
  ember: 'border-t-tangerine-ember',
}

const DOWNLOAD_LABELS: { key: IndexDownload['key']; label: string }[] = [
  { key: 'methodology', label: 'Methodology document' },
  { key: 'technicalData', label: 'Technical data file' },
  { key: 'releaseBriefing', label: 'Release briefing' },
]

function toDownload(key: IndexDownload['key'], label: string, file: unknown): IndexDownload {
  const doc = file && typeof file === 'object' ? (file as Document) : null
  return {
    key,
    label,
    url: doc?.url ?? null,
    filename: doc?.filename ?? null,
    filesize: doc?.filesize ?? null,
  }
}

function toIndexInfo(doc: Index): IndexInfo {
  const l = doc.latest
  return {
    code: doc.code,
    slug: doc.slug,
    accent: ACCENTS[doc.accent ?? 'navy'] ?? ACCENTS.navy,
    name: doc.name,
    purpose: doc.purpose,
    coverage: doc.coverage,
    frequency: doc.frequency,
    framework: doc.framework,
    dimensions: (doc.dimensions ?? []).map((d) => ({ name: d.name, body: d.body })),
    latest:
      l?.period && typeof l.value === 'number'
        ? { period: l.period, value: l.value, change: l.change ?? '' }
        : null,
    series: (doc.series ?? []).map((p) => ({ period: p.period, value: p.value })),
    seriesNote: doc.seriesNote ?? '',
    version: doc.version ?? null,
    releaseDate: doc.releaseDate ?? null,
    downloads: DOWNLOAD_LABELS.map(({ key, label }) => toDownload(key, label, doc.downloads?.[key])),
  }
}

async function payloadClient() {
  // Imported lazily so a missing DB (e.g. during `next build`) degrades to the
  // empty state instead of failing the build.
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  return getPayload({ config })
}

/** Published indices in display order. Returns [] if the CMS is unreachable. */
export async function getIndices(): Promise<IndexInfo[]> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'indices',
      where: { published: { equals: true } },
      sort: 'order',
      depth: 1,
      limit: 50,
      pagination: false,
    })
    return res.docs.map(toIndexInfo)
  } catch (err) {
    console.error('[indices] Could not load indices from Payload:', err)
    return []
  }
}

export async function getIndex(slug: string): Promise<IndexInfo | null> {
  try {
    const payload = await payloadClient()
    const res = await payload.find({
      collection: 'indices',
      where: { and: [{ slug: { equals: slug } }, { published: { equals: true } }] },
      depth: 1,
      limit: 1,
    })
    return res.docs[0] ? toIndexInfo(res.docs[0]) : null
  } catch (err) {
    console.error(`[indices] Could not load index "${slug}" from Payload:`, err)
    return null
  }
}
