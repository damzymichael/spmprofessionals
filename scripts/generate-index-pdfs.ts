/**
 * Generates sample PDFs for each index from src/seed/indices-data.ts:
 *   <slug>-methodology.pdf, <slug>-technical-data.pdf, <slug>-release-briefing.pdf
 * plus test-download.pdf, written to src/seed/files/.
 *
 * Run: npm run generate:index-pdfs
 *
 * The documents are clearly marked as illustrative samples. They are attached
 * by the seed in development only and are never published by the production seed.
 * No dependencies: a minimal PDF 1.4 writer using the standard Helvetica fonts.
 */
import fs from 'fs'
import path from 'path'

import { indexLimitations, indexMethod } from '../src/content/site'
import { indexSeedData, type IndexSeed } from '../src/seed/indices-data'

const OUT = path.resolve(process.cwd(), 'src/seed/files')
const W = 595.28
const H = 841.89
const M = 56
const TANGERINE = [1, 0.333, 0]
const NAVY = [0.059, 0.125, 0.212]
const GREY = [0.353, 0.396, 0.471]

// ---------- minimal PDF writer ----------

const WIN_ANSI: Record<string, number> = {
  '—': 0x97, '–': 0x96, '·': 0xb7, '’': 0x92, '‘': 0x91, '“': 0x93, '”': 0x94, '•': 0x95, '…': 0x85,
}
const enc = (t: string) =>
  [...t]
    .map((c) => {
      const code = WIN_ANSI[c] ?? (c.charCodeAt(0) < 256 ? c.charCodeAt(0) : 0x3f)
      const ch = String.fromCharCode(code)
      return ch === '(' || ch === ')' || ch === '\\' ? `\\${ch}` : ch
    })
    .join('')
const width = (t: string, size: number, bold = false) => t.length * size * (bold ? 0.56 : 0.51)
const rgb = (c: number[]) => c.map((v) => v.toFixed(3)).join(' ')

