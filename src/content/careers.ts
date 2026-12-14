/**
 * Careers content. Shaped as CMS-ready records (one object per vacancy) so it can
 * move into an admin-managed collection without changing the page components.
 * Sample vacancies below are illustrative and should be replaced by SPM.
 */

export type EmploymentType =
  | 'Full-time'
  | 'Part-time'
  | 'Internship'
  | 'Fellowship'
  | 'Consultancy'
  | 'Volunteer'

export type Vacancy = {
  slug: string
  title: string
  department: string
  category: string
  type: EmploymentType
  location: string
  /** ISO date (YYYY-MM-DD). */
  deadline: string
  summary: string
  /** Opening paragraphs describing the role. */
  description: string[]
  responsibilities: string[]
  requirements: string[]
  desirable: string[]
  /** e.g. "Immediate" or "12 months". */
  startDate: string
  reportsTo: string
}

export const opportunityCategories = [
  {
    title: 'Full-Time and Part-Time Jobs',
    icon: 'cases',
    body: 'Permanent and part-time roles across research, advisory, operations and communications.',
  },
  {
    title: 'Internships',
    icon: 'school',
    body: 'Structured placements for students and recent graduates to gain hands-on research and consulting experience.',
  },
  {
    title: 'Research Associates and Fellowships',
    icon: 'menu_book',
    body: 'Opportunities for early-career and established researchers to lead studies and publish with SPM.',
  },
  {
    title: 'Consultants and Technical Experts',
    icon: 'engineering',
    body: 'Project-based engagements for specialists who bring sector or methodological depth to our assignments.',
  },
  {
    title: 'Volunteer Opportunities',
    icon: 'volunteer_activism',
    body: 'Support our events, colloquium, academy and outreach programmes while building your network.',
  },
]

export const areasOfWork = [
  { title: 'Economic Research', icon: 'analytics' },
  { title: 'Development Consulting', icon: 'account_balance' },
  { title: 'Data Analysis and Econometrics', icon: 'monitoring' },
  { title: 'Health Economics and Public Health', icon: 'health_and_safety' },
  { title: 'Finance and Policy Research', icon: 'payments' },
  { title: 'Environmental and Climate Research', icon: 'eco' },
]

