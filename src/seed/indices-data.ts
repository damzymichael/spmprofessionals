/**
 * Source of truth for the SPM Economic Intelligence indices as currently published.
 *
 * Used by:
 *  - the seed (src/seed/seedIndices.ts), which writes these into the `indices`
 *    collection on first boot of any environment (including production);
 *  - the site search index, so index profiles stay searchable without a DB call.
 *
 * Once seeded, edit indices in the Payload admin (/admin/collections/indices).
 * Changing this file does NOT overwrite records that already exist in the database.
 */
import type { IndexPoint } from '../content/site'

export type IndexSeed = {
  code: string
  slug: string
  accent: 'navy' | 'tangerine' | 'ember'
  name: string
  purpose: string
  coverage: string
  frequency: string
  framework: string
  dimensions: { name: string; body: string }[]
  latest: { period: string; value: number; change: string }
  series: IndexPoint[]
  seriesNote: string
}

const q = (values: number[]): IndexPoint[] =>
  values.map((value, i) => ({ period: `${2022 + Math.floor(i / 4)} Q${(i % 4) + 1}`, value }))
const yr = (from: number, values: number[]): IndexPoint[] =>
  values.map((value, i) => ({ period: `${from + i}`, value }))

export const indexSeedData: IndexSeed[] = [
  {
    code: 'EMI',
    slug: 'emi',
    accent: 'navy',
    name: 'Economic Momentum Index',
    purpose:
      'Tracks the pace and direction of macroeconomic activity across the indicators that move first in a cycle.',
    coverage: 'National, quarterly',
    frequency: 'Quarterly, with a two-week embargo for review',
    framework:
      'Direction and speed of change in output, prices, credit and trade conditions, aggregated into a single comparable series.',
    dimensions: [
      { name: 'Output & activity', body: 'Production, trade and services indicators.' },
      { name: 'Prices & costs', body: 'Consumer and producer price movement.' },
      { name: 'Credit & liquidity', body: 'Private-sector credit and money-market conditions.' },
      { name: 'External position', body: 'Trade balance, reserves and exchange-rate pressure.' },
    ],
    latest: { period: '2024 Q4', value: 104.6, change: '+0.8' },
    series: q([98.4, 99.1, 97.8, 98.9, 100.2, 101.6, 100.9, 102.4, 103.1, 102.2, 103.8, 104.6]),
    seriesNote: 'Illustrative series — not for citation',
  },
  {
    code: 'ESI',
    slug: 'esi',
    accent: 'tangerine',
    name: 'Economic Stability Index',
    purpose:
      "Measures how resilient an economy's conditions are, rather than how fast they are changing.",
    coverage: 'National, quarterly',
    frequency: 'Quarterly',
    framework:
      'Volatility and buffer strength across fiscal, monetary, external and real-sector dimensions.',
    dimensions: [
      { name: 'Fiscal buffer', body: 'Revenue volatility and debt-service capacity.' },
      { name: 'Monetary stability', body: 'Inflation persistence and policy credibility signals.' },
      { name: 'External resilience', body: 'Reserve adequacy and import cover.' },
      { name: 'Real-sector resilience', body: 'Concentration and shock exposure.' },
    ],
    latest: { period: '2024 Q4', value: 56.3, change: '+0.6' },
    series: q([51.2, 49.8, 48.1, 50.4, 52.6, 51.1, 53.4, 54.2, 52.8, 54.9, 55.7, 56.3]),
    seriesNote: 'Illustrative series — not for citation',
  },
  {
    code: 'IAI',
    slug: 'iai',
    accent: 'navy',
    name: 'Inclusion & Access Index',
    purpose: 'Describes how widely the benefits of growth reach households and enterprises.',
    coverage: 'National and subnational, annual',
    frequency: 'Annual',
    framework:
      'Access to finance, services and economic opportunity, disaggregated where the data permits.',
    dimensions: [
      { name: 'Financial access', body: 'Account ownership, credit and insurance penetration.' },
      { name: 'Service access', body: 'Reliable power, water, connectivity and transport.' },
      {
        name: 'Enterprise opportunity',
        body: 'Formality, market access and firm growth barriers.',
      },
      { name: 'Household resilience', body: 'Income diversity and shock coping capacity.' },
    ],
    latest: { period: '2024', value: 49.4, change: '+1.5' },
    series: yr(2018, [42.1, 43.6, 41.2, 44.8, 46.3, 47.9, 49.4]),
    seriesNote: 'Illustrative series — not for citation',
  },
  {
    code: 'FSI',
    slug: 'fsi',
    accent: 'ember',
    name: 'Fiscal Sustainability Index',
    purpose:
      "Assesses whether a government's fiscal position can be sustained under stated assumptions.",
    coverage: 'Federal and state, annual',
    frequency: 'Annual',
    framework: 'Debt dynamics, revenue capacity, expenditure rigidity and contingent liabilities.',
    dimensions: [
      { name: 'Debt dynamics', body: 'Debt trajectory against growth and interest rates.' },
      { name: 'Revenue capacity', body: 'Mobilisation, elasticity and volatility.' },
      { name: 'Expenditure rigidity', body: 'Recurrent commitments and capital space.' },
      {
        name: 'Contingent liabilities',
        body: 'Guarantees, arrears and state-owned enterprise exposure.',
      },
    ],
    latest: { period: '2024', value: 46.8, change: '+1.5' },
    series: yr(2018, [58.2, 56.4, 51.8, 49.6, 47.1, 45.3, 46.8]),
    seriesNote: 'Illustrative series — not for citation',
  },
]
