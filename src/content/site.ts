/**
 * Static site content. Copy is taken from the approved SPM Website Content Master,
 * Website Upgrade PRD and Remaining Work Checklist. Text in [square brackets]
 * is information SPM still has to supply or verify (see docs/INFORMATION_NEEDED_FROM_SPM.md).
 */

export const site = {
  name: 'SPM Professionals',
  tagline: 'Research. Intelligence. Policy. Impact.',
  descriptor: 'Economic research, policy advisory and development solutions.',
  description:
    'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes.',
  footerCopy:
    'SPM Professionals is a multidisciplinary research, advisory and development organisation providing economic intelligence, applied research, policy advisory and capacity-development solutions. We work to support informed decisions, stronger institutions and sustainable outcomes.',
  contact: {
    email: 'hello@spmprofessionals.org',
    advisoryEmail: '[Confirm advisory & policy email address]',
    telephone: '07079296729, 09167823338',
    phones: ['07079296729', '09167823338'],
    address: '11A, Biskra Street, Abacha Estate, Wuse Zone 4, Abuja',
    hours: '8:30am – 5:30pm, Mondays – Fridays',
  },
  social: '[Social media links]',
  /** Real profile URLs to be supplied by SPM. */
  socialLinks: {
    facebook: 'https://www.facebook.com/share/1BBPiowsx5/',
    linkedin: 'https://www.linkedin.com/company/spmprofessionals/',
    x: '#',
    instagram: '#',
  },
}

export type NavLink = { label: string; href: string; external?: boolean }
export type NavItem = { label: string; href: string; children?: NavLink[]; alignRight?: boolean }

export type Service = {
  slug: string
  title: string
  icon: string
  iconClass: string
  summary: string
  overview: string
  capabilities: string[]
  deliver: string
  note?: string
}