class Doc {
  pages: string[] = []
  ops: string[] = []
  y = 0
  constructor(private docTitle: string, private code: string) {
    this.newPage()
  }
  newPage() {
    if (this.ops.length) this.pages.push(this.ops.join('\n'))
    this.ops = []
    // header bar
    this.rect(0, H - 6, W, 6, TANGERINE)
    this.text(`SPM ECONOMIC INTELLIGENCE  ·  ${this.code}`, M, H - 34, 8, true, GREY)
    this.text('SAMPLE — ILLUSTRATIVE, NOT FOR CITATION', W - M - width('SAMPLE — ILLUSTRATIVE, NOT FOR CITATION', 8, true), H - 34, 8, true, TANGERINE)
    this.line(M, H - 44, W - M, H - 44, [0.886, 0.91, 0.941])
    this.y = H - 76
  }
  rect(x: number, y: number, w: number, h: number, color: number[]) {
    this.ops.push(`${rgb(color)} rg ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)
  }
  line(x1: number, y1: number, x2: number, y2: number, color: number[]) {
    this.ops.push(`${rgb(color)} RG 0.8 w ${x1} ${y1} m ${x2} ${y2} l S`)
  }
  text(t: string, x: number, y: number, size: number, bold = false, color = NAVY) {
    this.ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb(color)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${enc(t)}) Tj ET`)
  }
  ensure(space: number) {
    if (this.y - space < M + 30) this.newPage()
  }
  wrap(t: string, size: number, maxW: number, bold = false) {
    const lines: string[] = []
    let cur = ''
    for (const word of t.split(/\s+/)) {
      const next = cur ? `${cur} ${word}` : word
      if (width(next, size, bold) > maxW && cur) {
        lines.push(cur)
        cur = word
      } else cur = next
    }
    if (cur) lines.push(cur)
    return lines
  }
  para(t: string, { size = 10.5, bold = false, color = NAVY, indent = 0, gap = 8 } = {}) {
    const lh = size * 1.45
    for (const l of this.wrap(t, size, W - 2 * M - indent, bold)) {
      this.ensure(lh)
      this.text(l, M + indent, this.y, size, bold, color)
      this.y -= lh
    }
    this.y -= gap
  }
  heading(t: string) {
    this.ensure(40)
    this.y -= 6
    this.rect(M, this.y - 2, 3, 14, TANGERINE)
    this.text(t, M + 10, this.y, 13, true)
    this.y -= 24
  }
  bullets(items: string[]) {
    for (const it of items) {
      this.ensure(16)
      this.text('•', M + 4, this.y, 10.5, true, TANGERINE)
      this.para(it, { indent: 16, gap: 2 })
    }
    this.y -= 6
  }
  title(main: string, sub: string) {
    this.para(main, { size: 22, bold: true, gap: 4 })
    this.para(sub, { size: 12, color: GREY, gap: 14 })
  }
  notice(t: string) {
    const lines = this.wrap(t, 9.5, W - 2 * M - 24)
    const h = lines.length * 14 + 16
    this.ensure(h + 10)
    this.rect(M, this.y - h + 12, W - 2 * M, h, [1, 0.969, 0.929])
    this.rect(M, this.y - h + 12, 3, h, TANGERINE)
    let y = this.y - 2
    for (const l of lines) {
      this.text(l, M + 14, y, 9.5, false, [0.604, 0.204, 0.071])
      y -= 14
    }
    this.y -= h + 10
  }
  table(head: string[], rows: string[][], cols: number[]) {
    const rowH = 20
    const draw = (cells: string[], bold: boolean, shade: boolean) => {
      this.ensure(rowH + 4)
      if (shade) this.rect(M, this.y - 6, W - 2 * M, rowH, [0.969, 0.973, 0.98])
      let x = M + 8
      cells.forEach((c, i) => {
        this.text(c, x, this.y, 9.5, bold, bold ? GREY : NAVY)
        x += cols[i]
      })
      this.y -= rowH
    }
    draw(head, true, true)
    rows.forEach((r, i) => draw(r, false, i % 2 === 1))
    this.y -= 10
  }
  bytes() {
    this.pages.push(this.ops.join('\n'))
    const n = this.pages.length
    // footers
    this.pages = this.pages.map(
      (p, i) =>
        `${p}\nBT /F1 8 Tf ${rgb(GREY)} rg ${M} 32 Td (${enc(`${this.docTitle}  ·  spmprofessionals.org`)}) Tj ET\nBT /F1 8 Tf ${rgb(GREY)} rg ${W - M - 40} 32 Td (${enc(`Page ${i + 1} of ${n}`)}) Tj ET`,
    )
    const objs: string[] = []
    objs.push('<< /Type /Catalog /Pages 2 0 R >>')
    const kids = this.pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')
    objs.push(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`)
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    this.pages.forEach((content, i) => {
      objs.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`,
      )
      objs.push(`<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`)
    })
    objs.push(`<< /Title (${enc(this.docTitle)}) /Author (SPM Professionals) /Producer (SPM sample generator) >>`)
    let out = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'
    const offsets: number[] = []
    objs.forEach((o, i) => {
      offsets.push(Buffer.byteLength(out, 'latin1'))
      out += `${i + 1} 0 obj\n${o}\nendobj\n`
    })
    const xref = Buffer.byteLength(out, 'latin1')
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`
    out += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${objs.length} 0 R >>\nstartxref\n${xref}\n%%EOF\n`
    return Buffer.from(out, 'latin1')
  }
}

// ---------- documents ----------

const SAMPLE_NOTICE =
  'Sample document generated for testing the website download flow. Values are illustrative, taken from the prototype series, and must not be cited. The confirmed document will replace this file at first release.'

function methodology(ix: IndexSeed) {
  const d = new Doc(`${ix.code} Methodology document (sample)`, ix.code)
  d.title(`${ix.code} — ${ix.name}`, 'Methodology document · Draft v0.1')
  d.notice(SAMPLE_NOTICE)
  d.heading('Purpose')
  d.para(ix.purpose)
  d.heading('Conceptual framework')
  d.para(ix.framework)
  d.heading('Coverage and frequency')
  d.para(`Coverage: ${ix.coverage}.`, { gap: 2 })
  d.para(`Release frequency: ${ix.frequency}.`)
  d.heading('Dimensions')
  ix.dimensions.forEach((dim, n) => {
    d.para(`${n + 1}. ${dim.name}`, { bold: true, gap: 2 })
    d.para(dim.body, { indent: 14, color: GREY })
  })
  d.heading('Construction method')
  d.bullets(indexMethod)
  d.heading('Limitations')
  d.bullets(indexLimitations)
  d.heading('How to cite')
  d.para(`SPM Professionals (year). ${ix.code} — ${ix.name}, Draft v0.1. SPM Economic Intelligence, Abuja. Series version and release date must be quoted.`)
  return d.bytes()
}

