import React from 'react'
import type { Metadata } from 'next'
import { ResearchLibraryView, type LibrarySearchParams } from '@/components/ResearchLibraryView'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Research Reports',
  description:
    'Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth.',
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<LibrarySearchParams>
}) {
  const sp = await searchParams
  return (
    <ResearchLibraryView
      title="Research Reports"
      description="Our reports present detailed research, analysis and recommendations on issues relevant to economic performance, public policy, institutional development and sustainable growth. Reports may be produced through commissioned assignments, collaborative research or SPM’s independent research programme."
      breadcrumbLabel="Reports"
      basePath="/research/reports"
      defaultTypes={['report']}
      searchParams={sp}
    />
  )
}