export const services: Service[] = [
  {
    slug: 'economic-research',
    title: 'Economic Research & Analysis',
    icon: 'monitoring',
    iconClass: 'bg-tangerine-glow text-spm-tangerine',
    summary:
      'Economic research and analytical services that help decision-makers understand trends, assess options and anticipate the implications of policy and market developments.',
    overview:
      'We provide economic research and analytical services that help decision-makers understand trends, assess options and anticipate the implications of policy and market developments. Our work combines quantitative and qualitative methods, economic reasoning and contextual analysis.',
    capabilities: [
      'Macroeconomic and sector analysis',
      'Economic modelling and forecasting',
      'Fiscal and public-finance analysis',
      'Market and industry studies',
      'Feasibility and socioeconomic assessments',
      'Cost-benefit and economic impact analysis',
      'Research design and technical reporting',
    ],
    deliver:
      'Clients receive clear research questions, transparent methods, documented assumptions and findings presented in a form that supports decisions. Outputs may include analytical reports, policy notes, models, datasets and presentations.',
  },
  {
    slug: 'policy-advisory',
    title: 'Policy Advisory',
    icon: 'policy',
    iconClass: 'bg-status-info-bg text-data-steel',
    summary:
      'Support for public institutions and organisations in analysing policy challenges, developing options and strengthening policy design and implementation.',
    overview:
      'We support public institutions and organisations in analysing policy challenges, developing options and strengthening the design and implementation of policy responses. Our advice is evidence-informed, context-sensitive and attentive to institutional realities.',
    capabilities: [
      'Policy research and diagnostics',
      'Policy and regulatory review',
      'Options appraisal',
      'Public finance and fiscal policy analysis',
      'Institutional and governance assessments',
      'Strategy development',
      'Stakeholder consultation',
      'Implementation planning',
    ],
    deliver:
      'Typical outputs include policy briefs, options papers, reform strategies, institutional assessments, implementation roadmaps and technical presentations.',
  },
  {
    slug: 'development-consulting',
    title: 'Development Consulting',
    icon: 'account_balance',
    iconClass: 'bg-status-success-bg text-data-teal',
    summary:
      'Helping organisations plan, design and strengthen development initiatives, from programme logic to delivery arrangements and monitoring systems.',
    overview:
      'We help organisations plan, design and strengthen development initiatives. Our work connects development priorities with programme logic, institutional capacity, delivery arrangements and monitoring systems.',
    capabilities: [
      'Development planning',
      'Programme and project design',
      'Needs assessments',
      'Institutional strengthening',
      'Project preparation',
      'Implementation support',
      'Stakeholder coordination',
      'Development-partner technical assistance',
    ],
    deliver:
      'Typical outputs include programme frameworks, project documents, implementation plans, institutional reviews, stakeholder maps and operational guidance.',
  },
  {
    slug: 'public-health',
    title: 'Public Health',
    icon: 'health_and_safety',
    iconClass: 'bg-status-warning-bg text-data-amber',
    summary:
      'Research and advisory support for public-health and health-system initiatives, from evidence generation to programme design and assessment.',
    overview:
      'We provide research and advisory support for public-health and health-system initiatives. Our work focuses on generating evidence, understanding service and population needs, informing programme design and assessing implementation and outcomes.',
    capabilities: [
      'Public-health research',
      'Health policy and systems analysis',
      'Needs assessments',
      'Health programme design',
      'Health data analysis',
      'Service-delivery assessments',
      'Monitoring and evaluation',
      'Health research dissemination',
    ],
    deliver:
      'Typical outputs include research protocols, analytical reports, programme frameworks, data summaries, evaluation reports and policy recommendations.',
    note: 'SPM provides research and advisory support for public health. It does not provide clinical diagnosis or treatment.',
  },
  {
    slug: 'environment-climate',
    title: 'Environment & Climate',
    icon: 'eco',
    iconClass: 'bg-status-success-bg text-data-teal',
    summary:
      'Helping organisations understand environmental and climate-related risks and integrate sustainability into planning and decision-making.',
    overview:
      'We support organisations in understanding environmental and climate-related risks and integrating sustainability considerations into planning and decision-making.',
    capabilities: [
      'Climate-risk and vulnerability analysis',
      'Environmental policy research',
      'Sustainability strategy',
      'Resilience planning',
      'Environmental and social assessment support',
      'Climate data analysis',
      'Resource and environmental management studies',
      'Awareness and capacity building',
    ],
    deliver:
      'Typical outputs include climate and environmental assessments, risk profiles, sustainability strategies, technical reports and policy recommendations.',
  },
  {
    slug: 'data-statistics',
    title: 'Data & Statistics',
    icon: 'analytics',
    iconClass: 'bg-status-info-bg text-data-steel',
    summary:
      'Turning raw information into reliable evidence across the data lifecycle, from research design and collection to analysis and visualisation.',
    overview:
      'We help organisations turn raw information into reliable evidence. Our services cover the data lifecycle, from research design and collection through management, analysis, visualisation and communication.',
    capabilities: [
      'Survey design and sampling',
      'Questionnaire development',
      'Data collection systems',
      'Data cleaning and validation',
      'Descriptive and inferential statistics',
      'Econometrics',
      'Qualitative analysis',
      'Dashboards and data visualisation',
      'Data documentation and codebooks',
    ],
    deliver:
      'Typical outputs include datasets, codebooks, statistical analysis reports, reproducible analytical files, dashboards, charts and technical presentations. Data quality, confidentiality and transparent methods guide our work.',
  },
  {
    slug: 'capacity-building',
    title: 'Capacity Building',
    icon: 'school',
    iconClass: 'bg-tangerine-glow text-spm-tangerine',
    summary:
      'Learning programmes that strengthen the knowledge and practical skills of individuals, teams and institutions.',
    overview:
      "We design and deliver learning programmes that strengthen the knowledge and practical skills of individuals, teams and institutions. Training is tailored to participants' responsibilities, baseline capacity and organisational objectives.",
    capabilities: [
      'Training needs assessment',
      'Research methods',
      'Economic and policy analysis',
      'Statistics and data literacy',
      'Monitoring and evaluation',
      'Leadership and management',
      'Organisational development',
      'Technical workshops and executive learning',
    ],
    deliver:
      'Typical outputs include training needs reports, curricula, facilitator materials, participant workbooks, workshops, assessments and post-training reports.',
  },
  {
    slug: 'monitoring-evaluation',
    title: 'Monitoring & Evaluation',
    icon: 'fact_check',
    iconClass: 'bg-porcelain-slate text-deep-navy',
    summary:
      'Helping organisations define results, track implementation, assess performance and learn from evidence.',
    overview:
      'We support organisations to define results, track implementation, assess performance and learn from evidence. Our monitoring and evaluation work is designed to improve accountability, programme quality and decision-making.',
    capabilities: [
      'Theory of change and results frameworks',
      'Logical frameworks',
      'Indicator development',
      'Baseline and endline studies',
      'Process and outcome evaluation',
      'Impact assessment',
      'Performance monitoring',
      'Data quality assessment',
      'Learning and adaptation',
    ],
    deliver:
      'Typical outputs include M&E plans, indicator reference sheets, baseline reports, evaluation reports, dashboards, learning briefs and recommendations for programme improvement.',
  },
]