export const vacancies: Vacancy[] = [
  {
    slug: 'research-analyst-macroeconomics',
    title: 'Research Analyst, Macroeconomics',
    department: 'Research',
    category: 'Full-Time and Part-Time Jobs',
    type: 'Full-time',
    location: 'Abuja (on-site)',
    deadline: '2027-01-31',
    summary:
      'Support macroeconomic monitoring, contribute to the SPM Economic Intelligence indices and draft policy briefs.',
    description: ["SPM Professionals is seeking a Research Analyst to join its macroeconomics team in Abuja. You will help track Nigeria's economy, maintain the data behind the SPM Economic Intelligence indices and turn analysis into concise outputs for policymakers, investors and the public.", "This is a good fit for an economist who enjoys working with data, writes clearly and wants to see their work inform real decisions."],
    responsibilities: ["Monitor and analyse macroeconomic indicators including inflation, exchange rates, fiscal and monetary data", "Update and quality-check datasets behind the SPM Economic Intelligence indices", "Draft policy briefs, monthly outlooks and sections of research reports", "Prepare charts, tables and presentation material for clients and media engagements", "Support the Chief Economist with background research for advisory assignments"],
    requirements: ["BSc in Economics, Statistics or a related field (second class upper or above)", "1–3 years' experience in economic research, policy analysis or a related role", "Working knowledge of Stata, R, EViews or Python", "Strong writing skills and the ability to explain technical findings simply", "Familiarity with Nigerian and African macroeconomic data sources"],
    desirable: ["MSc in Economics or a related discipline", "Experience with Power BI or similar visualisation tools", "Published research or policy commentary"],
    startDate: "February 2027",
    reportsTo: "Head of Research",
  },
  {
    slug: 'data-analyst-econometrics',
    title: 'Data Analyst (Econometrics)',
    department: 'Research',
    category: 'Full-Time and Part-Time Jobs',
    type: 'Full-time',
    location: 'Abuja / Hybrid',
    deadline: '2027-01-24',
    summary:
      'Build and maintain datasets, run time-series and panel models, and produce dashboards in Stata, R and Power BI.',
    description: ["We are looking for a Data Analyst with strong econometric skills to strengthen our data and modelling capability. You will build reliable datasets, run quantitative analysis and create dashboards used across research and advisory work."],
    responsibilities: ["Collect, clean and document datasets from national and international sources", "Estimate time-series and panel-data models (ARDL, VAR, System GMM, fixed/random effects)", "Build and maintain dashboards in Power BI", "Write methodology notes and technical annexes for reports", "Automate recurring data tasks and maintain version-controlled code"],
    requirements: ["BSc in Economics, Statistics, Mathematics or Data Science", "At least 2 years' experience in quantitative analysis", "Proficiency in Stata or R, and SQL", "Sound understanding of econometric methods and diagnostics", "Attention to detail and good documentation habits"],
    desirable: ["Python experience", "Experience with survey data or household datasets", "MSc in a quantitative discipline"],
    startDate: "Immediate",
    reportsTo: "Head of Research",
  },
  {
    slug: 'health-economics-research-fellow',
    title: 'Research Fellow, Health Economics',
    department: 'Research',
    category: 'Research Associates and Fellowships',
    type: 'Fellowship',
    location: 'Remote (Nigeria)',
    deadline: '2027-02-14',
    summary:
      'A 12-month fellowship leading applied studies on health financing and public health outcomes, with publication support.',
    description: ["The Health Economics Research Fellowship is a 12-month programme for researchers who want to lead applied studies on health financing, access and outcomes in Nigeria. Fellows receive mentorship, data support and help taking their work to publication in the SPM Journal or peer-reviewed outlets."],
    responsibilities: ["Design and lead one major applied study on health financing or public health outcomes", "Produce a working paper and a policy brief from the study", "Present findings at an SPM seminar or the Paul Alaje Colloquium", "Contribute to proposals and advisory work in health economics"],
    requirements: ["MSc or PhD (completed or in progress) in Health Economics, Economics or Public Health", "Demonstrated research experience, such as a thesis or publications", "Strong quantitative skills", "Ability to work independently and to deadlines"],
    desirable: ["Peer-reviewed publications", "Experience with NHIA, NDHS or similar health datasets", "Experience engaging with health policymakers"],
    startDate: "March 2027 (12 months)",
    reportsTo: "Head of Research",
  },
  {
    slug: 'climate-finance-consultant',
    title: 'Climate Finance Consultant',
    department: 'Advisory',
    category: 'Consultants and Technical Experts',
    type: 'Consultancy',
    location: 'Remote',
    deadline: '2027-01-17',
    summary:
      'Provide technical input on climate finance frameworks and environmental policy for an ongoing development engagement.',
    description: ["SPM Professionals is engaging a consultant to provide technical expertise on climate finance for an ongoing development advisory engagement. The assignment covers a review of financing frameworks and recommendations for a public-sector client."],
    responsibilities: ["Review national and sub-national climate finance frameworks and flows", "Assess opportunities for green bonds, blended finance and donor funding", "Draft a technical report with practical policy recommendations", "Participate in stakeholder consultations and a validation workshop"],
    requirements: ["Postgraduate degree in Environmental Economics, Finance, Development or a related field", "At least 7 years' experience in climate finance or environmental policy", "Track record of delivering technical reports for government or development partners", "Excellent writing and facilitation skills"],
    desirable: ["Experience in West Africa", "Knowledge of NDC implementation and carbon markets"],
    startDate: "February 2027 (approx. 40 working days)",
    reportsTo: "Engagement Lead, Advisory",
  },
  {
    slug: 'research-intern-2027',
    title: 'Research Intern (2027 Cohort)',
    department: 'Research',
    category: 'Internships',
    type: 'Internship',
    location: 'Abuja (on-site)',
    deadline: '2027-02-28',
    summary:
      'A six-month internship supporting literature reviews, data collection and report production across live projects.',
    description: ["Our Research Internship gives students and recent graduates six months of hands-on experience in economic research and consulting. Interns work on live projects and learn directly from SPM's researchers."],
    responsibilities: ["Conduct literature reviews and summarise findings", "Assist with data collection, entry and basic analysis", "Help prepare reports, presentations and newsletter content", "Support research events and stakeholder meetings"],
    requirements: ["Final-year student or graduate (within 2 years) in Economics, Statistics or a related field", "Good working knowledge of Excel", "Clear written English", "Curiosity and willingness to learn"],
    desirable: ["Exposure to Stata, R or Python", "Completed NYSC or eligible for SIWES placement"],
    startDate: "April 2027 (6 months)",
    reportsTo: "Research Analyst",
  },
  {
    slug: 'communications-officer-part-time',
    title: 'Communications Officer',
    department: 'Communications',
    category: 'Full-Time and Part-Time Jobs',
    type: 'Part-time',
    location: 'Abuja / Hybrid',
    deadline: '2027-01-20',
    summary:
      'Turn research outputs into clear content for the website, newsletter and social channels.',
    description: ["We are looking for a part-time Communications Officer to help share SPM's research with a wider audience. You will turn reports and briefs into clear, engaging content for the website, newsletter and social channels."],
    responsibilities: ["Write and edit website articles, newsletter issues and social media posts", "Produce simple graphics and short video clips from research outputs", "Coordinate media requests and maintain the press list", "Track channel performance and report monthly"],
    requirements: ["Degree in Mass Communication, English, Economics or a related field", "2+ years' experience in communications or content creation", "Excellent writing and editing skills", "Experience managing organisational social media accounts"],
    desirable: ["Interest in economics or public policy", "Canva or Adobe design skills"],
    startDate: "Immediate (3 days a week)",
    reportsTo: "Head of Operations",
  },
  {
    slug: 'event-volunteer-colloquium',
    title: 'Event Volunteer, Paul Alaje Colloquium',
    department: 'Events',
    category: 'Volunteer Opportunities',
    type: 'Volunteer',
    location: 'Abuja',
    deadline: '2027-03-10',
    summary: 'Help with registration, logistics and guest support at the annual colloquium.',
    description: ["Volunteer at the annual Paul Alaje Colloquium, one of SPM's flagship knowledge events. Volunteers help the day run smoothly and get to meet economists, policymakers and practitioners."],
    responsibilities: ["Support guest registration and accreditation", "Guide guests and speakers around the venue", "Assist with session timing, microphones and materials", "Help with set-up and close-down"],
    requirements: ["Available on the event day and for one briefing session", "Friendly, punctual and well organised", "Based in or able to travel to Abuja"],
    desirable: ["Previous event volunteering experience", "Interest in economics or policy"],
    startDate: "Event date (to be confirmed)",
    reportsTo: "Events Coordinator",
  },
]

