import 'dotenv/config'
import { getPayload, type Payload } from 'payload'
import configPromise from '@payload-config'

function richText(paragraphs: Array<{ heading?: string; text: string }>) {
  const children: Array<Record<string, unknown>> = []
  for (const p of paragraphs) {
    if (p.heading) {
      children.push({
        type: 'heading',
        tag: 'h2',
        version: 1,
        children: [{ type: 'text', text: p.heading, version: 1 }],
      })
    }
    children.push({
      type: 'paragraph',
      version: 1,
      children: [{ type: 'text', text: p.text, version: 1 }],
    })
  }
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children,
    },
  }
}

async function upsertBySlug(
  payload: Payload,
  collection: string,
  slug: string,
  data: Record<string, unknown>,
  docStatus: 'published' | 'draft',
) {
  const existing = await payload.find({
    collection: collection as never,
    where: { slug: { equals: slug } } as never,
    limit: 1,
    overrideAccess: true,
    depth: 0,
  })

  const payloadData = {
    ...data,
    slug,
    _status: docStatus,
  }

  if (existing.docs?.[0]) {
    const id = (existing.docs[0] as { id: string }).id
    return payload.update({
      collection: collection as never,
      id,
      overrideAccess: true,
      context: { disableRevalidate: true, skipAudit: true },
      data: payloadData as never,
    })
  }

  return payload.create({
    collection: collection as never,
    overrideAccess: true,
    context: { disableRevalidate: true, skipAudit: true },
    data: payloadData as never,
  })
}

