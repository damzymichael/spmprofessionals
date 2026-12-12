/**
 * Project records. Copy taken verbatim from the SPM Insight Hub
 * (https://spm-insight-hub.base44.app/track-record/projects). Newest first.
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

export const projects: Project[] = [
  {
    title: 'MSME growth programme design for a development finance institution',
    sector: 'Enterprise development',
    status: 'ongoing',
    role: 'Programme design and results framework',
    period: '2025–2026',
    location: 'National',
    client: 'Client withheld — disclosure not approved',
  },
  {
    title: 'Climate risk screening framework for a commercial bank',
    sector: 'Climate & environment',
    status: 'ongoing',
    role: 'Framework design and indicator development',
    period: '2025–2026',
    location: 'Lagos',
    client: 'Client confidential',
  },
  {
    title: 'Public finance management diagnostic for a subnational government',
    sector: 'Public finance',
    status: 'completed',
    role: 'Diagnostic and reform sequencing',
    period: '2025',
    location: 'North Central Nigeria',
    client: 'Client withheld — disclosure not approved',
  },
  {
    title: 'Health financing review for a state health ministry',
    sector: 'Health economics',
    status: 'completed',
    role: 'Financing analysis and costing',
    period: '2024',
    location: 'North Central Nigeria',
    client: 'Client withheld — disclosure not approved',
  },
  {
    title: 'Economic diversification strategy for a state investment agency',
    sector: 'Economic policy',
    status: 'completed',
    role: 'Strategy and sector analysis',
    period: '2024',
    location: 'South East Nigeria',
    client: 'Client withheld — disclosure not approved',
  },
  {
    title: 'Value chain assessment for an agribusiness investor',
    sector: 'Agriculture',
    status: 'completed',
    role: 'Feasibility and market assessment',
    period: '2024',
    location: 'Kano',
    client: 'Client confidential',
  },
  {
    title: "Enterprise capability programme for a manufacturers' association",
    sector: 'Enterprise development',
    status: 'completed',
    role: 'Programme design and delivery',
    period: '2023',
    location: 'Lagos',
    client: 'Client withheld — disclosure not approved',
  },
  {
    title: 'Independent evaluation of a youth employment programme',
    sector: 'Monitoring & evaluation',
    status: 'completed',
    role: 'Independent evaluator',
    period: '2023',
    location: 'National',
    client: 'Client withheld — disclosure not approved',
  },
]

/** The three records featured on the base44 homepage, in its order. */
export const featuredProjects = [projects[1], projects[0], projects[2]]