export const whyWorkWithUs = [
  {
    title: 'Professional development',
    icon: 'trending_up',
    body: 'Mentorship, training through SPM-Academy and structured feedback.',
  },
  {
    title: 'Research and publication opportunities',
    icon: 'edit_document',
    body: 'Co-author reports, working papers and articles in the SPM Journal.',
  },
  {
    title: 'Practical experience',
    icon: 'fact_check',
    body: 'Work on live engagements for governments, institutions and businesses.',
  },
  {
    title: 'Networking and collaboration',
    icon: 'groups',
    body: 'Work alongside economists, policymakers and development partners.',
  },
  {
    title: 'Career growth',
    icon: 'rocket',
    body: 'Clear progression paths and responsibility that grows with you.',
  },
  {
    title: 'Participation in impactful projects',
    icon: 'public',
    body: 'Contribute to evidence that shapes policy and economic outcomes.',
  },
]

export const applicationSteps = [
  { title: 'Browse available opportunities', body: 'Review the current vacancies and opportunity categories.' },
  { title: 'Read the requirements', body: 'Check the role summary, location and deadline before applying.' },
  { title: 'Complete the online application', body: 'Fill in the application form with your details.' },
  { title: 'Upload your CV and relevant documents', body: 'Attach your CV and, if you wish, a cover letter or writing sample.' },
  { title: 'Await feedback from our recruitment team', body: 'Shortlisted candidates are contacted for the next stage.' },
]

export const getVacancy = (slug: string) => vacancies.find((v) => v.slug === slug)

export const formatDeadline = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