export type IndexPoint = { period: string; value: number }
export type IndexInfo = {
  code: string
  slug: string
  accent: string
  name: string
  purpose: string
  coverage: string
  frequency: string
  framework: string
  dimensions: { name: string; body: string }[]
  latest: { period: string; value: number; change: string }
  /** Illustrative series from the SPM Insight Hub prototype — not for citation. */
  series: IndexPoint[]
}

const q = (values: number[]): IndexPoint[] =>
  values.map((value, i) => ({ period: `${2022 + Math.floor(i / 4)} Q${(i % 4) + 1}`, value }))
const yr = (from: number, values: number[]): IndexPoint[] =>
  values.map((value, i) => ({ period: `${from + i}`, value }))

export const indices: IndexInfo[] = [
  {
    code: 'EMI',
    slug: 'emi',
    accent: 'border-t-midnight-navy',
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
  },
  {
    code: 'ESI',
    slug: 'esi',
    accent: 'border-t-spm-tangerine',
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
  },
  {
    code: 'IAI',
    slug: 'iai',
    accent: 'border-t-midnight-navy',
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
  },
  {
    code: 'FSI',
    slug: 'fsi',
    accent: 'border-t-tangerine-ember',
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
  },
]

export const indexMethod = [
  'Indicator definitions and sources are documented in the technical note.',
  'Values are normalised before weighting.',
  'Weights are stated, with a sensitivity test.',
  'Missing values are flagged — never silently interpolated.',
  'Revisions are logged and republished with a version date.',
]

export const indexLimitations = [
  'Coverage depends on the frequency and quality of official releases.',
  'Composite indices compress information; read dimension-level values alongside the headline.',
  'Comparisons across revisions require the version date to be quoted.',
  'The index describes conditions, not causes, and is not a forecast.',
]

export const releaseCalendar = [
  {
    quarter: 'Q1',
    indices: 'Momentum and stability indices',
    note: 'Quarterly series with two-week review embargo',
  },
  {
    quarter: 'Q2',
    indices: 'Momentum and stability indices',
    note: 'Mid-year briefing on fiscal conditions',
  },
  { quarter: 'Q3', indices: 'Momentum and stability indices', note: 'Subnational revenue update' },
  {
    quarter: 'Q4',
    indices: 'Momentum, stability, inclusion and fiscal sustainability',
    note: 'Annual series and technical report',
  },
]

export const analyticalApproach = [
  'Define the construct and the decision it should inform.',
  'Select indicators.',
  'Transform, normalise and weight — with documentation.',
  'Test sensitivity to weighting and missing data.',
  'Publish level, change and interpretation separately.',
]

