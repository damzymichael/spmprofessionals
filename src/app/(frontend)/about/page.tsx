import type { Metadata } from 'next'
import Image from 'next/image'

import type { LucideIcon } from 'lucide-react'
import {
  BadgeCheck,
  Eye,
  Flame,
  Hammer,
  HeartHandshake,
  Network,
  Sprout,
  Target,
  Trophy,
} from 'lucide-react'

import { FaLinkedin } from 'react-icons/fa6'

import { CtaBand, Icon, PageHero, Placeholder, Section, SectionHeading } from '@/components/ui'
import { partnerLabels } from '@/content/site'

export const metadata: Metadata = {
  title: 'About SPM Professionals │ Our Mission, Vision & Team',
  description:
    'SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance.',
}

const valueIcons: Record<string, LucideIcon> = {
  'Hard Work': Hammer,
  Excellence: Trophy,
  Leverage: Network,
  Professionalism: BadgeCheck,
  Enthusiasm: Flame,
  Respect: HeartHandshake,
  Stewardship: Sprout,
}

const leadership = [
  {
    name: 'Dr. Paul Alaje',
    linkedin: 'https://www.linkedin.com/in/paulalaje',
    title: 'Chief Economist and Partner',
    image: '/images/leadership/dr_paul_alaje.png',
    expertise: ['Macroeconomics', 'Fiscal & monetary policy', 'Public finance', 'Investment & taxation'],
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
    image: '/images/leadership/daniel_osaze.jpeg',
    expertise: ['Health economics', 'Macroeconomic research', 'Applied econometrics', 'Data analysis'],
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
    image: '/images/leadership/babatunde_olamide.jpeg',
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
    image: '/images/leadership/olayinka_abimbola.png',
    expertise: ['Data analysis', 'Research & reporting', 'GIS & spatial analysis', 'Environmental planning'],
    bio: [
      'Olayinka Abimbola is a Data Analyst and Research Associate at SPM Professionals, Abuja, Nigeria, with experience in data analysis, research, reporting, and information management.',
      'Olayinka specialises in collecting, cleaning, analysing, and visualising operational data using Power BI, SQL, Excel, and Python to generate accurate, actionable insights that support evidence-based management decisions. Skilled in preparing daily, weekly, and monthly reports, maintaining reliable, audit-ready records, and translating complex findings into clear insights for technical and nontechnical audiences.',
      "Olayinka holds a Master's degree in Environmental Planning and Protection from the University of Abuja and a B.Tech in Geography (Meteorology) from the Federal University of Technology, Minna. Previous research experience at the Institute for Peace and Conflict Resolution strengthened Olayinka's analytical, research, GIS, and report-writing capabilities.",
      'Olayinka also holds HSE Levels 1, 2 and 3 certifications, complementing a strong commitment to accuracy, structured analysis and professional excellence.',
    ],
  },
]

