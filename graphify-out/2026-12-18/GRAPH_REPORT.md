# Graph Report - spm_professionals  (2026-12-18)

## Corpus Check
- 117 files · ~134,908 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 1, .csv 1)

## Summary
- 790 nodes · 1738 edges · 51 communities (42 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.85)
- Token cost: 601,546 input · 0 output

## Graph Freshness
- Built from commit: `7d4a1738`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PageHero
- seedTestimonials.ts
- Icon
- CollectionPage.tsx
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
- journal/[slug]/page.tsx
- nodemailer@^10.6.7
- PostCSS Config
- Contact Page Spec
- Vision, Mission & Values
- about/page.tsx
- Projects.ts
- track-record/page.tsx
- seedIndices.ts
- Indices.ts
- react
- @hookform/resolvers@^7.0.21
- insight/page.tsx
- [...slug]/route.ts
- research/page.tsx
- cn
- CollectionPage.tsx
- Testimonials.ts
- site.ts
- graphql/route.ts
- Forms.tsx
- seedInsights.ts
- cross-env@^10.1.0
- @payloadcms/ui@^3.96.0

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 67 edges
2. `next` - 52 edges
3. `PageHero()` - 49 edges
4. `Section()` - 45 edges
5. `cn()` - 45 edges
6. `CtaBand()` - 23 edges
7. `payload` - 23 edges
8. `HomePage()` - 21 edges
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

## Communities (51 total, 9 thin omitted)

### Community 0 - "PageHero"
Cohesion: 0.17
Nodes (22): AboutPage(), ContactPage(), items, KnowledgeEngagementPage(), metadata, metadata, PrivacyPage(), topics (+14 more)

### Community 1 - "seedTestimonials.ts"
Cohesion: 0.28
Nodes (5): PHOTO_DIR, photoId(), seedTestimonials(), TestimonialSeed, testimonialSeedData

### Community 2 - "Icon"
Cohesion: 0.27
Nodes (7): AcademyPage(), metadata, NotFound(), IndexPage(), CopyButton(), ButtonLink(), Icon()

### Community 3 - "CollectionPage.tsx"
Cohesion: 0.15
Nodes (16): metadata, ReportsPage(), all, Page(), metadata, WorkingPapersPage(), all, Page() (+8 more)

### Community 4 - "(payload)/layout.tsx"
Cohesion: 0.12
Nodes (8): nextConfig, securityHeaders, @payloadcms/next, importMap, Args, Args, GET, Args

### Community 5 - "Prototype About & Contact"
Cohesion: 0.07
Nodes (36): 404 Page Not Found prototype, Institutional partnerships, Leadership team placeholders, About page prototype, SPM values (Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship), SPM vision & mission, Contact form client-side validation (setFieldError), Enquiry types (consulting, research, journal, media...) (+28 more)

### Community 6 - "Design Brief & Palette"
Cohesion: 0.07
Nodes (28): Color Palette, Deep Institutional Navy #0F2036, SPM Tangerine #FF5500 (primary), Data visualisation standards (observed vs estimate vs projection, table view), Website Design Brief, Hero video direction (layering, fallbacks, accessible pause), Information architecture (seven nav items), Open questions for SPM (+20 more)

### Community 7 - "Journal Author Guidelines"
Cohesion: 0.09
Nodes (28): Checklist progress counter script, Declarations (funding, conflicts, generative tools), Author Guidelines Page, Research Ethics, Submission Checklist (10 items), Current Issue & Archives, Editorial Board, SPM-JARD Journal Home Page (+20 more)

### Community 8 - "[category]/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): InsightCategoryPage(), Props, revalidate, dynamicParams, generateMetadata(), InsightArticlePage(), Props, revalidate (+21 more)

### Community 9 - "Dev Tooling Dependencies"
Cohesion: 0.10
Nodes (26): description, devDependencies, eslint@^9.16.0, postcss@^8.5.34, prettier@^3.4.2, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@22.19.9 (+18 more)

### Community 10 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 11 - "payload-types.ts"
Cohesion: 0.06
Nodes (42): generateMetadata(), Projects(), ACCENTS, DOWNLOAD_LABELS, getIndex(), toDownload(), toIndexInfo(), getFeaturedProjects() (+34 more)

### Community 12 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, graphql@^16.15.0, @jhb.software/payload-cloudinary-plugin@^0.2.1, lucide-react@^1.90.0, next@16.4.6, next-sitemap@^4.2.3, payload@^3.96.0, @payloadcms/db-mongodb@^3.96.0 (+16 more)

### Community 13 - "Payload & Cloudinary Stack"
Cohesion: 0.19
Nodes (8): Documents, Media, Users, env, envSchema, payloadClient(), dirname, filename