export type InsightCategory = { slug: string; title: string; description: string; chip: string }
export const insightCategories: InsightCategory[] = [
  {
    slug: 'economic-insights',
    title: 'Economic Insights',
    chip: 'bg-tangerine-glow text-status-warning',
    description:
      'Economic Insights explores economic developments, indicators and trends that shape public policy, business decisions and household welfare. Articles may explain inflation, growth, employment, productivity, trade, public finance, investment and financial-sector developments. Our aim is to connect data with context and explain what changes may mean for decision-makers.',
  },
  {
    slug: 'policy-perspectives',
    title: 'Policy Perspectives',
    chip: 'bg-black text-white',
    description:
      'Policy Perspectives examines public-policy choices, institutional reforms and implementation challenges. Contributions clarify the policy problem, assess available evidence, explain trade-offs and identify practical options. Where appropriate, articles link to longer SPM reports or working papers.',
  },
  {
    slug: 'expert-opinions',
    title: 'Expert Opinions',
    chip: 'bg-status-success-bg text-status-success',
    description:
      'Expert Opinions features attributed perspectives from SPM professionals and invited contributors. These articles provide informed viewpoints on current issues and emerging questions. Each contribution identifies the author and is not an official SPM position unless formally approved as such.',
  },
  {
    slug: 'industry-insights',
    title: 'Industry Insights',
    chip: 'bg-status-warning-bg text-data-amber',
    description:
      'Industry Insights examines developments affecting sectors, markets and organisations. Coverage may include sector performance, competitiveness, regulation, technology, investment conditions, workforce issues and market opportunities.',
  },
  {
    slug: 'data-stories',
    title: 'Data Stories',
    chip: 'bg-porcelain-slate text-deep-navy',
    description:
      'Data Stories uses charts, tables, maps and explanatory text to communicate patterns and findings. Every data story states the source, period, unit, definitions and limitations of the data.',
  },
  {
    slug: 'special-commentary',
    title: 'Special Commentary',
    chip: 'bg-tangerine-glow text-status-warning',
    description:
      'Special Commentary provides timely analysis of significant economic, policy or development events. Articles state the date and context, rely on available evidence and are updated or corrected when material information changes.',
  },
  {
    slug: 'news',
    title: 'News & Updates',
    chip: 'bg-black text-white',
    description:
      'News & Updates communicates SPM announcements, research releases, events, project milestones, calls for papers, training opportunities and institutional developments.',
  },
  {
    slug: 'media-interviews',
    title: 'Media & Interviews',
    chip: 'bg-status-success-bg text-status-success',
    description:
      'This section features interviews with SPM professionals and invited experts, media contributions, event discussions, podcasts and relevant video or audio content.',
  },
]

export type TrackSection = {
  slug: string
  title: string
  icon: string
  intro: string
  detail?: string
}
export const trackRecordSections: TrackSection[] = [
  {
    slug: 'projects',
    title: 'Projects',
    icon: 'work_history',
    intro:
      "Explore selected completed and ongoing assignments across research, advisory and development practice. Each profile explains the context, objectives, SPM's role and the outputs or outcomes that can be publicly shared.",
  },
  {
    slug: 'research-publications',
    title: 'Research & Publications',
    icon: 'menu_book',
    intro:
      'Our research and publications reflect a commitment to understanding important economic, social, institutional and development questions. Browse reports, working papers, policy briefs, journal articles and other research outputs produced by SPM or developed through approved collaborations.',
  },
  {
    slug: 'economic-intelligence',
    title: 'Economic Intelligence',
    icon: 'insights',
    intro:
      'SPM Economic Intelligence develops structured analytical products to support the interpretation of economic and development trends. This portfolio brings together index profiles, technical methodologies, release reports, historical results and related data products.',
  },
  {
    slug: 'client-engagements',
    title: 'Client Engagements',
    icon: 'handshake',
    intro:
      "SPM works with organisations seeking research, analytical, advisory and capacity-development support. Our engagements are shaped by each client's objectives, operating environment and requirements. We aim to provide clear scope, appropriate methods, professional communication and useful outputs.",
  },
  {
    slug: 'partnerships',
    title: 'Partnerships & Collaborations',
    icon: 'diversity_3',
    intro:
      'Collaboration is an important part of effective research and development practice. SPM engages with institutions and professionals where complementary expertise, shared objectives and clear responsibilities can strengthen the quality and reach of an assignment.',
  },
  {
    slug: 'case-studies',
    title: 'Case Studies',
    icon: 'cases',
    intro:
      'Our case studies provide a closer look at selected assignments and the methods used to address specific challenges. They explain the context, the work undertaken and the evidence available on outputs and outcomes.',
  },
  {
    slug: 'testimonials',
    title: 'Testimonials',
    icon: 'format_quote',
    intro:
      'Feedback from clients and collaborators helps illustrate their experience of working with SPM. Testimonials published here are reproduced with permission and attributed to the relevant individual and organisation.',
  },
  {
    slug: 'impact',
    title: 'Our Impact',
    icon: 'trending_up',
    intro:
      'We assess our contribution through the quality and usefulness of our research, the relevance of our advice, the capabilities strengthened through training and the results documented through project monitoring and evaluation. Our impact reporting focuses on evidence, transparency and learning.',
  },
]

