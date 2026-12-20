/**
 * Research publication types, topics and publications (from the SPM Insight Hub research library).
 *
 * Seeded by `npm run seed` (part of `npm run build`, so Vercel deployments seed production).
 * Types and topics are matched by name, publications by slug. Existing records are never
 * changed, so edits and additions made in the admin are kept.
 */

export type PublicationTypeSeed = {
  name: string
  pluralName: string
  section: 'reports' | 'working-papers'
  notice?: string
}

export const publicationTypeSeedData: PublicationTypeSeed[] = [
  { name: 'Report', pluralName: 'Reports', section: 'reports' },
  {
    name: 'Working paper',
    pluralName: 'Working papers',
    section: 'working-papers',
    notice:
      'Preliminary analysis circulated for comment. Working papers are not peer reviewed and their conclusions may change.',
  },
  { name: 'Policy brief', pluralName: 'Policy briefs', section: 'working-papers' },
  { name: 'Dataset', pluralName: 'Datasets', section: 'reports' },
]

export const publicationTopicSeedData: string[] = [
  'Climate & environment',
  'Enterprise finance',
  'Health economics',
  'Labour & skills',
  'Public finance',
]

export type PublicationSeed = {
  slug: string
  /** Name of a publication type above. */
  type: string
  /** Name of a topic above. */
  topic: string
  title: string
  /** YYYY-MM-DD */
  date: string
  byline: string
  series: string
  sector: string
  coverage: string
  method?: string
  summary: string
  findings: string[]
  keywords: string[]
  citation: string
}

