import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

async function importRedirects() {
  const csvPath = process.argv[2] || path.resolve(process.cwd(), 'docs/REDIRECT_MAP_TEMPLATE.csv')
  if (!fs.existsSync(csvPath)) {
    console.error(`CSV file not found: ${csvPath}`)
    process.exit(1)
  }

  const lines = fs
    .readFileSync(csvPath, 'utf-8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  if (lines.length <= 1) {
    console.log('No redirect rows found in CSV.')
    process.exit(0)
  }

  const payload = await getPayload({ config: configPromise })
  let created = 0
  let skipped = 0

  for (let i = 1; i < lines.length; i++) {
    const [from, to, typeRaw] = lines[i].split(',').map((s) => s.trim())
    if (!from || !to) continue

    const existing = await payload.find({
      collection: 'redirects',
      where: { from: { equals: from } },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      skipped++
      continue
    }

    await payload.create({
      collection: 'redirects',
      overrideAccess: true,
      data: {
        from,
        to: {
          type: 'custom',
          url: to,
        },
        ...(typeRaw ? { type: typeRaw } : {}),
      } as never,
    })
    created++
  }

  console.log(`Redirects import complete: ${created} created, ${skipped} skipped (already exist).`)
  process.exit(0)
}

importRedirects().catch((err) => {
  console.error('Redirect import failed:', err)
  process.exit(1)
})
