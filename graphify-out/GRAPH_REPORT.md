# Graph Report - spm_professionals  (2026-12-18)

## Corpus Check
- 99 files · ~128,764 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 1, .csv 1)

## Summary
- 704 nodes · 1485 edges · 52 communities (39 shown, 13 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.85)
- Token cost: 601,546 input · 0 output

## Graph Freshness
- Built from commit: `1a52723a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- Forms.tsx
- searchIndex.ts
- site.ts
- (payload)/layout.tsx
- Prototype About & Contact
- Design Brief & Palette
- Journal Author Guidelines
- Colloquium & Error Routes
- Dev Tooling Dependencies
- TypeScript Config
- payload-types.ts
- dependencies
- Payload & Cloudinary Stack
- [section]/page.tsx
- Research Hub Prototype
- PRD & Content Map
- Services Prototype
- npm Scripts
- Operations & Handover
- Economic Indices
- generate-index-pdfs.ts
- Prettier Config
- ESLint Config
- Brand Logo & Favicon
- Graphify Instructions
- Lexical Rich Text
- package.json
- PostCSS Config
- Contact Page Spec
- Vision, Mission & Values
- indices/[slug]/page.tsx
- (frontend)/page.tsx
- @payloadcms/next
- seedIndices.ts
- Indices.ts
- [...slug]/route.ts
- @hookform/resolvers@^7.0.21
- services/[slug]/page.tsx
- indices.ts
- @payloadcms/db-mongodb
- (frontend)/layout.tsx
- Header.tsx
- economic-intelligence/page.tsx
- react
- contact/page.tsx
- react-dom@19.2.9
- sharp
- zod
- @tailwindcss/postcss@^4.3.5
- @types/nodemailer@^8.0.2

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 62 edges
2. `PageHero()` - 49 edges
3. `next` - 47 edges
4. `Section()` - 45 edges
5. `cn()` - 37 edges
6. `CtaBand()` - 23 edges
7. `Doc` - 19 edges
8. `compilerOptions` - 17 edges
9. `react` - 16 edges
10. `Placeholder()` - 15 edges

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

## Communities (52 total, 13 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.06
Nodes (69): lucide-react, AboutPage(), leadership, metadata, valueIcons, values, AcademyPage(), metadata (+61 more)

### Community 1 - "Forms.tsx"
Cohesion: 0.10
Nodes (30): CareersPage(), metadata, BulletList(), dynamicParams, generateMetadata(), Props, VacancyPage(), NotFound() (+22 more)

### Community 2 - "searchIndex.ts"
Cohesion: 0.21
Nodes (9): SUGGESTED, JournalBlock, JournalPage, journalPages, journalTitle, publicationInfo, SearchEntry, searchIndex (+1 more)

### Community 3 - "site.ts"
Cohesion: 0.16
Nodes (13): react-icons, socials, usefulLinks, enquiryTypes, footerLinks, InsightCategory, NavItem, NavLink (+5 more)

### Community 4 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (4): importMap, Args, Args, Args

### Community 5 - "Prototype About & Contact"
Cohesion: 0.08
Nodes (32): 404 Page Not Found prototype, Institutional partnerships, Leadership team placeholders, About page prototype, SPM values (Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship), SPM vision & mission, Contact form client-side validation (setFieldError), Enquiry types (consulting, research, journal, media...) (+24 more)

### Community 6 - "Design Brief & Palette"
Cohesion: 0.07
Nodes (28): Color Palette, Deep Institutional Navy #0F2036, SPM Tangerine #FF5500 (primary), Data visualisation standards (observed vs estimate vs projection, table view), Website Design Brief, Hero video direction (layering, fallbacks, accessible pause), Information architecture (seven nav items), Open questions for SPM (+20 more)

### Community 7 - "Journal Author Guidelines"
Cohesion: 0.09
Nodes (28): Checklist progress counter script, Declarations (funding, conflicts, generative tools), Author Guidelines Page, Research Ethics, Submission Checklist (10 items), Current Issue & Archives, Editorial Board, SPM-JARD Journal Home Page (+20 more)

### Community 8 - "Colloquium & Error Routes"
Cohesion: 0.13
Nodes (16): next, Props, findArticle(), generateMetadata(), InsightArticlePage(), Props, InsightPage(), metadata (+8 more)

### Community 9 - "Dev Tooling Dependencies"
Cohesion: 0.12
Nodes (17): devDependencies, eslint@^9.16.0, postcss@^8.5.34, prettier@^3.4.2, tailwindcss@^4.3.5, @types/node@22.19.9, @types/react@19.2.14, @types/react-dom@19.2.3 (+9 more)

### Community 10 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 11 - "payload-types.ts"
Cohesion: 0.09
Nodes (21): Auth, CollectionsWidget, Config, DocumentsSelect, IndicesSelect, Media, MediaSelect, payload (+13 more)

### Community 12 - "dependencies"
Cohesion: 0.12
Nodes (17): dependencies, cross-env@^10.1.0, graphql@^16.15.0, @jhb.software/payload-cloudinary-plugin@^0.2.1, lucide-react@^1.90.0, next@16.4.6, next-sitemap@^4.2.3, @payloadcms/ui@^3.96.0 (+9 more)

### Community 13 - "Payload & Cloudinary Stack"
Cohesion: 0.20
Nodes (9): payload@^3.96.0, payload, Documents, Media, Users, env, envSchema, dirname (+1 more)

### Community 14 - "[section]/page.tsx"
Cohesion: 0.10
Nodes (20): bodies, CaseStudies(), caseStudySections, impactIndicators, outcomeAreas, Partnerships(), Projects(), Props (+12 more)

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
Cohesion: 0.14
Nodes (19): Doc, draw(), enc(), GREY, methodology(), NAVY, OUT, releaseBriefing() (+11 more)

### Community 22 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 23 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 24 - "Brand Logo & Favicon"
Cohesion: 0.50
Nodes (4): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish)

### Community 28 - "package.json"
Cohesion: 0.20
Nodes (9): nodemailer@^10.6.7, description, engines, node, name, private, type, version (+1 more)

### Community 32 - "indices/[slug]/page.tsx"
Cohesion: 0.16
Nodes (12): dynamicParams, formatDate(), IndexPage(), Props, revalidate, CopyButton(), ChartGhost(), formatSize() (+4 more)

### Community 33 - "(frontend)/page.tsx"
Cohesion: 0.26
Nodes (12): HomePage(), partnerLogos, revalidate, testimonials, EconomicIntelligencePage(), EconomicIntelligence(), HeroVideo(), HeroVideoToggle() (+4 more)

### Community 34 - "@payloadcms/next"
Cohesion: 0.20
Nodes (7): nextConfig, securityHeaders, @payloadcms/next@^3.96.0, @payloadcms/next, GET, OPTIONS, POST

### Community 35 - "seedIndices.ts"
Cohesion: 0.32
Nodes (4): DOWNLOADS, Options, seedIndices(), uploadSample()

### Community 36 - "Indices.ts"
Cohesion: 0.38
Nodes (4): afterChange(), afterDelete(), Indices, revalidate()

### Community 37 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 39 - "services/[slug]/page.tsx"
Cohesion: 0.22
Nodes (7): H2(), Props, related, sections, ServicePage(), ServiceDetail, serviceDetails

### Community 40 - "indices.ts"
Cohesion: 0.27
Nodes (9): generateMetadata(), ACCENTS, DOWNLOAD_LABELS, getIndex(), payloadClient(), toDownload(), toIndexInfo(), Document (+1 more)

### Community 42 - "(frontend)/layout.tsx"
Cohesion: 0.28
Nodes (7): crimsonPro, lato, metadata, RootLayout(), splineSansMono, Footer(), WhatsAppButton()

### Community 43 - "Header.tsx"
Cohesion: 0.36
Nodes (7): Header(), isActive(), iconFor(), SearchDialog(), go(), onKeyDown(), mainNav

### Community 44 - "economic-intelligence/page.tsx"
Cohesion: 0.29
Nodes (6): indexFamilyHeading(), metadata, NUMBER_WORDS, revalidate, analyticalApproach, releaseCalendar

### Community 45 - "react"
Cohesion: 0.53
Nodes (4): react, metadata, SearchPage(), SearchResults()

### Community 46 - "contact/page.tsx"
Cohesion: 0.40
Nodes (3): details, mapQuery, metadata

## Ambiguous Edges - Review These
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to

## Knowledge Gaps
- **92 isolated node(s):** `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract`, `Citation`, `Keywords` (+87 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 312 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Colloquium & Error Routes` to `Icon`, `Forms.tsx`, `@payloadcms/next`, `(frontend)/page.tsx`, `indices/[slug]/page.tsx`, `(payload)/layout.tsx`, `Indices.ts`, `services/[slug]/page.tsx`, `site.ts`, `searchIndex.ts`, `(frontend)/layout.tsx`, `Header.tsx`, `dependencies`, `economic-intelligence/page.tsx`, `contact/page.tsx`, `react`, `[section]/page.tsx`, `package.json`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **What connects `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract` to the rest of the system?**
  _92 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.06096491228070176 - nodes in this community are weakly interconnected._
- **Why does `SPM Professionals static website (Next.js 16 + Tailwind 4)` connect `Prototype About & Contact` to `searchIndex.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `Forms.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `Prototype About & Contact` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._