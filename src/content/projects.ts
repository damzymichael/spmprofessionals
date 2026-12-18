/**
 * Project record types and page copy. The records themselves live in Payload
 * (collection `projects`); initial data is in src/seed/projects-data.ts.
 */

export type ProjectStatus = 'ongoing' | 'completed'

export type Project = {
  title: string
  sector: string
  status: ProjectStatus
  /** SPM's role on the assignment. */
  role: string
  period: string
  location: string
  client: string
}

export const projectsIntro = {
  eyebrow: 'Project records',
  title: 'Completed and ongoing assignments.',
  body: 'Filter by sector, status or keyword. Each record states the SPM role and whether the client has approved disclosure.',
}
