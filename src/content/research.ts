export type ResearchRecord = {
  slug: string
  type: 'Report' | 'Working paper'
  title: string
  date: string
  /** Authors, or the programme the record is published under when no author is named. */
  byline: string
  series: string
  topic: string
  sector: string
  coverage: string
  method?: string
  summary: string
  findings: string[]
  keywords: string[]
  citation: string
}

export const reports: ResearchRecord[] = [
  {
    slug: 'fiscal-space-revenue-performance-nigerian-states',
    type: 'Report',
    title: 'Fiscal space and revenue performance in Nigerian states: a diagnostic',
    date: '18 November 2026',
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
    keywords: ['Fiscal space', 'Revenue mobilisation', 'Subnational finance', 'Expenditure rigidity'],
    citation:
      'SPM Professionals (2026). Fiscal space and revenue performance in Nigerian states: a diagnostic. SPM Economic Intelligence, Abuja.',
  },
  {
    slug: 'climate-risk-disclosure-readiness',
    type: 'Report',
    title: 'Climate risk disclosure readiness among Nigerian financial institutions',
    date: '12 August 2026',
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
  },
  {
    slug: 'subnational-debt-sustainability-framework',
    type: 'Report',
    title: 'Subnational debt sustainability: a framework for state governments',
    date: '19 May 2026',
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
  },
]

export const workingPapers: ResearchRecord[] = [
  {
    slug: 'credit-conditions-small-firm-growth',
    type: 'Working paper',
    title: 'Credit conditions and small-firm growth: evidence from three states',
    date: '21 October 2026',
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
  },
  {
    slug: 'womens-enterprise-formality-access-to-finance',
    type: 'Working paper',
    title: "Women's enterprise formality and access to finance",
    date: '8 July 2026',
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
  },
  {
    slug: 'labour-market-transitions-young-graduates',
    type: 'Working paper',
    title: 'Labour market transitions among young graduates',
    date: '9 April 2026',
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
  },
]

export const researchHref = (r: ResearchRecord) =>
  `/research/${r.type === 'Report' ? 'reports' : 'working-papers'}/${r.slug}`