### Community 14 - "[section]/page.tsx"
Cohesion: 0.13
Nodes (16): bodies, CaseStudies(), caseStudySections, impactIndicators, outcomeAreas, Partnerships(), Props, Publications() (+8 more)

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
Cohesion: 0.15
Nodes (17): Doc, draw(), enc(), GREY, methodology(), NAVY, OUT, releaseBriefing() (+9 more)

### Community 22 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 23 - "ESLint Config"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 24 - "Brand Logo & Favicon"
Cohesion: 0.50
Nodes (4): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish)

### Community 27 - "journal/[slug]/page.tsx"
Cohesion: 0.32
Nodes (5): anchor(), Block(), JournalSubPage(), Props, journalPages

### Community 28 - "nodemailer@^10.6.7"
Cohesion: 0.33
Nodes (4): nodemailer@^10.6.7, engines, node, nodemailer

### Community 32 - "about/page.tsx"
Cohesion: 0.15
Nodes (7): lucide-react, next, leadership, metadata, valueIcons, values, partnerLabels

### Community 33 - "Projects.ts"
Cohesion: 0.47
Nodes (4): afterChange(), afterDelete(), Projects, revalidate()

### Community 34 - "track-record/page.tsx"
Cohesion: 0.36
Nodes (7): JournalPage(), metadata, metadata, revalidate, TrackRecordPage(), ArrowLink(), CardLink()

### Community 35 - "seedIndices.ts"
Cohesion: 0.24
Nodes (8): payload, Options, seedAll(), DOWNLOADS, Options, seedIndices(), uploadSample(), seedProjects()

### Community 36 - "Indices.ts"
Cohesion: 0.47
Nodes (4): afterChange(), afterDelete(), Indices, revalidate()

### Community 37 - "react"
Cohesion: 0.09
Nodes (27): react-icons@^5.7.0, react, react-icons, crimsonPro, lato, metadata, RootLayout(), splineSansMono (+19 more)

### Community 39 - "insight/page.tsx"
Cohesion: 0.47
Nodes (5): afterChange(), afterDelete(), Insights, revalidate(), insightCategories

### Community 40 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 41 - "research/page.tsx"
Cohesion: 0.22
Nodes (16): HomePage(), partnerLogos, revalidate, EconomicIntelligencePage(), collections, metadata, ResearchPage(), revalidate (+8 more)

### Community 42 - "cn"
Cohesion: 0.32
Nodes (9): ProjectCard(), StatusChip(), ProjectList(), ProjectsEmptyState(), cn(), Project, ProjectStatus, ProjectSeed (+1 more)

### Community 43 - "CollectionPage.tsx"
Cohesion: 0.47
Nodes (4): FundedProjectsPage(), metadata, CollectionPage(), Crumb

### Community 44 - "Testimonials.ts"
Cohesion: 0.60
Nodes (4): afterChange(), afterDelete(), revalidate(), Testimonials

### Community 45 - "site.ts"
Cohesion: 0.08
Nodes (26): indexFamilyHeading(), metadata, NUMBER_WORDS, revalidate, dynamicParams, formatDate(), Props, revalidate (+18 more)

### Community 47 - "Forms.tsx"
Cohesion: 0.06
Nodes (39): CareersPage(), metadata, BulletList(), dynamicParams, generateMetadata(), Props, VacancyPage(), details (+31 more)

### Community 48 - "seedInsights.ts"
Cohesion: 0.20
Nodes (14): articleToRichText(), block(), bodyNodes(), editorState(), Node, paragraphs(), plainTextToRichText(), textNode() (+6 more)

## Ambiguous Edges - Review These
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to

## Knowledge Gaps
- **92 isolated node(s):** `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract`, `Citation`, `Keywords` (+87 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 329 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `about/page.tsx` to `PageHero`, `Icon`, `CollectionPage.tsx`, `(payload)/layout.tsx`, `[category]/[slug]/page.tsx`, `Dev Tooling Dependencies`, `dependencies`, `[section]/page.tsx`, `journal/[slug]/page.tsx`, `Projects.ts`, `track-record/page.tsx`, `Indices.ts`, `react`, `insight/page.tsx`, `research/page.tsx`, `cn`, `CollectionPage.tsx`, `Testimonials.ts`, `site.ts`, `Forms.tsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **What connects `Funded Projects`, `Working Papers and Policy Briefs`, `Abstract` to the rest of the system?**
  _92 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CollectionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._
- **Why does `SPM Professionals static website (Next.js 16 + Tailwind 4)` connect `Prototype About & Contact` to `react`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `(payload)/layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12380952380952381 - nodes in this community are weakly interconnected._
- **Why does `payload` connect `seedIndices.ts` to `Projects.ts`, `seedTestimonials.ts`, `(payload)/layout.tsx`, `Indices.ts`, `insight/page.tsx`, `[category]/[slug]/page.tsx`, `Dev Tooling Dependencies`, `payload-types.ts`, `dependencies`, `Payload & Cloudinary Stack`, `Testimonials.ts`, `seedInsights.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._