const values = [
  [
    'Hard Work',
    'We approach assignments with diligence, discipline and commitment to delivering work of appropriate quality.',
  ],
  [
    'Excellence',
    'We pursue high standards in analysis, professional conduct, communication and service delivery.',
  ],
  [
    'Leverage',
    'We use knowledge, partnerships, technology and available resources intelligently to create value.',
  ],
  [
    'Professionalism',
    'We act with competence, accountability, respect and integrity in our relationships and work.',
  ],
  [
    'Enthusiasm',
    'We bring energy, curiosity and a constructive attitude to challenges and opportunities.',
  ],
  [
    'Respect',
    'We value people, institutions, diverse perspectives and the contexts in which our partners operate.',
  ],
  ['Stewardship', 'We use entrusted resources responsibly and seek to create sustainable value.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SPM Professionals"
        crumbs={[{ label: 'About' }]}
        standfirst="SPM Professionals is a multidisciplinary research, advisory and development organisation committed to helping institutions understand challenges, make informed decisions and improve performance. Our work spans economic research and analysis, policy advisory, development consulting, public health, environment and climate, data and statistics, capacity building, and monitoring and evaluation."
      />

      <section id="who-we-are" className="bg-surface py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
              Who we are
            </h2>
            <p className="font-body text-body-lg text-text-primary text-pretty">
              We bring together professional expertise and analytical methods to support assignments
              that require clear thinking, reliable evidence and practical implementation. We work
              with public institutions, private organisations and development stakeholders to
              examine problems, assess options and design context-sensitive responses. Our work may
              involve research and diagnostics, policy and strategy development, programme design,
              data analysis, institutional strengthening, training, and evaluation.
            </p>
            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
              <h3 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">
                How we work
              </h3>
              <p className="font-body text-body-lg text-text-secondary text-pretty">
                We begin by understanding the client&apos;s objectives, operating environment and
                constraints. We then define the questions that need to be answered, select
                appropriate methods, engage relevant stakeholders and develop outputs that are
                useful for decision-making. We value clarity, professional integrity, collaboration
                and solutions that are appropriate to the context.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-porcelain-slate border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <Icon name="balance" className="text-[28px] text-deep-navy" />
              <p className="font-standfirst text-body-md lg:text-standfirst text-deep-navy text-pretty">
                At SPM, we believe that good decisions depend on credible evidence, capable
                institutions and the effective application of knowledge. We seek to connect these
                elements through research, advisory services and development practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="vision-mission"
        aria-label="Vision and mission"
        className="bg-porcelain-slate py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div className="group bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine">
            <span className="w-14 h-14 rounded-md bg-tangerine-glow text-spm-tangerine inline-flex items-center justify-center transition-colors duration-300 group-hover:bg-spm-tangerine group-hover:text-white">
              <Eye className="w-7 h-7" aria-hidden="true" />
            </span>
            <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">
              Our vision
            </h2>
            <p className="font-headline text-headline-sm text-text-primary text-pretty">
              To become Africa&apos;s leading developer of human capacity, businesses, economies and
              financial systems, empowering growth across the public and private sectors.
            </p>
          </div>
          <div className="group bg-surface border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine">
            <span className="w-14 h-14 rounded-md bg-tangerine-glow text-spm-tangerine inline-flex items-center justify-center transition-colors duration-300 group-hover:bg-spm-tangerine group-hover:text-white">
              <Target className="w-7 h-7" aria-hidden="true" />
            </span>
            <h2 className="font-headline text-headline-sm lg:text-headline-md text-deep-navy">
              Our mission
            </h2>
            <p className="font-headline text-headline-sm text-text-primary text-pretty">
              To help governments, institutions, businesses and individuals build excellent,
              high-performing and self-sustaining systems through sound strategies, professional
              expertise and recognised good practices.
            </p>
          </div>
        </div>
      </section>

      <Section id="values" label="Values">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
          Our values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {values.map(([title, body], i) => {
            const ValueIcon = valueIcons[title]
            return (
              <article
                key={title}
                className={`group bg-porcelain-slate border border-tangerine-glow rounded p-gutter-xl flex flex-col gap-gutter-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-spm-tangerine ${
                  i === values.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <span className="w-12 h-12 rounded-md bg-surface text-spm-tangerine inline-flex items-center justify-center transition-colors duration-300 group-hover:bg-spm-tangerine group-hover:text-white">
                  <ValueIcon className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-lg text-deep-navy">{title}</h3>
                <p className="font-body text-body-md text-text-secondary max-w-prose text-pretty">
                  {body}
                </p>
              </article>
            )
          })}
        </div>
      </Section>

      <Section id="leadership-team" tone="slate">
        <SectionHeading
          title="Leadership team"
          intro="Our leadership team brings together professional experience and specialist perspectives across research, economics, finance, policy, data and organisational development. The team provides strategic direction, technical oversight and leadership for the delivery of SPM's programmes and assignments."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {leadership.map((m) => (
            <article
              key={m.name}
              className="group bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:shadow-lg hover:border-spm-tangerine"
            >
              <div className="relative sm:w-48 shrink-0 aspect-4/5 sm:aspect-auto sm:self-stretch overflow-hidden bg-porcelain-slate">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  sizes="(min-width: 640px) 192px, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-text-primary">{m.name}</h3>
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on LinkedIn (opens in a new tab)`}
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 -mt-1 rounded-sm text-[#0A66C2] hover:bg-tangerine-glow transition-colors"
                    >
                      <FaLinkedin className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-spm-tangerine">
                    {m.title}
                  </span>
                </div>
                <p className="font-body text-body-sm text-text-secondary text-pretty">{m.bio[0]}</p>
                <details className="group/bio">
                  <summary className="list-none cursor-pointer inline-flex items-center gap-1 font-label text-label-sm text-text-primary hover:text-spm-tangerine [&::-webkit-details-marker]:hidden">
                    <span className="group-open/bio:hidden">Read full bio</span>
                    <span className="hidden group-open/bio:inline">Show less</span>
                    <Icon name="expand_more" className="text-[16px] transition-transform group-open/bio:rotate-180" />
                  </summary>
                  <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
                    {m.bio.slice(1).map((para) => (
                      <p key={para.slice(0, 24)} className="font-body text-body-sm text-text-secondary text-pretty">
                        {para}
                      </p>
                    ))}
                  </div>
                </details>
                <ul className="flex flex-wrap gap-gutter-xs pt-gutter-sm mt-auto border-t border-border-subtle">
                  {m.expertise.map((e) => (
                    <li
                      key={e}
                      className="px-gutter-sm py-0.5 rounded-sm bg-tangerine-glow text-spm-tangerine font-label text-label-sm"
                    >
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="institutional-partnerships">
        <SectionHeading
          title="Institutional partnerships"
          intro="Complex economic and development challenges require collaboration across disciplines and institutions. SPM Professionals values partnerships that strengthen research, technical delivery, knowledge exchange and institutional capacity."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <div className="bg-soft-tint border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-deep-navy">Partnership approach</h3>
            <p className="font-body text-body-md text-text-secondary">
              We seek to work with universities, research institutions, public agencies,
              professional organisations, development partners, civil-society organisations and
              private-sector institutions where shared objectives and complementary expertise create
              value.
            </p>
          </div>
          <div className="bg-soft-tint border border-border-subtle rounded p-gutter-xl flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-deep-navy">Collaboration areas</h3>
            <p className="font-body text-body-md text-text-secondary">
              Potential areas of collaboration include joint research, commissioned studies, policy
              dialogue, technical assistance, training, data initiatives, programme evaluation and
              knowledge dissemination.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {[0, 1, 2, 3].map((n) => (
            <article
              key={n}
              className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col"
            >
              <Placeholder className="rounded-none border-0 border-b min-h-[120px]">
                [Partner logo]
              </Placeholder>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="self-start px-gutter-xs py-0.5 rounded-sm bg-porcelain-slate font-label text-label-sm text-deep-navy">
                  {partnerLabels[n]}
                </span>
                <h3 className="font-title text-title-lg text-deep-navy">[Partner name]</h3>
                <p className="font-body text-body-sm text-text-secondary">
                  [Relationship description and collaboration period]
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