export const publicationSeedData: PublicationSeed[] = [
  {
    slug: 'fiscal-space-revenue-performance-nigerian-states',
    type: 'Report',
    title: 'Fiscal space and revenue performance in Nigerian states: a diagnostic',
    byline: 'SPM Economic Intelligence',
    series: 'SPM Economic Intelligence',
    topic: 'Public finance',
    sector: 'Public sector',
    coverage: 'Nigerian states (comparative review)',
    summary:
      'Compares revenue mobilisation, expenditure rigidity and borrowing headroom across Nigerian states, and sets out a framework for sequencing reform that separates structural from cyclical constraints and shows what a state can change within a single budget cycle.',
    findings: [
      'Growth in internally generated revenue is concentrated in a few line items, leaving most states exposed to a single revenue shock.',
      'Recurrent commitments absorb most realised revenue, limiting room for capital spending.',
      'Debt-service capacity varies more than headline debt stock; maturity structure matters more than the total.',
      'Revenue administration, not rate setting, explains most of the variation in collection performance.',
      'Sequenced reform — data, then administration, then rate changes — is more durable than attempting all three at once.',
    ],
    keywords: [
      'Fiscal space',
      'Revenue mobilisation',
      'Subnational finance',
      'Expenditure rigidity',
    ],
    citation:
      'SPM Professionals (2026). Fiscal space and revenue performance in Nigerian states: a diagnostic. SPM Economic Intelligence, Abuja.',
    date: '2026-11-18',
  },
  {
    slug: 'credit-conditions-small-firm-growth',
    type: 'Working paper',
    title: 'Credit conditions and small-firm growth: evidence from three states',
    byline: 'Onyebuchi Ejimofor, SPM Economic Intelligence',
    series: 'SPM Working Papers',
    topic: 'Enterprise finance',
    sector: 'Financial services',
    coverage: 'Three states',
    method: 'Firm-level survey combined with lender interviews.',
    summary:
      'Examines how collateral requirements, loan tenor and documentation costs shape small-firm growth in three states. Combining a firm-level survey with lender interviews, it finds that tenor, not the headline interest rate, is the binding constraint for firms above a minimum size.',
    findings: [
      'Tenor is the binding constraint for firms with an established trading record.',
      'Collateral requirements exclude firms whose assets are held informally.',
      'Documentation costs are fixed and fall hardest on the smallest borrowers.',
      'Lender risk appetite responds more to sector concentration than to firm-level performance.',
    ],
    keywords: ['SME finance', 'Credit constraints', 'Collateral', 'Firm growth'],
    citation:
      'Ejimofor, O. (2026). Credit conditions and small-firm growth: evidence from three states. SPM Working Paper. SPM Professionals, Abuja.',
    date: '2026-10-21',
  },
  {
    slug: 'costing-primary-health-care-north-central',
    type: 'Policy brief',
    title: 'Costing primary health care delivery in the North Central zone',
    byline: 'SPM Professionals',
    series: 'SPM Policy Briefs',
    topic: 'Health economics',
    sector: 'Health',
    coverage: 'North Central zone, Nigeria',
    method: 'Facility-level costing model with stated service-volume and price assumptions.',
    summary:
      'Sets out a facility-level costing model for a basic primary health care package, stating its assumptions and service volumes so that a state can revise them as prices and utilisation change.',
    findings: [
      'Staffing and medicines account for the largest share of the cost of the package.',
      'Unit costs fall as utilisation rises, up to a threshold, and then flatten.',
      'Costing without a utilisation assumption understates the financing gap.',
      'Gaps in facility-level data are the main constraint on precise costing.',
    ],
    keywords: ['Health financing', 'Costing', 'Primary care', 'Benefit package'],
    citation:
      'SPM Professionals (2026). Costing primary health care delivery in the North Central zone. SPM Policy Brief, Abuja.',
    date: '2026-09-15',
  },
  {
    slug: 'climate-risk-disclosure-readiness',
    type: 'Report',
    title: 'Climate risk disclosure readiness among Nigerian financial institutions',
    byline: 'SPM Research',
    series: 'SPM Research',
    topic: 'Climate & environment',
    sector: 'Financial services',
    coverage: 'Nigeria — banks and insurers',
    summary:
      'Assesses how ready Nigerian banks and insurers are to disclose climate-related risk across governance, strategy, risk management and metrics, distinguishing data that is genuinely unavailable from data that is simply unreported.',
    findings: [
      'Governance structures are further advanced than measurement capability.',
      'Portfolio exposure estimates rely on sector proxies rather than borrower-level data.',
      'Few institutions hold the physical-risk data needed for scenario analysis.',
      'Disclosure quality is limited more by data infrastructure than by willingness to report.',
    ],
    keywords: ['Climate risk', 'Disclosure', 'TCFD', 'Transition finance'],
    citation:
      'SPM Professionals (2026). Climate risk disclosure readiness among Nigerian financial institutions. SPM Research, Abuja.',
    date: '2026-08-12',
  },
  {
    slug: 'womens-enterprise-formality-access-to-finance',
    type: 'Working paper',
    title: "Women's enterprise formality and access to finance",
    byline: 'Olayinka Abimbola',
    series: 'SPM Working Papers',
    topic: 'Enterprise finance',
    sector: 'Enterprise',
    coverage: 'Women-owned enterprises',
    method: 'Survey evidence and analysis of lender documentation requirements.',
    summary:
      'Examines how formalisation relates to credit access for women-owned enterprises, using survey evidence and lender documentation requirements. Formalisation helps only where its costs are offset by market access, not through registration alone.',
    findings: [
      'Registration alone does not change lender decisions.',
      'Market access, not formality, drives the improvement in credit terms.',
      'Compliance costs fall hardest on the smallest enterprises.',
      'Group lending structures stand in for collateral where documentation is thin.',
    ],
    keywords: ['Women-owned enterprises', 'Formalisation', 'Credit access', 'MSME'],
    citation:
      "Abimbola, O. (2026). Women's enterprise formality and access to finance. SPM Working Paper. SPM Professionals, Abuja.",
    date: '2026-07-08',
  },
  {
    slug: 'public-investment-management-appraisal-practice',
    type: 'Policy brief',
    title: 'Public investment management: a review of appraisal practice',
    byline: 'SPM Professionals',
    series: 'SPM Policy Briefs',
    topic: 'Public finance',
    sector: 'Public sector',
    coverage: 'Public capital projects',
    method: 'Review of project appraisal and selection practice.',
    summary:
      'Reviews how capital projects are appraised and selected in practice, and recommends appraisal thresholds, the publication of appraisals and standardised cost-benefit templates.',
    findings: [
      'Appraisal is often carried out after the decision to proceed has already been taken.',
      'Standard templates shorten appraisal time without lowering quality.',
      'Publishing appraisals is the most effective single accountability measure.',
      'Maintenance obligations are rarely costed at the approval stage.',
    ],
    keywords: ['Public investment', 'Appraisal', 'Cost-benefit', 'Capital budgeting'],
    citation:
      'SPM Professionals (2026). Public investment management: a review of appraisal practice. SPM Policy Brief, Abuja.',
    date: '2026-06-24',
  },
  {
    slug: 'subnational-debt-sustainability-framework',
    type: 'Report',
    title: 'Subnational debt sustainability: a framework for state governments',
    byline: 'SPM Economic Intelligence',
    series: 'SPM Economic Intelligence',
    topic: 'Public finance',
    sector: 'Public sector',
    coverage: 'State governments',
    summary:
      'A framework for judging state-level debt sustainability that accounts for revenue volatility, maturity structure and contingent liabilities, with a template a state can maintain without external support.',
    findings: [
      'Headline debt-to-revenue ratios understate risk where revenue is volatile.',
      'Maturity structure explains most short-term distress episodes.',
      'Contingent liabilities are rarely quantified at the approval stage.',
      'A simple template that is maintained outperforms a sophisticated model that is abandoned.',
    ],
    keywords: ['Debt sustainability', 'Subnational', 'Contingent liabilities', 'Fiscal rules'],
    citation:
      'SPM Professionals (2026). Subnational debt sustainability: a framework for state governments. SPM Economic Intelligence, Abuja.',
    date: '2026-05-19',
  },
  {
    slug: 'labour-market-transitions-young-graduates',
    type: 'Working paper',
    title: 'Labour market transitions among young graduates',
    byline: 'SPM Professionals',
    series: 'SPM Working Papers',
    topic: 'Labour & skills',
    sector: 'Education',
    coverage: 'Graduates of three institutions',
    summary:
      'Tracks how graduates of three institutions move from education into work, separating unemployment, underemployment and informal engagement, and argues that the standard unemployment measure hides most of the adjustment that actually takes place.',
    findings: [
      'Most adjustment happens through informality rather than open unemployment.',
      'Field of study explains less variation than institution and network access.',
      'First-job quality predicts later earnings better than how quickly the first job is found.',
      'Standard labour force measures understate graduate underemployment.',
    ],
    keywords: ['Graduate employment', 'Labour market', 'Underemployment', 'Informality'],
    citation:
      'SPM Professionals (2026). Labour market transitions among young graduates. SPM Working Paper, Abuja.',
    date: '2026-04-09',
  },
]
