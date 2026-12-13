export type JournalBlock =
  | { type: 'text'; heading: string; body: string[] }
  | { type: 'list'; heading: string; intro?: string; items: string[]; ordered?: boolean }
  | { type: 'placeholder'; heading: string; body: string }
  | { type: 'fields'; heading: string; items: { label: string; value: string }[] }

export type JournalPage = {
  slug: string
  title: string
  icon: string
  standfirst: string
  blocks: JournalBlock[]
}

export const journalTitle = 'SPM Journal of Applied Research and Development (SPM-JARD)'

export const publicationInfo = [
  { label: 'Publisher', value: 'SPM Professionals, Abuja, Nigeria.' },
  {
    label: 'ISSN / eISSN',
    value: 'To be obtained and verified through the International ISSN Centre. No ISSN or eISSN will be displayed until formally assigned.',
  },
  { label: 'Publication frequency', value: 'Biannual (two issues per year).' },
  { label: 'Language(s)', value: 'English.' },
  {
    label: 'Access model',
    value:
      "Open Access. Published articles are available online to researchers, academics, policymakers and other readers. Publication charges, licensing and copyright arrangements are governed by the journal's official policies.",
  },
  {
    label: 'Journal website / contact',
    value: [
      "Publisher's website: https://spmjard.com",
      'Journal platform: Open Journal Systems (OJS) – portal to be established.',
      'Email: spmprofessionals.abj@gmail.com',
      'Institutional contact: Hello@spmproffessionals.org',
    ].join('\n'),
  },
]