async function main() {
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_PROD_SEED !== 'true') {
    console.error('Refusing to run seed:spm in production without ALLOW_PROD_SEED=true.')
    process.exit(1)
  }

  const docStatus: 'published' | 'draft' =
    process.env.SEED_AS_DRAFT === 'true' ? 'draft' : 'published'

  const payload = await getPayload({ config: configPromise })
  const summary: Record<string, number> = {}

  // 1. Initial Admin User
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@spmprofessionals.org'
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'ChangeMeBeforeLaunch!123'
  const existingAdmin = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
    overrideAccess: true,
  })
  if (!existingAdmin.docs?.[0]) {
    await payload.create({
      collection: 'users',
      overrideAccess: true,
      context: { skipAudit: true },
      data: {
        name: 'SPM Administrator',
        email: adminEmail,
        password: adminPassword,
        roles: ['administrator', 'publisher'],
      } as never,
    })
    summary.adminCreated = 1
  } else {
    summary.adminCreated = 0
  }

  // 2. Contact Enquiry Form
  const existingForm = await payload.find({
    collection: 'forms',
    where: { title: { equals: 'Contact Enquiry Form' } },
    limit: 1,
    overrideAccess: true,
  })
  if (!existingForm.docs?.[0]) {
    await payload.create({
      collection: 'forms',
      overrideAccess: true,
      data: {
        title: 'Contact Enquiry Form',
        submitButtonLabel: 'Submit Enquiry',
        confirmationType: 'message',
        confirmationMessage: richText([
          {
            text: 'Thank you for contacting SPM Professionals. Your message has been received. A member of the relevant team will review your enquiry and respond using the contact details you provided.',
          },
        ]) as never,
        fields: [
          { blockType: 'text', name: 'name', label: 'Full Name', required: true },
          { blockType: 'email', name: 'email', label: 'Email Address', required: true },
          { blockType: 'text', name: 'organisation', label: 'Organisation', required: true },
          { blockType: 'text', name: 'phone', label: 'Telephone (Optional)', required: false },
          {
            blockType: 'select',
            name: 'enquiryType',
            label: 'Enquiry Type',
            required: true,
            options: [
              { label: 'Consulting and advisory', value: 'consulting' },
              { label: 'Research collaboration', value: 'research' },
              { label: 'Training and capacity building', value: 'training' },
              { label: 'Monitoring and evaluation', value: 'me' },
              { label: 'Journal and manuscript enquiries', value: 'journal' },
              { label: 'Media enquiries', value: 'media' },
              { label: 'Partnership enquiries', value: 'partnership' },
              { label: 'Other', value: 'other' },
            ],
          },
          { blockType: 'text', name: 'subject', label: 'Subject', required: true },
          { blockType: 'textarea', name: 'message', label: 'Message', required: true },
          { blockType: 'checkbox', name: 'consent', label: 'Consent to be contacted', required: true },
        ],
      },
    })
  }

  // 3. Insight Categories (9 approved categories)
  const categories = [
    {
      slug: 'economic-insights',
      title: 'Economic insights',
      order: 1,
      description:
        'Economic Insights explores economic developments, indicators and trends that shape public policy, business decisions and household welfare. Articles may explain inflation, growth, employment, productivity, trade, public finance, investment and financial-sector developments. Our aim is to connect data with context and explain what changes may mean for decision-makers.',
    },
    {
      slug: 'policy-perspectives',
      title: 'Policy perspectives',
      order: 2,
      description:
        'Policy Perspectives examines public-policy choices, institutional reforms and implementation challenges. Contributions clarify the policy problem, assess available evidence, explain trade-offs and identify practical options.',
    },
    {
      slug: 'expert-opinions',
      title: 'Expert opinions',
      order: 3,
      description:
        'Expert Opinions features attributed perspectives from SPM professionals and invited contributors. Each contribution identifies the author and is not represented as an official SPM position unless formally approved as such.',
    },
    {
      slug: 'industry-insights',
      title: 'Industry insights',
      order: 4,
      description:
        'Industry Insights examines developments affecting sectors, markets and organisations, including sector performance, competitiveness, regulation, technology, investment conditions, workforce issues and market opportunities.',
    },
    {
      slug: 'data-stories',
      title: 'Data stories',
      order: 5,
      description:
        'Data Stories uses charts, tables, maps and explanatory text to communicate patterns and findings, stating the source, period, unit, definitions and limitations of the data.',
    },
    {
      slug: 'special-commentary',
      title: 'Special commentary',
      order: 6,
      description:
        'Special Commentary provides timely analysis of significant economic, policy or development events.',
    },
    {
      slug: 'news',
      title: 'News & updates',
      order: 7,
      description:
        'News & Updates communicates SPM announcements, research releases, events, project milestones, calls for papers, training opportunities and institutional developments.',
    },
    {
      slug: 'media-interviews',
      title: 'Media & interviews',
      order: 8,
      description:
        'This section features interviews with SPM professionals and invited experts, media contributions, event discussions, podcasts and relevant video or audio content.',
    },
    {
      slug: 'newsletter',
      title: 'SPM newsletter',
      order: 9,
      description:
        'Stay informed about SPM research, economic intelligence, policy analysis, journal publications, events and institutional updates. Subscribe to receive selected updates from SPM Professionals. You can unsubscribe at any time.',
    },
  ]

  for (const cat of categories) {
    const existing = await payload.find({
      collection: 'insight-categories' as never,
      where: { slug: { equals: cat.slug } } as never,
      limit: 1,
      overrideAccess: true,
    })
    if (existing.docs?.[0]) {
      await payload.update({
        collection: 'insight-categories' as never,
        id: (existing.docs[0] as { id: string }).id,
        overrideAccess: true,
        context: { disableRevalidate: true },
        data: cat as never,
      })
    } else {
      await payload.create({
        collection: 'insight-categories' as never,
        overrideAccess: true,
        context: { disableRevalidate: true },
        data: cat as never,
      })
    }
  }
  summary.insightCategories = categories.length

  // 4. Eight Service Lines (verbatim from Content Master / Page Content Map)
  const servicesData = [
    {
      slug: 'economic-research',
      order: 1,
      title: 'Economic research & analysis',
      cardSummary:
        'We provide economic research and analytical services that help decision-makers understand trends, assess options and anticipate the implications of policy and market developments.',
      overview:
        'We provide economic research and analytical services that help decision-makers understand trends, assess options and anticipate the implications of policy and market developments. Our work combines quantitative and qualitative methods, economic reasoning and contextual analysis.',
      capabilities: [
        { item: 'Macroeconomic and sector analysis' },
        { item: 'Economic modelling and forecasting' },
        { item: 'Fiscal and public-finance analysis' },
        { item: 'Market and industry studies' },
        { item: 'Feasibility and socioeconomic assessments' },
        { item: 'Cost-benefit and economic impact analysis' },
        { item: 'Research design and technical reporting' },
      ],
      deliverablesSummary:
        'Clients receive clear research questions, transparent methods, documented assumptions and findings presented in a form that supports decisions. Outputs may include analytical reports, policy notes, models, datasets and presentations.',
      typicalDeliverables: [
        { item: 'Economic outlooks and analytical reports' },
        { item: 'Economic models and forecasts' },
        { item: 'Datasets and policy notes' },
        { item: 'Decision-support presentations' },
      ],
    },
    {
      slug: 'policy-advisory',
      order: 2,
      title: 'Policy advisory',
      cardSummary:
        'We support public institutions and organisations in analysing policy challenges, developing options and strengthening the design and implementation of policy responses.',
      overview:
        'We support public institutions and organisations in analysing policy challenges, developing options and strengthening the design and implementation of policy responses. Our advice is evidence-informed, context-sensitive and attentive to institutional realities.',
      capabilities: [
        { item: 'Policy research and diagnostics' },
        { item: 'Policy and regulatory review' },
        { item: 'Options appraisal' },
        { item: 'Public finance and fiscal policy analysis' },
        { item: 'Institutional and governance assessments' },
        { item: 'Strategy development' },
        { item: 'Stakeholder consultation' },
        { item: 'Implementation planning' },
      ],
      deliverablesSummary:
        'Typical outputs include policy briefs, options papers, reform strategies, institutional assessments, implementation roadmaps and technical presentations.',
      typicalDeliverables: [
        { item: 'Policy briefs and options papers' },
        { item: 'Reform roadmaps and strategies' },
        { item: 'Institutional assessments' },
        { item: 'Technical presentations' },
      ],
    },
    {
      slug: 'development-consulting',
      order: 3,
      title: 'Development consulting',
      cardSummary:
        'We help organisations plan, design and strengthen development initiatives, connecting priorities with programme logic, institutional capacity and delivery arrangements.',
      overview:
        'We help organisations plan, design and strengthen development initiatives. Our work connects development priorities with programme logic, institutional capacity, delivery arrangements and monitoring systems.',
      capabilities: [
        { item: 'Development planning' },
        { item: 'Programme and project design' },
        { item: 'Needs assessments' },
        { item: 'Institutional strengthening' },
        { item: 'Project preparation' },
        { item: 'Implementation support' },
        { item: 'Stakeholder coordination' },
        { item: 'Development-partner technical assistance' },
      ],
      deliverablesSummary:
        'Typical outputs include programme frameworks, project documents, implementation plans, institutional reviews, stakeholder maps and operational guidance.',
      typicalDeliverables: [
        { item: 'Programme frameworks and project documents' },
        { item: 'Implementation plans' },
        { item: 'Institutional reviews and stakeholder maps' },
        { item: 'Operational guidance' },
      ],
    },
    {
      slug: 'public-health',
      order: 4,
      title: 'Public health',
      cardSummary:
        'We provide research and advisory support for public-health and health-system initiatives, focusing on evidence, population needs, programme design and evaluation.',
      overview:
        'We provide research and advisory support for public-health and health-system initiatives. Our work focuses on generating evidence, understanding service and population needs, informing programme design and assessing implementation and outcomes.',
      capabilities: [
        { item: 'Public-health research' },
        { item: 'Health policy and systems analysis' },
        { item: 'Needs assessments' },
        { item: 'Health programme design' },
        { item: 'Health data analysis' },
        { item: 'Service-delivery assessments' },
        { item: 'Monitoring and evaluation' },
        { item: 'Health research dissemination' },
      ],
      deliverablesSummary:
        'Typical outputs include research protocols, analytical reports, programme frameworks, data summaries, evaluation reports and policy recommendations. SPM does not provide clinical diagnosis or treatment.',
      typicalDeliverables: [
        { item: 'Research protocols and analytical reports' },
        { item: 'Programme and monitoring frameworks' },
        { item: 'Data summaries and evaluation reports' },
        { item: 'Policy recommendations' },
      ],
    },
    {
      slug: 'environment-climate',
      order: 5,
      title: 'Environment & climate',
      cardSummary:
        'We support organisations in understanding environmental and climate-related risks and integrating sustainability considerations into planning and decision-making.',
      overview:
        'We support organisations in understanding environmental and climate-related risks and integrating sustainability considerations into planning and decision-making.',
      capabilities: [
        { item: 'Climate-risk and vulnerability analysis' },
        { item: 'Environmental policy research' },
        { item: 'Sustainability strategy' },
        { item: 'Resilience planning' },
        { item: 'Environmental and social assessment support' },
        { item: 'Climate data analysis' },
        { item: 'Resource and environmental management studies' },
        { item: 'Awareness and capacity building' },
      ],
      deliverablesSummary:
        'Typical outputs include climate and environmental assessments, risk profiles, sustainability strategies, technical reports and policy recommendations.',
      typicalDeliverables: [
        { item: 'Climate and environmental assessments' },
        { item: 'Risk profiles' },
        { item: 'Sustainability strategies' },
        { item: 'Technical reports and policy recommendations' },
      ],
    },
    {
      slug: 'data-statistics',
      order: 6,
      title: 'Data & statistics',
      cardSummary:
        'We help organisations turn raw information into reliable evidence across the data lifecycle, from research design and collection through analysis and visualisation.',
      overview:
        'We help organisations turn raw information into reliable evidence. Our services cover the data lifecycle, from research design and collection through management, analysis, visualisation and communication.',
      capabilities: [
        { item: 'Survey design and sampling' },
        { item: 'Questionnaire development' },
        { item: 'Data collection systems' },
        { item: 'Data cleaning and validation' },
        { item: 'Descriptive and inferential statistics' },
        { item: 'Econometrics' },
        { item: 'Qualitative analysis' },
        { item: 'Dashboards and data visualisation' },
        { item: 'Data documentation and codebooks' },
      ],
      deliverablesSummary:
        'Typical outputs include datasets, codebooks, statistical analysis reports, reproducible analytical files, dashboards, charts and technical presentations. Data quality, confidentiality and transparent methods guide our work.',
      typicalDeliverables: [
        { item: 'Clean datasets and codebooks' },
        { item: 'Statistical analysis reports' },
        { item: 'Reproducible analytical files' },
        { item: 'Dashboards and charts' },
      ],
    },
    {
      slug: 'capacity-building',
      order: 7,
      title: 'Capacity building',
      cardSummary:
        'We design and deliver learning programmes that strengthen the knowledge and practical skills of individuals, teams and institutions.',
      overview:
        'We design and deliver learning programmes that strengthen the knowledge and practical skills of individuals, teams and institutions. Training is tailored to participants’ responsibilities, baseline capacity and organisational objectives.',
      capabilities: [
        { item: 'Training needs assessment' },
        { item: 'Research methods' },
        { item: 'Economic and policy analysis' },
        { item: 'Statistics and data literacy' },
        { item: 'Monitoring and evaluation' },
        { item: 'Leadership and management' },
        { item: 'Organisational development' },
        { item: 'Technical workshops and executive learning' },
      ],
      deliverablesSummary:
        'Typical outputs include training needs reports, curricula, facilitator materials, participant workbooks, workshops, assessments and post-training reports.',
      typicalDeliverables: [
        { item: 'Training needs reports and curricula' },
        { item: 'Facilitator materials and participant workbooks' },
        { item: 'Workshops and assessments' },
        { item: 'Post-training reports' },
      ],
    },
    {
      slug: 'monitoring-evaluation',
      order: 8,
      title: 'Monitoring & Evaluation',
      cardSummary:
        'We support organisations to define results, track implementation, assess performance and learn from evidence to improve accountability and programme quality.',
      overview:
        'We support organisations to define results, track implementation, assess performance and learn from evidence. Our monitoring and evaluation work is designed to improve accountability, programme quality and decision-making.',
      capabilities: [
        { item: 'Theory of change and results frameworks' },
        { item: 'Logical frameworks' },
        { item: 'Indicator development' },
        { item: 'Baseline and endline studies' },
        { item: 'Process and outcome evaluation' },
        { item: 'Impact assessment' },
        { item: 'Performance monitoring' },
        { item: 'Data quality assessment' },
        { item: 'Learning and adaptation' },
      ],
      deliverablesSummary:
        'Typical outputs include M&E plans, indicator reference sheets, baseline reports, evaluation reports, dashboards, learning briefs and recommendations for programme improvement.',
      typicalDeliverables: [
        { item: 'M&E plans and indicator reference sheets' },
        { item: 'Baseline and evaluation reports' },
        { item: 'Dashboards and learning briefs' },
      ],
    },
  ]

  for (const srv of servicesData) {
    await upsertBySlug(
      payload,
      'services',
      srv.slug,
      {
        ...srv,
        approvalStatus: 'in-review',
        ctaLink: {
          type: 'custom',
          url: '/contact',
          label: 'Request a Consultation',
          appearance: 'primary',
        },
      },
      docStatus,
    )
  }
  summary.services = servicesData.length

  // 5. Four Index Profiles (fullName empty -> kept as draft / In review until SPM confirms)
  const indices = ['EMI', 'ESI', 'IAI', 'FSI']
  for (let i = 0; i < indices.length; i++) {
    const acronym = indices[i]
    await upsertBySlug(
      payload,
      'indices',
      acronym.toLowerCase(),
      {
        acronym,
        fullName: '',
        order: i + 1,
        approvalStatus: 'in-review',
      },
      'draft',
    )
  }
  summary.indicesDraftAwaitingFullName = indices.length

  // 6. Pages (About, Knowledge & Engagement, Journal info pages, Track Record subpages, Legal)
  const aboutParent = (await upsertBySlug(
    payload,
    'pages',
    'about',
    {
      title: 'About SPM Professionals',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'hero',
          variant: 'dark',
          eyebrow: 'Who We Are',
          headline: 'About SPM Professionals',
          supportingCopy:
            'SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance.',
          primaryCta: { type: 'custom', url: '/contact', label: 'Contact SPM', appearance: 'primary' },
        },
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance. Our work spans economic research and analysis, policy advisory, development consulting, public health, environment and climate, data and statistics, capacity building, and monitoring and evaluation.',
            },
            {
              text: 'We bring together professional expertise and analytical methods to support assignments that require clear thinking, reliable evidence and practical implementation. We work with public institutions, private organisations and development stakeholders to examine problems, assess options and design context-sensitive responses. Our work may involve research and diagnostics, policy and strategy development, programme design, data analysis, institutional strengthening, training, and evaluation.',
            },
            {
              heading: 'How we work',
              text: 'We begin by understanding the client’s objectives, operating environment and constraints. We then define the questions that need to be answered, select appropriate methods, engage relevant stakeholders and develop outputs that are useful for decision-making. We value clarity, professional integrity, collaboration and solutions that are appropriate to the context.',
            },
            {
              text: 'At SPM, we believe that good decisions depend on credible evidence, capable institutions and the effective application of knowledge. We seek to connect these elements through research, advisory services and development practice.',
            },
          ]),
        },
      ],
    },
    docStatus,
  )) as { id: string }

  await upsertBySlug(
    payload,
    'pages',
    'vision-mission-values',
    {
      title: 'Vision, Mission & Values',
      parent: aboutParent.id,
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'richText',
          surface: 'slate',
          narrow: true,
          heading: 'Our Vision & Mission',
          content: richText([
            {
              heading: 'Our vision',
              text: 'To become Africa’s leading developer of human capacity, businesses, economies and financial systems, empowering growth across the public and private sectors.',
            },
            {
              heading: 'Our mission',
              text: 'To help governments, institutions, businesses and individuals build excellent, high-performing and self-sustaining systems through sound strategies, professional expertise and recognised good practices.',
            },
          ]),
        },
        {
          blockType: 'cardGrid',
          surface: 'white',
          columns: '3',
          heading: 'Our Core Values',
          cards: [
            {
              title: 'Hard Work',
              text: 'We approach assignments with diligence, discipline and commitment to delivering work of appropriate quality.',
            },
            {
              title: 'Excellence',
              text: 'We pursue high standards in analysis, professional conduct, communication and service delivery.',
            },
            {
              title: 'Leverage',
              text: 'We use knowledge, partnerships, technology and available resources intelligently to create value.',
            },
            {
              title: 'Professionalism',
              text: 'We act with competence, accountability, respect and integrity in our relationships and work.',
            },
            {
              title: 'Enthusiasm',
              text: 'We bring energy, curiosity and a constructive attitude to challenges and opportunities.',
            },
            {
              title: 'Respect',
              text: 'We value people, institutions, diverse perspectives and the contexts in which our partners operate.',
            },
            {
              title: 'Stewardship',
              text: 'We use entrusted resources responsibly and seek to create sustainable value.',
            },
          ],
        },
      ],
    },
    docStatus,
  )

  await upsertBySlug(
    payload,
    'pages',
    'partners',
    {
      title: 'Institutional Partnerships',
      parent: aboutParent.id,
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'Complex economic and development challenges require collaboration across disciplines and institutions. SPM Professionals values partnerships that strengthen research, technical delivery, knowledge exchange and institutional capacity.',
            },
            {
              heading: 'Partnership approach',
              text: 'We seek to work with universities, research institutions, public agencies, professional organisations, development partners, civil-society organisations and private-sector institutions where shared objectives and complementary expertise create value.',
            },
            {
              heading: 'Collaboration areas',
              text: 'Potential areas of collaboration include joint research, commissioned studies, policy dialogue, technical assistance, training, data initiatives, programme evaluation and knowledge dissemination.',
            },
          ]),
        },
        {
          blockType: 'logoStrip',
          heading: 'Approved Partners',
          limit: 12,
        },
        {
          blockType: 'ctaBand',
          variant: 'slate',
          heading: 'Discuss a partnership',
          copy: 'Interested in collaborating with SPM Professionals on research, delivery or capacity development?',
          primaryCta: { type: 'custom', url: '/contact', label: 'Contact Our Team', appearance: 'primary' },
        },
      ],
    },
    docStatus,
  )

  // Knowledge & Engagement landing + Colloquium + Academy (strictly minimal Status Notice only)
  await upsertBySlug(
    payload,
    'pages',
    'knowledge-engagement',
    {
      title: 'Knowledge & Engagement',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'cardGrid',
          surface: 'white',
          columns: '3',
          heading: 'Knowledge & Engagement Platforms',
          intro: 'Explore SPM Professionals’ scholarly, dialogue and learning initiatives.',
          cards: [
            {
              badge: 'Scholarly Journal',
              title: 'SPM Journal (SPM-JARD)',
              text: 'SPM Journal of Applied Research and Development.',
              link: { type: 'custom', url: '/journal', label: 'Visit SPM Journal', appearance: 'text' },
            },
            {
              badge: 'Convening',
              title: 'Paul Alaje Colloquium',
              text: 'Information for this section will be published soon.',
              link: { type: 'custom', url: '/colloquium', label: 'Visit Paul Alaje Colloquium', appearance: 'text' },
            },
            {
              badge: 'Executive & Professional Learning',
              title: 'SPM-Academy',
              text: 'Information for this section will be published soon.',
              link: { type: 'custom', url: '/academy', label: 'Visit SPM-Academy', appearance: 'text' },
            },
          ],
        },
      ],
    },
    docStatus,
  )

  await upsertBySlug(
    payload,
    'pages',
    'colloquium',
    {
      title: 'Paul Alaje Colloquium',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'statusNotice',
          variant: 'forthcoming',
          title: 'Paul Alaje Colloquium',
          message: 'Information for this section will be published soon.',
        },
      ],
    },
    docStatus,
  )

  await upsertBySlug(
    payload,
    'pages',
    'academy',
    {
      title: 'SPM-Academy',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'statusNotice',
          variant: 'forthcoming',
          title: 'SPM-Academy',
          message: 'Information for this section will be published soon.',
        },
      ],
    },
    docStatus,
  )

  // Journal Subpages
  const journalParent = (await upsertBySlug(
    payload,
    'pages',
    'journal',
    {
      title: 'SPM Journal',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'statusNotice',
          variant: 'forthcoming',
          message: 'SPM-JARD submission and archive portals are forthcoming.',
        },
      ],
    },
    docStatus,
  )) as { id: string }

  const journalSubpages: Array<{ slug: string; title: string; paragraphs: Array<{ heading?: string; text: string }> }> = [
    {
      slug: 'about',
      title: 'About SPM-JARD',
      paragraphs: [
        {
          heading: 'Journal overview',
          text: 'SPM-JARD publishes scholarly and applied contributions that advance understanding of contemporary challenges and contribute to policy, institutional practice and development outcomes.',
        },
      ],
    },
    {
      slug: 'aims-and-scope',
      title: 'Aims and Scope',
      paragraphs: [
        {
          heading: 'Aims',
          text: 'SPM-JARD aims to provide a platform for high-quality applied research and interdisciplinary scholarship; encourage the exchange of ideas between researchers and practitioners; disseminate findings relevant to policy, institutions and development; and support the translation of research into practice.',
        },
        {
          heading: 'Scope',
          text: 'Subject areas may include economics and finance; public policy and governance; business and management; development studies; public health; environment and climate; data, statistics and research methods; education and human capital; and other related fields approved by the editorial board.',
        },
        {
          heading: 'Editorial fit',
          text: 'Submissions must demonstrate relevance to the journal’s scope, a clear contribution, appropriate methods, ethical compliance and adequate engagement with relevant literature.',
        },
      ],
    },
    {
      slug: 'author-guidelines',
      title: 'Author Guidelines',
      paragraphs: [
        {
          heading: 'Before submission',
          text: 'Authors should ensure that the manuscript is original, has not been published previously and is not under consideration by another journal, except where the journal’s approved policy provides otherwise. All authors should approve the submitted version and agree to the authorship and contribution statement.',
        },
        {
          heading: 'Manuscript preparation',
          text: 'Prepare the manuscript using the journal’s approved template. Include a clear title, author details in the required separate file or metadata fields, abstract, keywords, main text, references, tables, figures and required declarations.',
        },
        {
          heading: 'Research ethics',
          text: 'Where applicable, authors must provide ethics approval details, informed-consent statements, permissions for third-party material, trial or study registration details and data availability statements.',
        },
        {
          heading: 'Declarations',
          text: 'Submissions should disclose funding, conflicts of interest, author contributions, acknowledgements and any use of generative tools in accordance with the journal’s approved policy.',
        },
        {
          heading: 'Figures and tables',
          text: 'Figures and tables should be numbered, titled, cited in the text and supplied at publication quality. Authors must confirm rights to reproduce any third-party material.',
        },
        {
          heading: 'Submission checklist',
          text: 'Confirm scope fit; originality; author approval; complete metadata; abstract and keywords; references; ethics and consent statements where applicable; funding and conflict declarations; figure/table permissions; and required files.',
        },
      ],
    },
    {
      slug: 'submit',
      title: 'Submit Manuscript',
      paragraphs: [
        {
          text: 'SPM-JARD welcomes submissions that meet its aims and scope. Authors should review the journal’s author guidelines and publication ethics policies before submitting.',
        },
        {
          heading: 'Submission steps',
          text: 'Create or access an author account on the journal OJS portal; enter manuscript title and abstract; add all authors and affiliations; select article type and keywords; upload manuscript and supplementary files; complete declarations; review the submission; and submit.',
        },
        {
          heading: 'Confirmation',
          text: 'After successful submission, the corresponding author receives a confirmation and manuscript reference number through the journal system.',
        },
      ],
    },
    {
      slug: 'peer-review',
      title: 'Peer Review',
      paragraphs: [
        {
          heading: 'Policy statement',
          text: 'SPM-JARD uses a peer-review process intended to assess the quality, originality, relevance, methodological soundness and clarity of submitted manuscripts.',
        },
        {
          heading: 'Process',
          text: 'Submissions undergo an initial editorial screening for scope, completeness and basic requirements. Suitable manuscripts are assigned to qualified reviewers. Editors consider reviewer comments and make an editorial decision, which may include acceptance, revision or rejection.',
        },
        {
          heading: 'Confidentiality and conflicts',
          text: 'Editors and reviewers must treat manuscripts and review materials confidentially, disclose conflicts of interest and decline assignments where impartiality may be compromised.',
        },
      ],
    },
    {
      slug: 'ethics',
      title: 'Publication Ethics',
      paragraphs: [
        {
          heading: 'Core principles',
          text: 'SPM-JARD expects authors, editors and reviewers to uphold honesty, transparency, accountability, fairness and respect for the scholarly record.',
        },
        {
          heading: 'Authorship',
          text: 'Authorship should reflect substantial scholarly contributions and approval of the final manuscript. Contributors who do not meet authorship criteria should be acknowledged with their permission.',
        },
        {
          heading: 'Originality and plagiarism',
          text: 'Submissions may be screened for text overlap and originality concerns. Suspected plagiarism, duplicate publication, fabrication, falsification or inappropriate image/data manipulation will be assessed under the journal’s approved procedures.',
        },
        {
          heading: 'Human and animal research',
          text: 'Research involving human participants or animals must provide relevant ethics approval and consent information, or explain why approval was not required under applicable rules.',
        },
        {
          heading: 'Conflicts and funding',
          text: 'Authors, editors and reviewers must disclose relevant financial and non-financial conflicts. Funding sources and the role of funders should be stated.',
        },
        {
          heading: 'Corrections and retractions',
          text: 'The journal maintains a transparent process for corrections, expressions of concern and retractions where material errors or misconduct affect the reliability of the published record.',
        },
      ],
    },
    {
      slug: 'issues',
      title: 'Current Issue & Archives',
      paragraphs: [
        {
          text: 'Explore the current issue of SPM-JARD and browse the journal archive on the OJS platform once live.',
        },
      ],
    },
    {
      slug: 'special-issues',
      title: 'Special Issues',
      paragraphs: [
        {
          text: 'SPM-JARD may publish special issues that bring together research on significant themes or emerging questions. Special issues are developed under editorial oversight and follow the journal’s established standards for peer review and publication ethics.',
        },
      ],
    },
    {
      slug: 'reviewers',
      title: 'Reviewer Registration',
      paragraphs: [
        {
          text: 'SPM-JARD welcomes expressions of interest from researchers and professionals with relevant subject expertise and experience. Reviewers contribute to the quality and integrity of scholarly publishing by providing fair, constructive and timely assessments.',
        },
        {
          heading: 'Reviewer expectations',
          text: 'Reviewers should accept only assignments within their competence, maintain confidentiality, declare conflicts, provide objective and constructive feedback and respect agreed review deadlines.',
        },
      ],
    },
  ]

  for (const jp of journalSubpages) {
    await upsertBySlug(
      payload,
      'pages',
      jp.slug,
      {
        title: jp.title,
        parent: journalParent.id,
        approvalStatus: 'in-review',
        layout: [
          {
            blockType: 'richText',
            surface: 'white',
            narrow: true,
            content: richText(jp.paragraphs),
          },
        ],
      },
      docStatus,
    )
  }

  // Track Record Subpages
  const trParent = (await upsertBySlug(
    payload,
    'pages',
    'track-record',
    {
      title: 'Track Record',
      approvalStatus: 'in-review',
      layout: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'Track Record demonstrates SPM Professionals’ experience through documented assignments, research outputs, collaborations and results.',
            },
          ]),
        },
      ],
    },
    docStatus,
  )) as { id: string }

  const trSubpages = [
    {
      slug: 'experience',
      title: 'Our Experience',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'SPM Professionals brings together experience across economic and financial analysis, research, policy advisory, organisational development, capacity building and development-focused assignments. Our multidisciplinary approach allows us to work across sectors and engage with challenges that require both technical analysis and practical understanding.',
            },
          ]),
        },
        { blockType: 'statsStrip', heading: 'Verified Evidence & Figures', limit: 8 },
      ],
    },
    {
      slug: 'research-publications',
      title: 'Research & Publications',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'Our research and publications reflect a commitment to understanding important economic, social, institutional and development questions. Browse reports, working papers, policy briefs, journal articles and other research outputs produced by SPM or developed through approved collaborations.',
            },
          ]),
        },
        {
          blockType: 'collectionFeed',
          collection: 'publications',
          limit: 12,
          viewAllLink: { type: 'custom', url: '/research/reports', label: 'Open Research Library', appearance: 'text' },
        },
      ],
    },
    {
      slug: 'economic-intelligence',
      title: 'Economic Intelligence Portfolio',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'SPM Economic Intelligence develops structured analytical products to support the interpretation of economic and development trends. This portfolio brings together index profiles, technical methodologies, release reports, historical results and related data products.',
            },
          ]),
        },
        { blockType: 'indexSpotlight', heading: 'Latest Approved Release' },
      ],
    },
    {
      slug: 'client-engagements',
      title: 'Client Engagements',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'SPM works with organisations seeking research, analytical, advisory and capacity-development support. Our engagements are shaped by each client’s objectives, operating environment and requirements. We aim to provide clear scope, appropriate methods, professional communication and useful outputs.',
            },
            {
              heading: 'Disclosure standards',
              text: 'Client names, logos and assignment descriptions are published only where disclosure is permitted. Where confidentiality applies, anonymised descriptions are used without identifying details.',
            },
          ]),
        },
      ],
    },
    {
      slug: 'partnerships',
      title: 'Partnerships & Collaborations',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'Collaboration is an important part of effective research and development practice. SPM engages with institutions and professionals where complementary expertise, shared objectives and clear responsibilities can strengthen the quality and reach of an assignment.',
            },
          ]),
        },
        { blockType: 'logoStrip', heading: 'Approved Partners & Collaborators', limit: 24 },
      ],
    },
    {
      slug: 'testimonials',
      title: 'Testimonials',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'Feedback from clients and collaborators helps illustrate their experience of working with SPM. Testimonials published here are reproduced with written permission and attributed to the relevant individual and organisation.',
            },
          ]),
        },
        { blockType: 'testimonials', heading: 'Client & Partner Feedback', limit: 12 },
      ],
    },
    {
      slug: 'impact',
      title: 'Our Impact',
      blocks: [
        {
          blockType: 'richText',
          surface: 'white',
          narrow: true,
          content: richText([
            {
              text: 'We assess our contribution through the quality and usefulness of our research, the relevance of our advice, the capabilities strengthened through training and the results documented through project monitoring and evaluation. Our impact reporting focuses on evidence, transparency and learning.',
            },
            {
              heading: 'Impact framework',
              text: 'Inputs, activities, outputs and outcomes are reported separately, with indicator definitions, reporting periods, sources, methodologies and limitations. Impact is not measured by activity alone.',
            },
          ]),
        },
        { blockType: 'statsStrip', heading: 'Verified Impact Indicators', limit: 8 },
      ],
    },
  ]

  for (const tp of trSubpages) {
    await upsertBySlug(
      payload,
      'pages',
      tp.slug,
      {
        title: tp.title,
        parent: trParent.id,
        approvalStatus: 'in-review',
        layout: tp.blocks,
      },
      docStatus,
    )
  }

  // Legal / Utility Pages (Status Notice awaiting legal review)
  for (const legal of [
    { slug: 'privacy', title: 'Privacy Notice' },
    { slug: 'cookies', title: 'Cookie Notice' },
    { slug: 'terms', title: 'Terms of Use' },
  ]) {
    await upsertBySlug(
      payload,
      'pages',
      legal.slug,
      {
        title: legal.title,
        approvalStatus: 'in-review',
        layout: [
          {
            blockType: 'statusNotice',
            variant: 'forthcoming',
            title: legal.title,
            message: 'Legal-reviewed policy wording for this page will be published soon.',
          },
        ],
      },
      docStatus,
    )
  }

  // 7. Globals: Site Settings, Header, Footer, Journal Settings, Homepage
  await payload.updateGlobal({
    slug: 'site-settings' as never,
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      orgName: 'SPM Professionals',
      tagline: 'Research. Intelligence. Policy. Impact.',
      footerText:
        'SPM Professionals is a multidisciplinary research, advisory and development organisation providing economic intelligence, applied research, policy advisory and capacity-development solutions. We work to support informed decisions, stronger institutions and sustainable outcomes.',
      copyrightText: '© {{year}} SPM Professionals. All rights reserved.',
      privacyNoticeLink: {
        type: 'custom',
        url: '/privacy',
        label: 'Privacy Notice',
      },
    } as never,
  })

  await payload.updateGlobal({
    slug: 'header',
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      showSearch: true,
      contactButton: {
        type: 'custom',
        url: '/contact',
        label: 'Contact',
      },
      navItems: [
        {
          label: 'HOME',
          hasLink: true,
          link: { type: 'custom', url: '/' },
        },
        {
          label: 'ABOUT',
          hasLink: true,
          link: { type: 'custom', url: '/about' },
          children: [
            { label: 'Who we are', link: { type: 'custom', url: '/about' } },
            { label: 'Vision, mission & values', link: { type: 'custom', url: '/about/vision-mission-values' } },
            { label: 'Leadership team', link: { type: 'custom', url: '/about/leadership' } },
            { label: 'Institutional partnerships', link: { type: 'custom', url: '/about/partners' } },
            { label: 'Contact', link: { type: 'custom', url: '/contact' } },
          ],
        },
        {
          label: 'SERVICES',
          hasLink: true,
          link: { type: 'custom', url: '/services' },
          children: servicesData.map((s) => ({
            label: s.title,
            link: { type: 'custom', url: `/services/${s.slug}` },
          })),
        },
        {
          label: 'RESEARCH',
          hasLink: true,
          link: { type: 'custom', url: '/research' },
          children: [
            { label: 'SPM Economic Intelligence', link: { type: 'custom', url: '/research/economic-intelligence' } },
            { label: 'Reports', link: { type: 'custom', url: '/research/reports' } },
            { label: 'Working papers & policy briefs', link: { type: 'custom', url: '/research/working-papers' } },
            { label: 'Funded projects', link: { type: 'custom', url: '/research/projects' } },
          ],
        },
        {
          label: 'KNOWLEDGE & ENGAGEMENT',
          hasLink: true,
          link: { type: 'custom', url: '/knowledge-engagement' },
          children: [
            { label: 'SPM Journal', link: { type: 'custom', url: '/journal' } },
            { label: 'Paul Alaje Colloquium', link: { type: 'custom', url: '/colloquium' } },
            { label: 'SPM-Academy', link: { type: 'custom', url: '/academy' } },
          ],
        },
        {
          label: 'INSIGHT',
          hasLink: true,
          link: { type: 'custom', url: '/insight' },
          children: categories.map((c) => ({
            label: c.title,
            link: { type: 'custom', url: `/insight/${c.slug}` },
          })),
        },
        {
          label: 'TRACK RECORD',
          hasLink: true,
          link: { type: 'custom', url: '/track-record' },
          children: [
            { label: 'Our experience', link: { type: 'custom', url: '/track-record/experience' } },
            { label: 'Completed & ongoing projects', link: { type: 'custom', url: '/track-record/projects' } },
            { label: 'Research & publications', link: { type: 'custom', url: '/track-record/research-publications' } },
            { label: 'Economic intelligence', link: { type: 'custom', url: '/track-record/economic-intelligence' } },
            { label: 'Client engagements', link: { type: 'custom', url: '/track-record/client-engagements' } },
            { label: 'Partnerships & collaborations', link: { type: 'custom', url: '/track-record/partnerships' } },
            { label: 'Case studies', link: { type: 'custom', url: '/track-record/case-studies' } },
            { label: 'Testimonials', link: { type: 'custom', url: '/track-record/testimonials' } },
            { label: 'Our impact', link: { type: 'custom', url: '/track-record/impact' } },
          ],
        },
      ],
    } as never,
  })

  await payload.updateGlobal({
    slug: 'footer',
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      showNewsletterSignup: true,
      newsletterHeading: 'SPM Newsletter',
      newsletterBlurb:
        'Stay informed about SPM research, economic intelligence, policy analysis, journal publications, events and institutional updates. Subscribe to receive selected updates from SPM Professionals. You can unsubscribe at any time.',
      columns: [
        {
          heading: 'Organisation',
          links: [
            { link: { type: 'custom', url: '/about', label: 'About SPM' } },
            { link: { type: 'custom', url: '/services', label: 'Services' } },
            { link: { type: 'custom', url: '/research', label: 'Research' } },
            { link: { type: 'custom', url: '/track-record', label: 'Track Record' } },
            { link: { type: 'custom', url: '/contact', label: 'Contact' } },
          ],
        },
        {
          heading: 'Knowledge & Insights',
          links: [
            { link: { type: 'custom', url: '/journal', label: 'SPM Journal (SPM-JARD)' } },
            { link: { type: 'custom', url: '/colloquium', label: 'Paul Alaje Colloquium' } },
            { link: { type: 'custom', url: '/academy', label: 'SPM-Academy' } },
            { link: { type: 'custom', url: '/insight', label: 'Insights' } },
          ],
        },
      ],
      legalLinks: [
        { link: { type: 'custom', url: '/privacy', label: 'Privacy Policy' } },
        { link: { type: 'custom', url: '/cookies', label: 'Cookie Notice' } },
        { link: { type: 'custom', url: '/terms', label: 'Terms of Use' } },
      ],
    } as never,
  })

  await payload.updateGlobal({
    slug: 'journal-settings' as never,
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      status: 'forthcoming',
      officialTitle: 'SPM Journal of Applied Research and Development (SPM-JARD)',
      publisher: 'SPM Professionals',
      issnConfirmed: false,
      forthcomingNotice:
        'SPM Journal of Applied Research and Development (SPM-JARD) submission and archive portals are forthcoming. Verified publication details and submission links will be published here once confirmed.',
    } as never,
  })

  // Homepage seeded in exact PRD sequence
  await payload.updateGlobal({
    slug: 'homepage' as never,
    overrideAccess: true,
    context: { disableRevalidate: true },
    data: {
      hero: {
        headline: 'Research. Intelligence. Policy. Impact.',
        supportingCopy:
          'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes. We combine analytical expertise, practical experience and multidisciplinary perspectives to help organisations respond to complex economic, social and institutional challenges.',
        primaryCta: {
          type: 'custom',
          url: '/services',
          label: 'Explore Our Services',
          appearance: 'primary',
        },
        secondaryCta: {
          type: 'custom',
          url: '/research',
          label: 'Discover Our Research',
          appearance: 'secondary',
        },
      },
      modules: [
        {
          blockType: 'imageText',
          surface: 'white',
          mediaPosition: 'right',
          heading: 'Who we are',
          content: richText([
            {
              text: 'We are a multidisciplinary professional organisation working at the intersection of research, economic intelligence, policy and development. SPM Professionals supports governments, institutions, businesses and development organisations with analytical insight, strategic advice and practical solutions. Our work is grounded in understanding the context of each assignment, applying appropriate methods and translating evidence into recommendations that can inform action.',
            },
            {
              text: 'Our approach brings together research, data, professional expertise and capacity development. From economic analysis and policy advisory to programme design, monitoring and evaluation, we aim to help our partners make informed decisions and build systems that deliver lasting value.',
            },
          ]),
          cta: { type: 'custom', url: '/about', label: 'Read more about SPM', appearance: 'text' },
        },
        {
          blockType: 'collectionFeed',
          surface: 'slate',
          heading: 'Core services',
          intro:
            'Our services respond to the connected challenges facing economies, institutions and communities. We provide specialist support in economic research and analysis, policy advisory, development consulting, public health, environment and climate, data and statistics, capacity building, and monitoring and evaluation.',
          collection: 'services',
          layout: 'grid',
          limit: 8,
          viewAllLink: { type: 'custom', url: '/services', label: 'Explore all services', appearance: 'text' },
        },
        {
          blockType: 'indexSpotlight',
          heading: 'Featured research and indices',
          intro:
            'Explore research and analytical products developed to deepen understanding of economic and development issues. Through SPM Economic Intelligence, we are developing structured indices, reports and data-led publications designed to make complex evidence more accessible to decision-makers and the wider public.',
          cta: {
            type: 'custom',
            url: '/research/economic-intelligence',
            label: 'Explore Economic Intelligence',
            appearance: 'secondary',
          },
        },
        {
          blockType: 'ctaBand',
          variant: 'slate',
          heading: 'SPM Journal of Applied Research and Development (SPM-JARD)',
          copy: 'SPM Journal of Applied Research and Development (SPM-JARD) provides a platform for scholarly and applied research addressing contemporary economic, social, institutional, scientific and development challenges. Explore the journal’s aims and scope, and access information for authors and reviewers.',
          primaryCta: { type: 'custom', url: '/journal', label: 'Visit SPM Journal', appearance: 'primary' },
          secondaryCta: {
            type: 'custom',
            url: '/knowledge-engagement',
            label: 'Knowledge & Engagement',
            appearance: 'secondary',
          },
        },
        {
          blockType: 'collectionFeed',
          surface: 'white',
          heading: 'Projects',
          intro:
            'Our projects bring research and professional expertise into practical settings. Explore selected assignments, research initiatives and development engagements that demonstrate the range of issues we work on, the methods we apply and the outputs we deliver.',
          collection: 'projects',
          layout: 'grid',
          limit: 3,
          viewAllLink: {
            type: 'custom',
            url: '/track-record/projects',
            label: 'View all projects',
            appearance: 'text',
          },
        },
        {
          blockType: 'collectionFeed',
          surface: 'slate',
          heading: 'Latest insights',
          intro:
            'Our Insights section presents accessible analysis of economic developments, public policy, industry trends and emerging development issues. Read perspectives from SPM professionals and invited contributors, supported by evidence, data and relevant research.',
          collection: 'insights',
          layout: 'grid',
          limit: 3,
          viewAllLink: {
            type: 'custom',
            url: '/insight',
            label: 'Browse all insights',
            appearance: 'text',
          },
        },
        {
          blockType: 'logoStrip',
          heading: 'Partners',
          intro:
            'We value collaboration with institutions, professionals and organisations whose expertise and objectives complement our work. Our partnerships support knowledge exchange, research collaboration, technical delivery and capacity development.',
          limit: 12,
        },
        {
          blockType: 'statsStrip',
          heading: 'Verified Impact',
          limit: 4,
        },
        {
          blockType: 'testimonials',
          heading: 'Client & Partner Feedback',
          limit: 3,
        },
        {
          blockType: 'contactStrip',
          heading: 'Have a research, policy or development challenge?',
          copy: 'Let us explore how evidence, analysis and practical expertise can help. Contact SPM Professionals to discuss your organisation’s needs.',
          cta: {
            type: 'custom',
            url: '/contact',
            label: 'Start a Conversation',
            appearance: 'primary',
          },
        },
      ],
    } as never,
  })

  console.log('SPM Professionals seed complete:', JSON.stringify(summary, null, 2))
  console.log('Still awaiting SPM content: Contact details, Leadership profiles, Partner permissions, Project records, Testimonials, Verified Impact Indicators, Index fullNames/releases (EMI/ESI/IAI/FSI), Journal OJS URLs/ISSN/Editorial Board, Colloquium & Academy details, Legal Privacy/Cookie/Terms wording.')
  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
