import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export default async function BeforeDashboard() {
  let pendingItems: Array<{ collection: string; label: string; title: string; id: string; status: string }> = []
  let incompleteIndices: Array<{ id: string; acronym: string }> = []

  try {
    const payload = await getPayload({ config: configPromise })

    const collectionsToCheck = [
      { slug: 'pages', label: 'Pages' },
      { slug: 'services', label: 'Services' },
      { slug: 'publications', label: 'Publications' },
      { slug: 'insights', label: 'Insights' },
      { slug: 'projects', label: 'Projects' },
      { slug: 'case-studies', label: 'Case Studies' },
    ]

    const results = await Promise.allSettled(
      collectionsToCheck.map((c) =>
        payload.find({
          collection: c.slug as never,
          where: {
            approvalStatus: { not_equals: 'approved' },
          } as never,
          limit: 5,
          overrideAccess: true,
        }),
      ),
    )

    results.forEach((res, idx) => {
      if (res.status !== 'fulfilled') return
      const col = collectionsToCheck[idx]
      for (const raw of res.value.docs || []) {
        const doc = raw as { id: string; title?: string; approvalStatus?: string }
        pendingItems.push({
          collection: col.slug,
          label: col.label,
          title: doc.title || 'Untitled',
          id: doc.id,
          status: doc.approvalStatus || 'draft',
        })
      }
    })

    const idxRes = await payload.find({
      collection: 'indices' as never,
      limit: 10,
      overrideAccess: true,
    })
    incompleteIndices = ((idxRes.docs || []) as Array<{ id: string; acronym: string; fullName?: string }>).filter(
      (i) => !i.fullName || !i.fullName.trim(),
    )
  } catch {
    // Render gracefully if DB is not ready
  }

  return (
    <div
      style={{
        background: '#F0F4F9',
        border: '1px solid #E2E8F0',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px',
      }}
    >
      <h2 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0F2036' }}>
        SPM Professionals — Content Readiness Overview
      </h2>
      <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#5A6578' }}>
        Items below are awaiting SPM approval or required fields before launch.
      </p>

      {incompleteIndices.length > 0 && (
        <div
          style={{
            background: '#FFF7ED',
            border: '1px solid #FDBA74',
            borderRadius: '6px',
            padding: '12px',
            marginBottom: '12px',
            fontSize: '13px',
            color: '#9A3412',
          }}
        >
          <strong>Indices missing Approved Full Name ({incompleteIndices.length}):</strong>{' '}
          {incompleteIndices.map((i, idx) => (
            <React.Fragment key={i.id}>
              {idx > 0 && ', '}
              <Link href={`/admin/collections/indices/${i.id}`} style={{ textDecoration: 'underline' }}>
                {i.acronym}
              </Link>
            </React.Fragment>
          ))}
        </div>
      )}

      {pendingItems.length > 0 ? (
        <div style={{ fontSize: '13px', color: '#111317' }}>
          <strong>Records with Approval Status ≠ Approved (showing up to 30):</strong>
          <ul style={{ margin: '8px 0 0 18px', padding: 0 }}>
            {pendingItems.slice(0, 15).map((item) => (
              <li key={`${item.collection}-${item.id}`} style={{ marginBottom: '4px' }}>
                <Link
                  href={`/admin/collections/${item.collection}/${item.id}`}
                  style={{ color: '#0F2036', fontWeight: 600 }}
                >
                  [{item.label}] {item.title}
                </Link>{' '}
                <span style={{ color: '#5A6578' }}>({item.status})</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p style={{ margin: 0, fontSize: '13px', color: '#166534' }}>
          All checked records are marked Approved.
        </p>
      )}
    </div>
  )
}
