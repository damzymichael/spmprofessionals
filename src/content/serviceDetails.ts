/**
 * Detail content for each service page, keyed by service slug.
 * Source: SPM Insight Hub practice pages (spm-insight-hub.base44.app/services/*).
 */

export type ServiceDetail = {
  sectors: string[]
  engagement: string
  response: string
  challenges: string[]
  approach: string[]
  outputs: string[]
  faqs: { q: string; a: string }[]
}

export const serviceDetails: Record<string, ServiceDetail> = {
  'capacity-building': {
    sectors: ['Public institutions', 'Financial institutions', 'Universities', 'Corporate teams'],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Training that leaves no change in practice',
      'New mandates without the skills to deliver them',
      'Specialist capability concentrated in one or two people',
    ],
    approach: [
      'Assess the capability gap against the actual mandate',
      'Design modules around live institutional problems',
      'Deliver with practice, feedback and assessment',
      'Follow up on application and retention',
    ],
    outputs: [
      'Capability assessment',
      'Curriculum and facilitator materials',
      'Assessment results and follow-up plan',
    ],
    faqs: [
      {
        q: 'Are programmes accredited?',
        a: 'Accreditation depends on the partner institution. We state the status of each programme clearly and never imply accreditation that does not exist.',
      },
      {
        q: 'Can programmes be delivered in-house?',
        a: 'Yes. Most of our programmes are designed for a single institution and delivered on site or online.',
      },
    ],
  },
  'data-statistics': {
    sectors: [
      'National statistics offices',
      'Central banks and regulators',
      'Research institutions',
      'Private sector',
    ],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Indicators that change definition between reports',
      'Data collected but never used for decisions',
      'Dashboards that cannot be maintained after launch',
    ],
    approach: [
      'Agree definitions and the decision each indicator supports',
      'Design collection, validation and revision rules',
      'Build reproducible pipelines and documented models',
      'Hand over with training and a maintenance plan',
    ],
    outputs: [
      'Indicator dictionary and methodology note',
      'Reproducible analysis workbook',
      'Public dashboard with source notes',
    ],
    faqs: [
      {
        q: 'Can you publish the underlying data?',
        a: 'Where the owner permits. Released datasets carry a data dictionary, version date and terms of use.',
      },
      {
        q: 'How are index revisions handled?',
        a: 'A revision policy is published with each index, including the treatment of missing values and restatements.',
      },
    ],
  },
  'development-consulting': {
    sectors: [
      'Development finance',
      'MSMEs',
      'Agriculture and agribusiness',
      'Financial inclusion',
    ],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Programmes with ambitious objectives but no measurable pathway',
      'Weak targeting that misses the intended beneficiaries',
      'Delivery capacity that cannot absorb available financing',
    ],
    approach: [
      'Clarify the outcome, the target population and the constraints',
      'Design the delivery model with local institutions',
      'Set the measurement plan before implementation starts',
      'Support delivery and adjust against evidence',
    ],
    outputs: [
      'Programme design document',
      'Results framework and targeting methodology',
      'Implementation and procurement plan',
    ],
    faqs: [
      {
        q: 'Do you implement as well as design?',
        a: 'We can support delivery, but we separate design from implementation review so that assessment remains independent.',
      },
      {
        q: 'Which funders have you worked with?',
        a: 'Client and funder references are published only where permission has been granted. Engagement types are described in our track record.',
      },
    ],
  },
  'economic-research': {
    sectors: ['Public sector', 'Financial services', 'Manufacturing', 'Development partners'],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Policy or investment decisions being taken on incomplete or outdated evidence',
      'Conflicting datasets and no agreed baseline for a sector',
      'Feasibility questions that require both financial and socio-economic analysis',
    ],
    approach: [
      'Frame the decision and the evidence threshold with the client',
      'Assemble primary and secondary data, documenting every source',
      'Model scenarios and test them against sensitivity ranges',
      'Publish findings with methods, limitations and a plain-language summary',
    ],
    outputs: [
      'Technical report with methodology annex',
      'Executive briefing for decision-makers',
      'Data workbook and assumptions register',
    ],
    faqs: [
      {
        q: 'Can you work with our existing data?',
        a: 'Yes. We begin with a data audit, document quality and coverage gaps, and state clearly which conclusions the available evidence can support.',
      },
      {
        q: 'Do you publish the research?',
        a: 'Where the client permits, findings are published in the research library or as a working paper. Confidential engagements are summarised without identifying details.',
      },
    ],
  },
  'environment-climate': {
    sectors: ['Energy', 'Financial services', 'Agriculture', 'State and municipal government'],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Climate risk not reflected in investment or budget decisions',
      'ESG commitments without a measurement system',
      'Environmental compliance managed reactively',
    ],
    approach: [
      'Establish the physical and transition risk baseline',
      'Quantify exposure under stated scenarios',
      'Set indicators and disclosure practice',
      'Build the internal capability to maintain them',
    ],
    outputs: [
      'Climate risk register and scenario analysis',
      'ESG indicator framework',
      'Sustainability report input and disclosure note',
    ],
    faqs: [
      {
        q: 'Which frameworks do you use?',
        a: 'We align to the framework the client must report under, and state where local data is insufficient for full compliance.',
      },
      {
        q: 'Do you provide assurance?',
        a: 'No. We provide analysis and preparation support; independent assurance must come from an accredited provider.',
      },
    ],
  },
  'monitoring-evaluation': {
    sectors: ['Development programmes', 'Government agencies', 'Foundations', 'NGOs'],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Reporting that counts activity rather than change',
      'Baselines set after implementation has begun',
      'Evaluations that arrive too late to inform decisions',
    ],
    approach: [
      'Agree the results chain and the evaluation questions',
      'Establish or reconstruct the baseline',
      'Collect data with mixed methods and triangulation',
      'Report findings with limitations and recommendations',
    ],
    outputs: [
      'Evaluation design and inception report',
      'Data collection instruments and dataset',
      'Evaluation report with management response matrix',
    ],
    faqs: [
      {
        q: 'Can you evaluate a programme you designed?',
        a: 'We will not conduct an independent evaluation of our own design. We can support internal learning, or bring in a separate evaluator.',
      },
      {
        q: 'Do you publish evaluation findings?',
        a: 'Only with client agreement, and usually as an anonymised case study where confidentiality applies.',
      },
    ],
  },
  'policy-advisory': {
    sectors: ['Federal and state government', 'Regulators', 'Legislatures', 'Development partners'],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Reform agendas that stall between policy intent and administrative practice',
      'Fiscal pressure with no clear prioritisation framework',
      'Weak coordination across agencies responsible for one outcome',
    ],
    approach: [
      'Diagnose the institutional and fiscal constraints',
      'Draft options with costed implementation paths',
      'Test proposals with the agencies that will deliver them',
      'Support rollout, monitoring and revision',
    ],
    outputs: [
      'Policy options paper',
      'Implementation roadmap with costing',
      'Stakeholder consultation record',
    ],
    faqs: [
      {
        q: 'Do you work at subnational level?',
        a: 'Yes. Much of our public-sector work is with state and municipal institutions, including revenue, planning and service-delivery mandates.',
      },
      {
        q: 'How do you handle political sensitivity?',
        a: 'We agree the evidence base and disclosure rules in advance, and separate technical findings from recommendations that carry political judgement.',
      },
    ],
  },
  'public-health': {
    sectors: [
      'Health ministries',
      'Health insurers and purchasers',
      'Hospitals and networks',
      'NGOs',
    ],
    engagement: 'Advisory · Analysis · Training',
    response: 'Two working days',
    challenges: [
      'Health budgets that do not match stated priorities',
      'Fragmented data across facilities and agencies',
      'Coverage targets set without cost or capacity analysis',
    ],
    approach: [
      'Map financing flows and service delivery data',
      'Assess efficiency, equity and readiness',
      'Model financing and coverage options',
      'Agree indicators with the institutions responsible',
    ],
    outputs: [
      'Financing and costing model',
      'System performance assessment',
      'Investment case and prioritisation note',
    ],
    faqs: [
      {
        q: 'Is patient-level data handled?',
        a: 'Only where a lawful basis and a data-sharing agreement exist. Identifiable data is minimised, stored securely and never published.',
      },
      {
        q: 'Can you cost a benefit package?',
        a: 'Yes, with the assumptions and service-volume data made explicit so the client can revise the model as prices change.',
      },
    ],
  },
}
