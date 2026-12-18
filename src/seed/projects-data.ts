/**
 * Project records as currently published (copy from the SPM Insight Hub), newest first.
 *
 * Seeded into the `projects` collection by `npm run seed`, which runs as part of
 * `npm run build` (so Vercel deployments seed production). Only records whose
 * title is not already in the database are created; existing records are never
 * changed, so edits made in the admin (/admin/collections/projects) are kept.
 *
 * featuredOrder: position on the home page (1–3), or null if not featured.
 */
import type { Project } from '../content/projects'

export type ProjectSeed = Project & { featuredOrder: number | null }

export const projectSeedData: ProjectSeed[] = [
  {
    title: 'MSME growth programme design for a development finance institution',
    sector: 'Enterprise development',
    status: 'ongoing',
    role: 'Programme design and results framework',
    period: '2025–2026',
    location: 'National',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: 2,
  },
  {
    title: 'Climate risk screening framework for a commercial bank',
    sector: 'Climate & environment',
    status: 'ongoing',
    role: 'Framework design and indicator development',
    period: '2025–2026',
    location: 'Lagos',
    client: 'Client confidential',
    featuredOrder: 1,
  },
  {
    title: 'Public finance management diagnostic for a subnational government',
    sector: 'Public finance',
    status: 'completed',
    role: 'Diagnostic and reform sequencing',
    period: '2025',
    location: 'North Central Nigeria',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: 3,
  },
  {
    title: 'Health financing review for a state health ministry',
    sector: 'Health economics',
    status: 'completed',
    role: 'Financing analysis and costing',
    period: '2024',
    location: 'North Central Nigeria',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: null,
  },
  {
    title: 'Economic diversification strategy for a state investment agency',
    sector: 'Economic policy',
    status: 'completed',
    role: 'Strategy and sector analysis',
    period: '2024',
    location: 'South East Nigeria',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: null,
  },
  {
    title: 'Value chain assessment for an agribusiness investor',
    sector: 'Agriculture',
    status: 'completed',
    role: 'Feasibility and market assessment',
    period: '2024',
    location: 'Kano',
    client: 'Client confidential',
    featuredOrder: null,
  },
  {
    title: "Enterprise capability programme for a manufacturers' association",
    sector: 'Enterprise development',
    status: 'completed',
    role: 'Programme design and delivery',
    period: '2023',
    location: 'Lagos',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: null,
  },
  {
    title: 'Independent evaluation of a youth employment programme',
    sector: 'Monitoring & evaluation',
    status: 'completed',
    role: 'Independent evaluator',
    period: '2023',
    location: 'National',
    client: 'Client withheld — disclosure not approved',
    featuredOrder: null,
  },
]
