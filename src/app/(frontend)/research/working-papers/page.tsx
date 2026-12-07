import React from 'react'
import type { Metadata } from 'next'
import { ResearchLibraryView, type LibrarySearchParams } from '@/components/ResearchLibraryView'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Working Papers & Policy Briefs',
  description:
    'Working papers and policy briefs communicate emerging analysis, research findings and policy implications.',
}

export default async function WorkingPapersPage({
  searchParams,
}: {
  searchParams: Promise<LibrarySearchParams>
}) {
  const sp = await searchParams
  return (
    <ResearchLibraryView
      title="Working Papers & Policy Briefs"
      description="Working papers and policy briefs communicate emerging analysis, research findings and policy implications. Working papers may present ongoing or preliminary research and are identified as such. Policy briefs translate evidence into concise findings and options for decision-makers."
      breadcrumbLabel="Working Papers & Policy Briefs"
      basePath="/research/working-papers"
      defaultTypes={['working-paper', 'policy-brief']}
      searchParams={sp}
    />
  )
}