export const journalPages: JournalPage[] = [
  {
    slug: 'editorial-board',
    title: 'Editorial Board',
    icon: 'groups',
    standfirst:
      "The SPM-JARD Editorial Board provides academic and professional guidance on the journal's scope, quality standards and development. Editors are selected based on relevant expertise and their ability to contribute to a fair and rigorous editorial process.",
    blocks: [
      {
        type: 'fields',
        heading: 'Board members',
        items: [
          { label: '[Editor-in-Chief]', value: '[Name] – [Institutional affiliation], [Country], [Brief area of expertise]' },
          { label: '[Associate Editor]', value: '[Name] – [Institutional affiliation], [Country], [Brief area of expertise]' },
          { label: '[Section Editor]', value: '[Name] – [Institutional affiliation], [Country], [Brief area of expertise]' },
          { label: '[Board Member]', value: '[Name] – [Institutional affiliation], [Country], [Brief area of expertise]' },
        ],
      },
    ],
  },
  {
    slug: 'aims-and-scope',
    title: 'Aims and Scope',
    icon: 'target',
    standfirst: 'What SPM-JARD publishes, for authors and readers.',
    blocks: [
      {
        type: 'text',
        heading: 'Aims',
        body: [
          'SPM-JARD aims to provide a platform for high-quality applied research and interdisciplinary scholarship; encourage the exchange of ideas between researchers and practitioners; disseminate findings relevant to policy, institutions and development; and support the translation of research into practice.',
        ],
      },
      {
        type: 'text',
        heading: 'Scope',
        body: [
          'Subject areas may include economics and finance; public policy and governance; business and management; development studies; public health; environment and climate; data, statistics and research methods; education and human capital; and other related fields approved by the editorial board.',
        ],
      },
      {
        type: 'placeholder',
        heading: 'Article types',
        body: '[Confirm which categories are accepted: original research articles, review articles, short communications, case studies, policy analyses, methodological papers, book reviews or commentaries.]',
      },
      {
        type: 'text',
        heading: 'Editorial fit',
        body: [
          "Submissions must demonstrate relevance to the journal's scope, a clear contribution, appropriate methods, ethical compliance and adequate engagement with relevant literature.",
        ],
      },
    ],
  },
  {
    slug: 'author-guidelines',
    title: 'Author Guidelines',
    icon: 'edit_document',
    standfirst: 'Complete instructions to review before submitting a manuscript to SPM-JARD.',
    blocks: [
      {
        type: 'text',
        heading: 'Before submission',
        body: [
          "Authors should ensure that the manuscript is original, has not been published previously and is not under consideration by another journal, except where the journal's approved policy provides otherwise. All authors should approve the submitted version and agree to the authorship and contribution statement.",
        ],
      },
      {
        type: 'text',
        heading: 'Manuscript preparation',
        body: [
          "Prepare the manuscript using the journal's approved template. Include a clear title, author details in the required separate file or metadata fields, abstract, keywords, main text, references, tables, figures and required declarations.",
          'Word limits and referencing style: [Insert approved requirements]. Manuscript template: [Insert template download].',
        ],
      },
      {
        type: 'text',
        heading: 'Research ethics',
        body: [
          'Where applicable, authors must provide ethics approval details, informed-consent statements, permissions for third-party material, trial or study registration details and data availability statements.',
        ],
      },
      {
        type: 'text',
        heading: 'Declarations',
        body: [
          "Submissions should disclose funding, conflicts of interest, author contributions, acknowledgements and any use of generative tools in accordance with the journal's approved policy.",
        ],
      },
      {
        type: 'text',
        heading: 'Figures and tables',
        body: [
          'Figures and tables should be numbered, titled, cited in the text and supplied at publication quality. Authors must confirm rights to reproduce any third-party material.',
        ],
      },
      {
        type: 'list',
        heading: 'Submission checklist',
        items: [
          'Scope fit',
          'Originality',
          'Author approval',
          'Complete metadata',
          'Abstract and keywords',
          'References',
          'Ethics and consent statements where applicable',
          'Funding and conflict declarations',
          'Figure/table permissions',
          'Required files',
        ],
      },
    ],
  },
  {
    slug: 'submit',
    title: 'Submit Manuscript',
    icon: 'upload_file',
    standfirst:
      "SPM-JARD welcomes submissions that meet its aims and scope. Authors should review the journal's author guidelines and publication ethics policies before submitting.",
    blocks: [
      {
        type: 'placeholder',
        heading: 'Submission route',
        body: '[Insert secure journal submission portal URL or approved email submission instructions.]',
      },
      {
        type: 'list',
        heading: 'Submission steps',
        ordered: true,
        items: [
          'Create or access an author account',
          'Enter manuscript title and abstract',
          'Add all authors and affiliations',
          'Select article type and keywords',
          'Upload manuscript and supplementary files',
          'Complete declarations',
          'Review the submission',
          'Submit',
        ],
      },
      {
        type: 'text',
        heading: 'Confirmation',
        body: [
          'After successful submission, the corresponding author should receive a confirmation and manuscript reference number through the journal system.',
        ],
      },
      {
        type: 'text',
        heading: 'Status updates',
        body: ["Authors should use the submission system or the journal's designated contact channel for status enquiries."],
      },
    ],
  },
  {
    slug: 'peer-review',
    title: 'Peer Review',
    icon: 'rate_review',
    standfirst: "The journal's review model and safeguards.",
    blocks: [
      {
        type: 'text',
        heading: 'Policy statement',
        body: [
          'SPM-JARD uses a peer-review process intended to assess the quality, originality, relevance, methodological soundness and clarity of submitted manuscripts.',
        ],
      },
      {
        type: 'text',
        heading: 'Process',
        body: [
          'Submissions undergo an initial editorial screening for scope, completeness and basic requirements. Suitable manuscripts are assigned to qualified reviewers. Editors consider reviewer comments and make an editorial decision, which may include acceptance, revision or rejection.',
        ],
      },
      {
        type: 'text',
        heading: 'Confidentiality and conflicts',
        body: [
          'Editors and reviewers must treat manuscripts and review materials confidentially, disclose conflicts of interest and decline assignments where impartiality may be compromised.',
        ],
      },
      {
        type: 'placeholder',
        heading: 'Review model and targets',
        body: '[Specify single-anonymous, double-anonymous or open review; number of reviewers; reviewer selection policy; expected timelines if supported by operational capacity; and appeal route.]',
      },
    ],
  },
  {
    slug: 'ethics',
    title: 'Publication Ethics',
    icon: 'gavel',
    standfirst: 'Transparent standards for responsible scholarly publishing.',
    blocks: [
      {
        type: 'text',
        heading: 'Core principles',
        body: [
          'SPM-JARD expects authors, editors and reviewers to uphold honesty, transparency, accountability, fairness and respect for the scholarly record.',
        ],
      },
      {
        type: 'text',
        heading: 'Authorship',
        body: [
          'Authorship should reflect substantial scholarly contributions and approval of the final manuscript. Contributors who do not meet authorship criteria should be acknowledged with their permission.',
        ],
      },
      {
        type: 'text',
        heading: 'Originality and plagiarism',
        body: [
          "Submissions may be screened for text overlap and originality concerns. Suspected plagiarism, duplicate publication, fabrication, falsification or inappropriate image/data manipulation will be assessed under the journal's approved procedures.",
        ],
      },
      {
        type: 'text',
        heading: 'Human and animal research',
        body: [
          'Research involving human participants or animals must provide relevant ethics approval and consent information, or explain why approval was not required under applicable rules.',
        ],
      },
      {
        type: 'text',
        heading: 'Conflicts and funding',
        body: [
          'Authors, editors and reviewers must disclose relevant financial and non-financial conflicts. Funding sources and the role of funders should be stated.',
        ],
      },
      {
        type: 'text',
        heading: 'Corrections and retractions',
        body: [
          'The journal maintains a transparent process for corrections, expressions of concern and retractions where material errors or misconduct affect the reliability of the published record.',
        ],
      },
      {
        type: 'placeholder',
        heading: 'Complaints and appeals',
        body: "[Insert the journal's designated process, responsible editor and contact details.]",
      },
    ],
  },
  {
    slug: 'issues',
    title: 'Current Issue & Archives',
    icon: 'library_books',
    standfirst:
      'Explore the current issue of SPM-JARD and browse the journal archive. Each issue page presents its publication details and table of contents, with links to individual articles.',
    blocks: [
      {
        type: 'fields',
        heading: 'Current issue',
        items: [
          { label: 'Volume / Issue', value: '[Vol.], [Issue]' },
          { label: 'Publication date', value: '[Date]' },
          { label: 'Issue title or theme', value: '[Theme]' },
          { label: 'Editorial note', value: '[Editorial note]' },
        ],
      },
      {
        type: 'placeholder',
        heading: 'Articles in this issue',
        body: '[Article list: title, authors and affiliations, abstract, keywords, publication date, DOI only if assigned, citation and full text/PDF.]',
      },
      {
        type: 'placeholder',
        heading: 'Archive',
        body: '[Previous issues to be supplied.]',
      },
    ],
  },
  {
    slug: 'special-issues',
    title: 'Special Issues',
    icon: 'auto_stories',
    standfirst:
      "SPM-JARD may publish special issues that bring together research on significant themes or emerging questions. Special issues are developed under editorial oversight and follow the journal's established standards for peer review and publication ethics.",
    blocks: [
      {
        type: 'fields',
        heading: 'Call for papers',
        items: [
          { label: 'Theme', value: '[Insert]' },
          { label: 'Guest editor(s)', value: '[Insert verified names and affiliations]' },
          { label: 'Scope', value: '[Describe topics]' },
          { label: 'Article types', value: '[Confirm]' },
          { label: 'Submission opening date', value: '[Insert]' },
          { label: 'Deadline', value: '[Insert]' },
          { label: 'Expected publication period', value: '[Insert]' },
          { label: 'Submission link', value: '[Insert]' },
        ],
      },
      {
        type: 'text',
        heading: 'Editorial safeguards',
        body: [
          "Guest editors must disclose conflicts and follow the journal's editorial and review policies. Special-issue submissions receive the same standards of independent assessment as regular submissions.",
        ],
      },
    ],
  },
  {
    slug: 'reviewers',
    title: 'Reviewer Registration',
    icon: 'person_add',
    standfirst:
      'SPM-JARD welcomes expressions of interest from researchers and professionals with relevant subject expertise and experience. Reviewers contribute to the quality and integrity of scholarly publishing by providing fair, constructive and timely assessments.',
    blocks: [
      {
        type: 'list',
        heading: 'Information we ask for',
        items: [
          'Full name',
          'Institutional affiliation',
          'Professional email',
          'Country',
          'Areas of expertise',
          'Keywords',
          'ORCID/profile link (optional)',
          'Qualifications/experience summary',
          'Consent to be contacted',
          'Conflict-of-interest declaration',
        ],
      },
      {
        type: 'text',
        heading: 'Reviewer expectations',
        body: [
          'Reviewers should accept only assignments within their competence, maintain confidentiality, declare conflicts, provide objective and constructive feedback and respect agreed review deadlines.',
        ],
      },
      {
        type: 'placeholder',
        heading: 'How to register',
        body: '[Insert reviewer registration link or email address.]',
      },
    ],
  },
]
