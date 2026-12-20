export type LeadershipSeed = {
  name: string
  title: string
  linkedin?: string
  /** File in public/images/leadership. */
  photo: string
  expertise: string[]
  /** Paragraphs; stored in the CMS separated by blank lines. */
  bio: string[]
}

/** Leadership team, in the order shown on the About page. */
export const leadershipSeedData: LeadershipSeed[] = [
  {
    name: 'Dr. Paul Alaje',
    linkedin: 'https://www.linkedin.com/in/paulalaje',
    title: 'Chief Economist and Partner',
    photo: 'dr_paul_alaje.png',
    expertise: [
      'Macroeconomics',
      'Fiscal & monetary policy',
      'Public finance',
      'Investment & taxation',
    ],
    bio: [
      'Dr. Paul Alaje is Chief Economist & Partner at SPM Professionals, where he leads economic research, policy analysis and strategic advisory for governments, institutions, and businesses.',
      "A leading Nigerian economist, policy strategist, researcher and public intellectual with over 15 years' experience, he specialises in macroeconomic analysis, fiscal and monetary policy, financial economics, development, structural transformation, productivity, industrialisation, investment and taxation, translating economic dynamics into actionable policy and strategy.",
      'He holds a PhD in Economics from Nile University of Nigeria, a PhD in Financial Management from Rushford Business School, an MPhil from Nile University, an MSc in Accounting and Finance with Merit from the University of Chichester, and a BSc in Economics from Obafemi Awolowo University.',
      "He advises public and private sector stakeholders on policy, investment, public finance and competitiveness, and is a commentator on BBC, Al Jazeera, CNBC Africa, CGTN and Channels Television on Nigeria's outlook, reforms and Africa's transformation.",
    ],
  },
  {
    name: 'Daniel Osaze',
    linkedin: 'https://www.linkedin.com/in/daniel-osaze-757903120',
    title: 'Head of Research',
    photo: 'daniel_osaze.jpeg',
    expertise: [
      'Health economics',
      'Macroeconomic research',
      'Applied econometrics',
      'Data analysis',
    ],
    bio: [
      'Daniel Osaze is an economist serving as Head of Research at SPM Professionals. He holds a BSc in Economics and Statistics and an MSc in Economics (Health Economics and Health Finance) from the University of Benin.',
      'He leads research planning and oversees policy briefs, working papers, reports and publications. His responsibilities include quality assurance, analytical review, data validation and ensuring the accuracy and policy relevance of outputs. He contributes to stakeholder engagement, policy dialogue, partnerships and communicating findings.',
      'At SPM Professionals, he contributes to developing the SPM economic intelligence indices. His expertise spans macroeconomic and health economics research, time-series and panel-data econometrics, System GMM, ARDL, PCA, and data analysis using Stata, R, EViews, Power BI and SQL. He has contributed to peer-reviewed and Scopus-indexed publications.',
    ],
  },
  {
    name: 'Babatunde Olamide Olaoluwa',
    linkedin: 'https://www.linkedin.com/in/babatunde-olamide-olaoluwa-924285267/',
    title: 'Head of Development',
    photo: 'babatunde_olamide.jpeg',
    expertise: ['Development economics', 'Applied econometrics', 'Policy analysis', 'Forecasting'],
    bio: [
      'Babatunde Olamide Olaoluwa is an Economist, Applied Researcher and Econometrician serving as Head of Development at SPM Professionals. He holds an MSc in Economics with Distinction and a BSc in Economics with First Class Honours from the Federal University Lokoja. He also holds an Ordinary National Diploma in Accountancy from the Federal Polytechnic, Ado-Ekiti.',
      "At SPM Professionals, he leads development initiatives, contributing to the organisation's strategic growth through development consulting, project design, programme coordination and institutional partnerships. His responsibilities encompass stakeholder engagement, identifying development opportunities, preparing project proposals, coordinating consultancy initiatives and fostering collaborations with government institutions, private-sector organisations and development partners.",
      'His research interests span development economics, macroeconomic analysis, monetary and fiscal economics, public finance, financial development and economic growth. He has expertise in applied econometrics, quantitative research, policy analysis and forecasting, using STATA, EViews, SPSS and Microsoft Excel to generate evidence-based insights for development planning and decision-making.',
    ],
  },
  {
    name: 'Olayinka Abimbola',
    linkedin: 'https://www.linkedin.com/in/abimbola-olayinka-6aa4a637b',
    title: 'Data Analyst | Research Associate',
    photo: 'olayinka_abimbola.png',
    expertise: [
      'Data analysis',
      'Research & reporting',
      'GIS & spatial analysis',
      'Environmental planning',
    ],
    bio: [
      'Olayinka Abimbola is a Data Analyst and Research Associate at SPM Professionals, Abuja, Nigeria, with experience in data analysis, research, reporting, and information management.',
      'Olayinka specialises in collecting, cleaning, analysing, and visualising operational data using Power BI, SQL, Excel, and Python to generate accurate, actionable insights that support evidence-based management decisions. Skilled in preparing daily, weekly, and monthly reports, maintaining reliable, audit-ready records, and translating complex findings into clear insights for technical and nontechnical audiences.',
      "Olayinka holds a Master's degree in Environmental Planning and Protection from the University of Abuja and a B.Tech in Geography (Meteorology) from the Federal University of Technology, Minna. Previous research experience at the Institute for Peace and Conflict Resolution strengthened Olayinka's analytical, research, GIS, and report-writing capabilities.",
      'Olayinka also holds HSE Levels 1, 2 and 3 certifications, complementing a strong commitment to accuracy, structured analysis and professional excellence.',
    ],
  },
]