function technicalData(ix: IndexSeed) {
  const d = new Doc(`${ix.code} Technical data file (sample)`, ix.code)
  d.title(`${ix.code} — ${ix.name}`, 'Technical data file · Draft v0.1')
  d.notice(SAMPLE_NOTICE)
  d.heading('Series')
  d.para(`Unit: index points. ${ix.seriesNote}.`, { color: GREY })
  const rows = ix.series.map((p, i) => {
    const prev = ix.series[i - 1]
    const ch = prev ? p.value - prev.value : null
    return [p.period, p.value.toFixed(1), ch === null ? '—' : `${ch >= 0 ? '+' : ''}${ch.toFixed(1)}`, 'Illustrative']
  })
  d.table(['Period', 'Value', 'Change', 'Status'], rows, [120, 110, 110, 120])
  d.heading('Latest reading')
  d.para(`${ix.latest.period}: ${ix.latest.value} (${ix.latest.change} on previous release).`)
  d.heading('Indicator groups')
  d.table(['Dimension', 'Description'], ix.dimensions.map((x) => [x.name, x.body.slice(0, 70)]), [150, 330])
  d.heading('Sources and data vintage')
  d.para('National statistical releases, central bank and fiscal data, and SPM survey work. The confirmed file lists each indicator, its exact source, the data vintage and any flagged gaps. Missing values are flagged and never silently interpolated.')
  return d.bytes()
}

function releaseBriefing(ix: IndexSeed) {
  const s = ix.series
  const first = s[0]
  const last = s[s.length - 1]
  const hi = s.reduce((a, b) => (b.value > a.value ? b : a))
  const lo = s.reduce((a, b) => (b.value < a.value ? b : a))
  const net = last.value - first.value
  const d = new Doc(`${ix.code} Release briefing (sample)`, ix.code)
  d.title(`${ix.code} release briefing — ${ix.latest.period}`, `${ix.name} · Draft v0.1`)
  d.notice(SAMPLE_NOTICE)
  d.ensure(90)
  d.rect(M, d.y - 58, W - 2 * M, 70, [0.059, 0.125, 0.212])
  d.text('LATEST READING', M + 18, d.y - 8, 8, true, TANGERINE)
  d.text(`${ix.latest.value}`, M + 18, d.y - 42, 30, true, [1, 1, 1])
  d.text(`${ix.latest.change} on previous release  ·  ${ix.latest.period}`, M + 140, d.y - 36, 11, false, [1, 1, 1])
  d.y -= 90
  d.heading('Headlines')
  d.bullets([
    `${ix.code} stands at ${ix.latest.value} in ${ix.latest.period}, ${ix.latest.change} on the previous release.`,
    `Over the series (${first.period} to ${last.period}) the index moved ${net >= 0 ? 'up' : 'down'} ${Math.abs(net).toFixed(1)} points.`,
    `Series high: ${hi.value} (${hi.period}). Series low: ${lo.value} (${lo.period}).`,
  ])
  d.heading('What the index measures')
  d.para(ix.purpose)
  d.heading('Reading this release')
  d.para('The index describes conditions, not causes, and is not a forecast. Read dimension-level values alongside the headline, and quote the series version and release date when citing.')
  d.heading('Enquiries')
  d.para('Data and media enquiries: hello@spmprofessionals.org')
  return d.bytes()
}

function testFile() {
  const d = new Doc('Test download (sample)', 'TEST')
  d.title('Test download', 'Sample PDF for testing uploads and downloads')
  d.notice('This file exists only to test the document upload and download flow in the Payload admin and on index pages. Upload it to any index download slot, then check that the slot changes from "Not yet available" to a working download.')
  d.heading('Checklist')
  d.bullets([
    'Admin: Research > Indices > choose an index > Release & downloads tab.',
    'Upload this file into the Methodology document slot and save.',
    'Open /research/indices/<slug>: the row shows Download with the file size.',
    'Remove the file and save: the row shows "Not yet available".',
  ])
  return d.bytes()
}

fs.mkdirSync(OUT, { recursive: true })
const write = (name: string, buf: Buffer) => {
  fs.writeFileSync(path.join(OUT, name), buf)
  console.log(`  ${name}  ${(buf.length / 1024).toFixed(1)} KB`)
}
console.log(`Writing sample PDFs to ${path.relative(process.cwd(), OUT)}`)
for (const ix of indexSeedData) {
  write(`${ix.slug}-methodology.pdf`, methodology(ix))
  write(`${ix.slug}-technical-data.pdf`, technicalData(ix))
  write(`${ix.slug}-release-briefing.pdf`, releaseBriefing(ix))
}
write('test-download.pdf', testFile())
