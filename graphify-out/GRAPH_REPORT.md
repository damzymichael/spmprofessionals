# Graph Report - spm_professionals  (2026-12-20)

## Corpus Check
- 140 files · ~144,374 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 1, .csv 1)

## Summary
- 901 nodes · 2037 edges · 52 communities (43 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 601,546 input · 0 output

## Graph Freshness
- Built from commit: `bae24cbd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ResearchDetail.tsx
- [section]/page.tsx
- PageHero
- Partners.ts
- (payload)/layout.tsx
- Prototype About & Contact
- Design Brief & Palette
- Journal Author Guidelines
- [category]/[slug]/page.tsx
- Dev Tooling Dependencies
- TypeScript Config
- payload-types.ts
- dependencies
- Payload & Cloudinary Stack
- seedAll.ts
- Research Hub Prototype
- PRD & Content Map
- Services Prototype
- npm Scripts
- Operations & Handover
- Economic Indices
- generate-index-pdfs.ts
- Prettier Config
- ui.tsx
- Brand Logo & Favicon
- Graphify Instructions
- CaseStudies.ts
- package.json
- PostCSS Config
- Contact Page Spec
- Vision, Mission & Values
- leadership.ts
- Forms.tsx
- seedCaseStudies.ts
- seedPublications.ts
- Indices.ts
- (frontend)/layout.tsx
- next-sitemap@^4.2.3
- reports/[slug]/page.tsx
- eslint-config-next
- @payloadcms/db-mongodb
- Icon
- services/[slug]/page.tsx
- Testimonials.ts
- site.ts
- lib/research.ts
- careers/page.tsx
- seedInsights.ts
- Insights.ts
- Leadership.ts
- projects-data.ts

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 74 edges
2. `next` - 58 edges
3. `PageHero()` - 51 edges
4. `Section()` - 47 edges
5. `cn()` - 45 edges
6. `payload` - 40 edges
7. `CtaBand()` - 25 edges
8. `HomePage()` - 23 edges
9. `Doc` - 19 edges
10. `compilerOptions` - 17 edges

## Surprising Connections (you probably didn't know these)
- `graphify knowledge graph usage rules` --conceptually_related_to--> `graphify skill (/graphify trigger)`  [INFERRED]
  CLAUDE.md → .claude/CLAUDE.md
- `Contact form client-side validation (setFieldError)` --conceptually_related_to--> `Hosted form endpoints (Formspree env vars)`  [INFERRED]
  prototype/contact.html → README.md
- `[Square bracket] placeholder convention` --conceptually_related_to--> `Leadership team placeholders`  [INFERRED]
  README.md → prototype/about.html
- `SPM newsletter signup form` --conceptually_related_to--> `Hosted form endpoints (Formspree env vars)`  [INFERRED]
  prototype/insights/index.html → README.md
- `SPM Professionals static website (Next.js 16 + Tailwind 4)` --references--> `Homepage prototype`  [INFERRED]
  README.md → prototype/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Knowledge & Engagement section** — docs_spm_website_remaining_work_checklist_updated_navigation, docs_spm_professionals_full_website_content_spm_jard, docs_spm_website_remaining_work_checklist_paul_alaje_colloquium, docs_spm_website_remaining_work_checklist_spm_academy [EXTRACTED 1.00]
- **Research section navigation flow** — prototype_research_index_page, prototype_research_research_library_page, prototype_research_record_detail_page, prototype_research_spm_economic_page, prototype_research_single_index_page_template_page [EXTRACTED 1.00]
- **SPM Economic Intelligence index family** — docs_spm_professionals_page_content_map_spm_economic_intelligence, docs_spm_professionals_page_content_map_emi_index, docs_spm_professionals_page_content_map_esi_index, docs_spm_professionals_page_content_map_iai_index, docs_spm_professionals_page_content_map_fsi_index [EXTRACTED 1.00]
- **Track Record content hierarchy** — prototype_track_record_index_page, prototype_track_record_project_listing_page, prototype_track_record_case_study_template_page [EXTRACTED 1.00]
- **Cloudinary media pipeline** — docs_operations_cloudinary_checklist [INFERRED 0.85]
- **SPM-JARD manuscript submission flow** — prototype_spm_jard_journal_index_page, prototype_spm_jard_journal_author_guildelines_page, prototype_spm_jard_journal_submit_manuscript_page, prototype_spm_jard_journal_submit_manuscript_eight_step_submission [INFERRED 0.85]
- **HTML prototype pages sharing nav, tokens and footer** — prototype_index_homepage, prototype_404_page, prototype_error_page, prototype_about_page, prototype_contact_page, prototype_insights_index_insights_page, prototype_insights_article_template_article_page [INFERRED 0.95]

## Communities (52 total, 9 thin omitted)

### Community 0 - "ResearchDetail.tsx"
Cohesion: 0.12
Nodes (23): FundedProjectsPage(), metadata, metadata, ReportsPage(), revalidate, metadata, revalidate, WorkingPapersPage() (+15 more)

### Community 1 - "[section]/page.tsx"
Cohesion: 0.05
Nodes (59): lucide-react@^1.90.0, lucide-react, metadata, revalidate, valueIcons, values, HomePage(), revalidate (+51 more)

### Community 2 - "PageHero"
Cohesion: 0.16
Nodes (27): AboutPage(), JournalPage(), metadata, KnowledgeEngagementPage(), PrivacyPage(), EconomicIntelligencePage(), collections, metadata (+19 more)

### Community 3 - "Partners.ts"
Cohesion: 0.15
Nodes (12): afterChange(), afterDelete(), PartnerRelationship, partnerRelationships, Partners, revalidate(), afterChange(), afterDelete() (+4 more)

### Community 4 - "(payload)/layout.tsx"
Cohesion: 0.08
Nodes (16): nextConfig, securityHeaders, @payloadcms/next, importMap, Args, Args, GET, OPTIONS (+8 more)

### Community 5 - "Prototype About & Contact"
Cohesion: 0.08
Nodes (32): 404 Page Not Found prototype, Institutional partnerships, Leadership team placeholders, About page prototype, SPM values (Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship), SPM vision & mission, Contact form client-side validation (setFieldError), Enquiry types (consulting, research, journal, media...) (+24 more)

### Community 6 - "Design Brief & Palette"
Cohesion: 0.07
Nodes (28): Color Palette, Deep Institutional Navy #0F2036, SPM Tangerine #FF5500 (primary), Data visualisation standards (observed vs estimate vs projection, table view), Website Design Brief, Hero video direction (layering, fallbacks, accessible pause), Information architecture (seven nav items), Open questions for SPM (+20 more)

### Community 7 - "Journal Author Guidelines"
Cohesion: 0.09
Nodes (28): Checklist progress counter script, Declarations (funding, conflicts, generative tools), Author Guidelines Page, Research Ethics, Submission Checklist (10 items), Current Issue & Archives, Editorial Board, SPM-JARD Journal Home Page (+20 more)

### Community 8 - "[category]/[slug]/page.tsx"
Cohesion: 0.10
Nodes (32): @payloadcms/richtext-lexical@^3.96.0, @payloadcms/richtext-lexical, InsightCategoryPage(), Props, revalidate, dynamicParams, generateMetadata(), InsightArticlePage() (+24 more)

### Community 9 - "Dev Tooling Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^9.16.0, postcss@^8.5.34, prettier@^3.4.2, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@22.19.9, @types/nodemailer@^8.0.2 (+13 more)

### Community 10 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 11 - "payload-types.ts"
Cohesion: 0.06
Nodes (30): Auth, CaseStudiesSelect, CollectionsWidget, Config, DocumentsSelect, IndicesSelect, InsightsSelect, LeadershipSelect (+22 more)

### Community 12 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, cross-env@^10.1.0, graphql@^16.15.0, @jhb.software/payload-cloudinary-plugin@^0.2.1, next@16.4.6, nodemailer@^10.6.7, payload@^3.96.0, @payloadcms/next@^3.96.0 (+11 more)

### Community 13 - "Payload & Cloudinary Stack"
Cohesion: 0.17
Nodes (14): payload, Documents, Media, Publications, PublicationTopics, PublicationTypes, researchHooks, slugify() (+6 more)

### Community 14 - "seedAll.ts"
Cohesion: 0.13
Nodes (17): LeadershipSeed, leadershipSeedData, Options, seedAll(), seedCaseStudies(), PHOTO_DIR, photoId(), seedLeadership() (+9 more)

### Community 15 - "Research Hub Prototype"
Cohesion: 0.12
Nodes (17): Funded Projects, Research Hub Page, Reports, Working Papers and Policy Briefs, Abstract, Citation, Keywords, Methodology Note (+9 more)

### Community 16 - "PRD & Content Map"
Cohesion: 0.12
Nodes (14): Eight Core Services, Footer Copy, Functional Requirements FR-01..FR-14, Gaps and Mismatches (Part 4), Homepage Module Map (PRD 6.1), Insight Section, Main Navigation, 404 Page Copy (+6 more)

### Community 17 - "Services Prototype"
Cohesion: 0.15
Nodes (14): Capacity Building, Data and Statistics, Development Consulting, Economic Research and Analysis, Environment and Climate, Monitoring and Evaluation, Services Index Page, Policy Advisory (+6 more)

### Community 18 - "npm Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, dev, generate:importmap, generate:index-pdfs, generate:types, lint, lint:fix (+5 more)

### Community 19 - "Operations & Handover"
Cohesion: 0.33
Nodes (6): Cloudinary checklist (PDF delivery, size limits, backups), Operations & Handover Guide, MongoDB backup & restore procedure, Ownership & handover checklist, Scheduled publishing cron runner (/api/payload-jobs/run), Security: MFA mitigation, least privilege, headers

### Community 20 - "Economic Indices"
Cohesion: 0.53
Nodes (6): EMI Index, ESI Index, FSI Index, IAI Index, Index Profile Template (PRD 8.2), SPM Economic Intelligence

### Community 21 - "generate-index-pdfs.ts"
Cohesion: 0.12
Nodes (21): Doc, draw(), enc(), GREY, methodology(), NAVY, OUT, releaseBriefing() (+13 more)

### Community 22 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 23 - "ui.tsx"
Cohesion: 0.12
Nodes (14): next, react, AcademyPage(), metadata, items, metadata, metadata, topics (+6 more)

### Community 24 - "Brand Logo & Favicon"
Cohesion: 0.50
Nodes (4): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish)

### Community 27 - "CaseStudies.ts"
Cohesion: 0.60
Nodes (4): afterChange(), afterDelete(), CaseStudies, revalidate()

### Community 28 - "package.json"
Cohesion: 0.14
Nodes (13): @hookform/resolvers@^7.0.21, sharp@^0.35.6, zod@^4.6.7, description, engines, node, name, private (+5 more)

### Community 32 - "leadership.ts"
Cohesion: 0.40
Nodes (5): getLeadership(), TeamMember, toMember(), Leadership, Media

### Community 33 - "Forms.tsx"
Cohesion: 0.14
Nodes (14): ContactPage(), details, mapQuery, metadata, CareerApplicationForm(), validate(), ContactForm(), ENDPOINTS (+6 more)

### Community 35 - "seedPublications.ts"
Cohesion: 0.33
Nodes (7): PublicationSeed, publicationSeedData, publicationTopicSeedData, PublicationTypeSeed, publicationTypeSeedData, ensureByName(), seedPublications()

### Community 36 - "Indices.ts"
Cohesion: 0.47
Nodes (4): afterChange(), afterDelete(), Indices, revalidate()

### Community 37 - "(frontend)/layout.tsx"
Cohesion: 0.08
Nodes (28): react-icons@^5.7.0, react-icons, crimsonPro, lato, metadata, RootLayout(), splineSansMono, Footer() (+20 more)

### Community 39 - "reports/[slug]/page.tsx"
Cohesion: 0.15
Nodes (15): dynamicParams, generateMetadata(), Page(), Props, revalidate, SECTION, dynamicParams, generateMetadata() (+7 more)

### Community 40 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 42 - "Icon"
Cohesion: 0.26
Nodes (10): anchor(), Block(), JournalSubPage(), Props, metadata, ServicesPage(), CopyButton(), cn() (+2 more)

### Community 43 - "services/[slug]/page.tsx"
Cohesion: 0.22
Nodes (7): H2(), Props, related, sections, ServicePage(), ServiceDetail, serviceDetails

### Community 44 - "Testimonials.ts"
Cohesion: 0.60
Nodes (4): afterChange(), afterDelete(), revalidate(), Testimonials

### Community 45 - "site.ts"
Cohesion: 0.07
Nodes (38): indexFamilyHeading(), metadata, NUMBER_WORDS, revalidate, dynamicParams, formatDate(), generateMetadata(), IndexPage() (+30 more)

### Community 46 - "lib/research.ts"
Cohesion: 0.40
Nodes (5): formatResearchDate(), toRecord(), Publication, PublicationTopic, PublicationType

### Community 47 - "careers/page.tsx"
Cohesion: 0.15
Nodes (19): CareersPage(), metadata, BulletList(), dynamicParams, generateMetadata(), Props, VacancyPage(), NotFound() (+11 more)

### Community 48 - "seedInsights.ts"
Cohesion: 0.17
Nodes (15): articleToRichText(), block(), bodyNodes(), editorState(), Node, paragraphs(), plainTextToRichText(), textNode() (+7 more)

### Community 49 - "Insights.ts"
Cohesion: 0.60
Nodes (4): afterChange(), afterDelete(), Insights, revalidate()

### Community 50 - "Leadership.ts"
Cohesion: 0.60
Nodes (4): afterChange(), afterDelete(), Leadership, revalidate()

## Ambiguous Edges - Review These
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to

## Knowledge Gaps
- **92 isolated node(s):** `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract`, `Citation`, `Keywords` (+87 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 347 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `ui.tsx` to `ResearchDetail.tsx`, `[section]/page.tsx`, `PageHero`, `Partners.ts`, `(payload)/layout.tsx`, `[category]/[slug]/page.tsx`, `dependencies`, `CaseStudies.ts`, `package.json`, `Forms.tsx`, `Indices.ts`, `(frontend)/layout.tsx`, `reports/[slug]/page.tsx`, `Icon`, `services/[slug]/page.tsx`, `Testimonials.ts`, `site.ts`, `careers/page.tsx`, `Insights.ts`, `Leadership.ts`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **What connects `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract` to the rest of the system?**
  _92 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ResearchDetail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12310606060606061 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `Payload & Cloudinary Stack` to `[section]/page.tsx`, `Partners.ts`, `(payload)/layout.tsx`, `[category]/[slug]/page.tsx`, `dependencies`, `seedAll.ts`, `generate-index-pdfs.ts`, `CaseStudies.ts`, `package.json`, `leadership.ts`, `seedCaseStudies.ts`, `seedPublications.ts`, `Indices.ts`, `reports/[slug]/page.tsx`, `Testimonials.ts`, `lib/research.ts`, `seedInsights.ts`, `Insights.ts`, `Leadership.ts`, `projects-data.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `[section]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053703703703703705 - nodes in this community are weakly interconnected._
- **Why does `SPM Professionals static website (Next.js 16 + Tailwind 4)` connect `Prototype About & Contact` to `(frontend)/layout.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._