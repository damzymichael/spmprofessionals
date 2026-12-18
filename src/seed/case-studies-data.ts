/**
 * Case studies as published on the SPM Insight Hub (/track-record/case-studies).
 *
 * Seeded into the `case-studies` collection by `npm run seed` (part of `npm run build`,
 * so Vercel deployments seed production). Matched by title; existing records are never
 * changed, so edits made in the admin are kept.
 */
export type CaseStudySeed = {
  title: string
  sector: string
  role: string
  period: string
  location: string
  client?: string
  challenge: string
  approach: string
  outputs: string[]
  outcome: string
  limitations: string
}

const WITHHELD = 'Withheld — disclosure not approved'

export const caseStudySeedData: CaseStudySeed[] = [
  {
    title: 'Public finance management diagnostic for a subnational government',
    sector: 'Public finance',
    role: 'Diagnostic and reform sequencing',
    period: '2025',
    location: 'North Central Nigeria',
    client: WITHHELD,
    challenge:
      'Revenue was reconciled across three systems that did not agree, and budget execution reports arrived too late to inform in-year decisions.',
    approach:
      'Rebuilt twelve months of transactions, mapped where reconciliation broke down, and set up a monthly reconciliation routine with treasury staff before proposing any system change.',
    outputs: ['Diagnostic report', 'Costed reform roadmap', 'Treasury reconciliation template'],
    outcome:
      'The finance ministry adopted the reconciliation template and now produces a monthly budget execution report within ten working days of month end. The reform roadmap was approved, with its first two phases costed.',
    limitations:
      'The diagnostic covered systems and processes, not staffing. Sustaining the improvement depends on the reconciliation role remaining staffed.',
  },
  {
    title: 'Health financing review for a state health ministry',
    sector: 'Health economics',
    role: 'Financing analysis and costing',
    period: '2024',
    location: 'North Central Nigeria',
    client: WITHHELD,
    challenge:
      'The ministry could not state what its benefit package cost, and financing was tracked in three ledgers that were never consolidated.',
    approach:
      'Mapped financing channels down to facility level, rebuilt the cost of the package using utilisation assumptions, and tested three financing scenarios.',
    outputs: [
      'Financing and costing model',
      'Benefit package costing note',
      'Prioritisation options for the annual health budget',
    ],
    outcome:
      'The model was used in the next budget cycle to justify a reallocation toward primary care. The ministry retained the model together with a documented assumptions register.',
    limitations:
      'Facility-level utilisation data was incomplete, so unit costs are presented as ranges. Improvements in health outcomes cannot be attributed to the costing work.',
  },
  {
    title: "Enterprise capability programme for a manufacturers' association",
    sector: 'Enterprise development',
    role: 'Programme design and delivery',
    period: '2023',
    location: 'Lagos',
    client: WITHHELD,
    challenge:
      'Earlier training had drawn high attendance but produced no observable change in practice, and members could not set out the cost structure of their product lines.',
    approach:
      "Built the programme around each firm's own costing problem. Participants worked with their own data, and application was assessed three months after delivery.",
    outputs: ['Curriculum', 'Facilitator materials', 'Participant assessments', 'Follow-up plan'],
    outcome:
      'Participating firms produced a costed product line for the first time, and the association adopted the assessment instrument for later cohorts. Three months on, a majority of participants had applied at least one costing routine.',
    limitations:
      'Follow-up covered a single cohort and there was no counterfactual, so the change cannot be attributed to the programme alone.',
  },
  {
    title: 'Independent evaluation of a youth employment programme',
    sector: 'Monitoring & evaluation',
    role: 'Independent evaluator',
    period: '2023',
    location: 'National',
    client: WITHHELD,
    challenge:
      'There was no baseline, the three delivery partners defined employment differently, and reporting counted attendance as an outcome.',
    approach:
      'Reconstructed a baseline from partner records, harmonised the definition of employment, and built a retrospective comparison group from the same recruitment pools.',
    outputs: ['Inception report', 'Data collection instruments', 'Evaluation report', 'Management response matrix'],
    outcome:
      'The evaluation found measurable employment effects at two of three sites and no detectable effect at the third, where delivery had been interrupted. The management response matrix was adopted for the next phase.',
    limitations:
      'The comparison group was constructed retrospectively rather than randomised, so selection effects cannot be fully ruled out.',
  },
]