export const partnerLabels = [
  'Institutional partner',
  'Research collaborator',
  'Consortium member',
  'Technical partner',
  'Client',
  'Funder',
  'Event partner',
]

export const enquiryTypes = [
  'Consulting and advisory',
  'Research collaboration',
  'Training and capacity building',
  'Monitoring and evaluation',
  'Journal and manuscript enquiries',
  'Media enquiries',
  'Partnership enquiries',
  'Other',
]

/** Track record pages that stay live but are not listed in the main navigation. */
const trackRecordNavHidden = [
  'partnerships',
  'economic-intelligence',
  'research-publications',
  'case-studies',
  'client-engagements',
]

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Who we are', href: '/about#who-we-are' },
      { label: 'Vision, Mission & Values', href: '/about#vision-mission' },
      { label: 'Leadership Team', href: '/about#leadership-team' },
      { label: 'Institutional Partnerships', href: '/about#institutional-partnerships' },
      { label: 'Careers', href: '/about/careers' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    label: 'Research',
    href: '/research',
    children: [
      { label: 'SPM Economic Intelligence', href: '/research/economic-intelligence' },
      { label: 'Research Reports', href: '/research/reports' },
      { label: 'Working Papers & Policy Briefs', href: '/research/working-papers' },
    ],
  },
  {
    label: 'Journal',
    href: '/journal',
  },
  {
    label: 'Insight',
    href: '/insight',
    children: [
      { label: 'All Insights', href: '/insight' },
      ...insightCategories.map((c) => ({ label: c.title, href: `/insight/${c.slug}` })),
      { label: 'SPM Newsletter', href: '/insight#newsletter-signup' },
    ],
  },
  {
    label: 'Track Record',
    href: '/track-record',
    children: [
      { label: 'Our Experience', href: '/track-record#our-experience' },
      ...trackRecordSections
        .filter((t) => !trackRecordNavHidden.includes(t.slug))
        .map((t) => ({ label: t.title, href: `/track-record/${t.slug}` })),
    ],
  },
  {
    label: 'Knowledge & Engagement',
    href: '/knowledge-engagement',
    alignRight: true,
    children: [
      { label: 'Paul Alaje Colloquium', href: 'https://tpacolloquium.org', external: true },
      { label: 'SPM-Academy', href: '/academy' },
    ],
  },
]

export const footerLinks: NavLink[] = [
  { label: 'About SPM', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Research', href: '/research' },
  { label: 'SPM-JARD', href: '/journal' },
  { label: 'Colloquium', href: 'https://tpacolloquium.org', external: true },
  { label: 'SPM-Academy', href: '/academy' },
  { label: 'Insights', href: '/insight' },
  { label: 'Track Record', href: '/track-record' },
  { label: 'Careers', href: '/about/careers' },
  { label: 'Contact', href: '/contact' },
]
