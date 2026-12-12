/**
 * Insight articles. Copy taken verbatim from the SPM Insight Hub
 * (https://spm-insight-hub.base44.app/insight). Newest first.
 */

export type InsightArticle = {
  slug: string
  /** Matches a slug in `insightCategories` (src/content/site.ts). */
  category: string
  title: string
  standfirst: string
  author: string
  role: string
  /** ISO date, used for sorting and <time dateTime>. */
  date: string
  readingTime: string
  intro: string
  sections: { heading: string; body: string }[]
}

export const insightDisclaimer =
  'Insight pieces are editorial analysis by SPM researchers. They are not peer-reviewed journal articles and do not represent an official position of any client institution.'

export const insightArticles: InsightArticle[] = [
  {
    slug: 'what-the-latest-inflation-print-tells-us',
    category: 'economic-insights',
    title: 'What the latest inflation print does and does not tell us',
    standfirst:
      'A single month of price data is a signal, not a verdict. Three things to read before drawing a conclusion about where inflation is going.',
    author: 'Dr. Paul Alaje',
    role: 'Chief Economist',
    date: '2026-11-24',
    readingTime: '6 minutes',
    intro:
      'Inflation releases are read as verdicts. They are better understood as one observation in a noisy series, and the difference matters for any institution setting prices, wages or budgets on the strength of them.',
    sections: [
      {
        heading: 'Separate the level from the direction',
        body: 'The headline rate tells you where prices are relative to a year ago. The month-on-month figure tells you what is happening now. These can point in opposite directions for months at a time, and policy that responds only to the annual rate will consistently arrive late.',
      },
      {
        heading: 'Look at what is moving',
        body: 'Food and energy dominate most household baskets, and both are volatile for reasons that have little to do with domestic demand. A core measure that strips them out is not more truthful — it answers a different question. Institutions should state which question they are answering.',
      },
      {
        heading: 'Check the base',
        body: 'A fall in the annual rate can occur while prices continue to rise. Base effects produce exactly this pattern, and it is routinely mistaken for relief. The level of the index, not only its rate of change, is what households experience.',
      },
      {
        heading: 'What this means for decisions',
        body: 'For budgeting, use the level and a range. For pricing, use the trend in the components you actually buy. For policy, wait for the second observation before treating a month as a turning point — and say publicly what would change your mind.',
      },
    ],
  },
  {
    slug: 'three-questions-before-borrowing',
    category: 'policy-perspectives',
    title: 'Three questions every state should ask before borrowing',
    standfirst: 'Debt is not the problem. Debt without a maturity plan, a revenue assumption and a maintenance obligation is.',
    author: 'SPM Economic Intelligence',
    role: 'Research team',
    date: '2026-11-18',
    readingTime: '5 minutes',
    intro:
      'States borrow for defensible reasons: infrastructure gaps, arrears and timing mismatches between revenue and obligation. The difficulty is rarely the decision to borrow. It is the three questions that are not asked before the facility is signed.',
    sections: [
      {
        heading: 'First: what is the maturity against the revenue cycle?',
        body: 'A facility that matures before the asset generates revenue, or before the revenue base is broadened, converts an investment into a liquidity problem. Maturity structure explains more short-term distress than headline debt stock.',
      },
      {
        heading: 'Second: which revenue line repays it?',
        body: 'If the answer is “IGR growth”, the follow-up is which line, by how much, and what has to change administratively for that to happen. Revenue projections without an administration plan are aspirations with a repayment schedule attached.',
      },
      {
        heading: 'Third: what does it cost to keep?',
        body: 'The maintenance obligation on a completed asset is a recurring cost that is rarely costed at approval. A project that cannot be maintained is a depreciating liability with a ceremonial opening.',
      },
      {
        heading: 'A practical test',
        body: 'Before approving a facility, publish the three answers. Where a state cannot answer one of them, the sequencing is wrong — not the ambition.',
      },
    ],
  },
  {
    slug: 'why-momentum-and-stability-move-apart',
    category: 'data-stories',
    title: 'Reading the index: why momentum and stability move apart',
    standfirst:
      'Activity can accelerate while resilience falls. The two series are designed to be read together, not as alternatives.',
    author: 'Onyebuchi Ejimofor',
    role: 'Data Analyst & Research Associate',
    date: '2026-11-11',
    readingTime: '7 minutes',
    intro:
      'It is tempting to treat economic performance as a single number that goes up or down. The index family deliberately separates two questions that are usually conflated: how fast conditions are changing, and how well the economy can absorb a shock.',
    sections: [
      {
        heading: 'The two series',
        body: 'Momentum tracks the pace and direction of activity across output, prices, credit and trade. Stability tracks buffers and volatility across fiscal, monetary, external and real-sector dimensions. One is a rate of change; the other is a measure of capacity to withstand change.',
      },
      {
        heading: 'Why they diverge',
        body: 'Growth financed by short-term borrowing raises momentum and lowers stability. Revenue diversification raises stability without moving momentum much in the first year. Because the two respond to different policies on different timelines, a period of rising momentum with falling stability is a warning, not a contradiction.',
      },
      {
        heading: 'How to read the chart',
        body: 'Start with the direction of each series over four quarters, not one. Then look at the dimension-level values: a composite that is flat can conceal a sharp deterioration in one dimension offset by improvement in another.',
      },
      {
        heading: 'The caveat',
        body: 'The series on this site are illustrative and demonstrate the shape of a release. Published releases carry the indicator definitions, weights and revision history needed to interpret them properly.',
      },
    ],
  },
  {
    slug: 'spm-jard-first-call-for-papers',
    category: 'news',
    title: 'SPM-JARD opens its first call for papers',
    standfirst:
      'The inaugural volume invites applied research on fiscal policy, revenue mobilisation and institutional performance in African economies.',
    author: 'SPM Professionals',
    role: 'Editorial office',
    date: '2026-11-04',
    readingTime: '3 minutes',
    intro:
      'SPM-JARD, the journal published by SPM Professionals, has opened submissions for its inaugural volume. The call covers applied economic policy, public finance, programme delivery and institutional reform, with a preference for work that connects evidence to a decision an institution has to make.',
    sections: [
      {
        heading: 'What the editors are looking for',
        body: 'Research articles with a clear method and a stated data source; policy briefs that translate a body of evidence for a decision-maker; and case studies of institutional interventions with honest attribution of outcomes.',
      },
      {
        heading: 'Review',
        body: 'Research articles undergo double-blind peer review. Policy briefs and case studies follow an editorial review route with at least one external reader. There is no submission fee.',
      },
      {
        heading: 'How to submit',
        body: 'Authors submit an anonymised manuscript through the journal portal, with a separate title page and a structured abstract. Guidelines, including length limits and formatting requirements, are published on the author guidelines page.',
      },
      {
        heading: 'Status',
        body: "The journal's indexing, ISSN and DOI arrangements will be published only once confirmed. No indexing is claimed in advance of confirmation.",
      },
    ],
  },
  {
    slug: 'quiet-cost-of-unfunded-mandates',
    category: 'policy-perspectives',
    title: 'The quiet cost of unfunded mandates',
    standfirst:
      'When a mandate arrives without a budget line, the cost does not disappear. It moves to the unit that has least capacity to absorb it.',
    author: 'Olayinka Abimbola',
    role: 'Data Analyst & Research Associate',
    date: '2026-10-28',
    readingTime: '5 minutes',
    intro:
      "A mandate is a decision to deliver something. An unfunded mandate is a decision to deliver it with someone else's money — usually a unit further down the hierarchy that has no authority to refuse and no budget to comply.",
    sections: [
      {
        heading: 'Where the cost goes',
        body: 'The cost appears as deferred maintenance, as staff time diverted from statutory functions, and as informal charges that eventually reach the citizen. None of these show up in the fiscal statement as the cost of the new mandate.',
      },
      {
        heading: 'Why it persists',
        body: 'The benefit of a mandate is visible and attributable. The cost is diffuse and arrives later. That asymmetry is structural, and it is why mandates proliferate faster than the funding attached to them.',
      },
      {
        heading: 'What helps',
        body: 'Three practices make a measurable difference: a mandatory costing note attached to every new mandate, a published list of unfunded mandates with their estimated cost, and a rule that a new mandate names the activity it displaces.',
      },
      {
        heading: 'The test',
        body: 'If a mandate cannot name what stops in order for it to start, it is not a prioritisation. It is an addition.',
      },
    ],
  },
  {
    slug: 'growth-measured-and-mismeasured-five-charts',
    category: 'data-stories',
    title: 'Growth, measured and mis-measured: five charts',
    standfirst:
      'Five charts that show where the standard growth story and the household experience diverge — and why both can be correct.',
    author: 'SPM Economic Intelligence',
    role: 'Research team',
    date: '2026-10-14',
    readingTime: '8 minutes',
    intro:
      'Aggregate growth and household experience are different measurements, taken at different frequencies, from different sources. When they diverge, the instinct is to ask which one is wrong. Usually neither is.',
    sections: [
      {
        heading: 'Chart one: the aggregate',
        body: 'Headline growth measures output. It says nothing about distribution, and it is revised — often materially — after the first release.',
      },
      {
        heading: 'Chart two: the sector split',
        body: 'Growth concentrated in a sector that employs few people will not show up in household incomes. The composition of growth matters more than its rate.',
      },
      {
        heading: 'Chart three: prices',
        body: 'Real incomes depend on the prices households actually pay. Where the consumption basket differs from the national basket, the official deflator can understate the squeeze.',
      },
      {
        heading: 'Chart four: informality',
        body: 'A large informal sector adjusts through hours and earnings rather than through unemployment. Standard labour measures therefore understate the adjustment.',
      },
      {
        heading: 'Chart five: the base',
        body: 'Small economies produce large percentage changes from small absolute movements. A rate without a level is not a story.',
      },
      {
        heading: 'Reading them together',
        body: 'The discipline is to state which measurement answers which question — and to resist using one to dismiss the other.',
      },
    ],
  },
]

export function formatInsightDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function insightHref(a: Pick<InsightArticle, 'category' | 'slug'>) {
  return `/insight/${a.category}/${a.slug}`
}
