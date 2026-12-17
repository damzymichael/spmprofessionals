# Graph Report - spm_professionals  (2026-12-17)

## Corpus Check
- 90 files · ~123,035 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 1, .csv 1)

## Summary
- 618 nodes · 1266 edges · 31 communities (24 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 44 edges (avg confidence: 0.86)
- Token cost: 433,794 input · 0 output

## Graph Freshness
- Built from commit: `37fa4d00`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CollectionPage.tsx
- careers/page.tsx
- Icon
- [section]/page.tsx
- [category]/[slug]/page.tsx
- site.ts
- Page Content Map & Prototype Core
- payload.config.ts
- payload-types.ts
- dependencies
- Forms.tsx
- package.json
- scripts
- eslint-config-next
- devDependencies
- next-sitemap@^4.2.3
- Insights & Research Prototypes
- nodemailer@^10.6.7
- react-hook-form@^7.93.0
- postcss@^8.5.34
- TypeScript Config
- Service Lines Prototype
- SPM-JARD Journal Prototype
- Website Content Master
- Track Record Prototype
- Brand Assets
- Prettier Config
- Graphify Config
- PostCSS Config

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 59 edges
2. `PageHero()` - 49 edges
3. `Section()` - 45 edges
4. `next` - 45 edges
5. `cn()` - 33 edges
6. `CtaBand()` - 23 edges
7. `compilerOptions` - 17 edges
8. `ArrowLink()` - 15 edges
9. `Placeholder()` - 15 edges
10. `InsightCard()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Product principles (evidence before claims, maintainable publishing)` --semantically_similar_to--> `Governing Principle: everything visible is editable in Payload admin`  [INFERRED] [semantically similar]
  docs/SPM_Professionals_Website_Upgrade_PRD.md → README.md
- `404 Page Prototype` --implements--> `404 Page Copy`  [INFERRED]
  prototype/404.html → docs/SPM_Professionals_Page_Content_Map.md
- `Contact Page Prototype` --implements--> `Contact Page Spec (form fields, enquiry types)`  [INFERRED]
  prototype/contact.html → docs/SPM_Professionals_Page_Content_Map.md
- `Featured Research and Indices cards (EMI/ESI/IAI/FSI)` --implements--> `SPM Economic Intelligence`  [INFERRED]
  prototype/index.html → docs/SPM_Professionals_Page_Content_Map.md
- `Stats band (1200+ clients, 1262 projects, 15+ years)` --conceptually_related_to--> `Unverified Claims Rule (1,262 projects, 15+ years)`  [AMBIGUOUS]
  prototype/index.html → docs/SPM_Professionals_Page_Content_Map.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Research section page flow** — prototype_research_index, prototype_research_research_library, prototype_research_record_detail, prototype_research_spm_economic, prototype_research_single_index_page_template [EXTRACTED 1.00]
- **SPM Economic Intelligence index family** — docs_spm_professionals_page_content_map_spm_economic_intelligence, docs_spm_professionals_page_content_map_emi_index, docs_spm_professionals_page_content_map_esi_index, docs_spm_professionals_page_content_map_iai_index, docs_spm_professionals_page_content_map_fsi_index [EXTRACTED 1.00]
- **Track record drill-down: overview to listing to case study** — prototype_track_record_index_page, prototype_track_record_project_listing_page, prototype_track_record_case_study_template_page [EXTRACTED 1.00]
- **Shared prototype page shell (header nav, search toggle, footer)** — prototype_404_page, prototype_error_page, prototype_about_page, prototype_contact_page, prototype_index_page [INFERRED 0.85]
- **SPM-JARD manuscript submission flow** — prototype_spm_jard_journal_index_page, prototype_spm_jard_journal_author_guildelines_page, prototype_spm_jard_journal_submit_manuscript_page, prototype_spm_jard_journal_author_guildelines_submission_checklist, prototype_spm_jard_journal_submit_manuscript_submission_steps [INFERRED 0.85]

## Communities (31 total, 7 thin omitted)

### Community 0 - "CollectionPage.tsx"
Cohesion: 0.13
Nodes (20): FundedProjectsPage(), metadata, metadata, ReportsPage(), all, Page(), metadata, WorkingPapersPage() (+12 more)

### Community 1 - "careers/page.tsx"
Cohesion: 0.18
Nodes (16): metadata, BulletList(), dynamicParams, generateMetadata(), Props, VacancyPage(), Chip(), applicationSteps (+8 more)

### Community 2 - "Icon"
Cohesion: 0.07
Nodes (59): lucide-react, next, CareersPage(), AboutPage(), leadership, metadata, valueIcons, values (+51 more)

### Community 3 - "[section]/page.tsx"
Cohesion: 0.08
Nodes (28): anchor(), Block(), JournalSubPage(), Props, bodies, caseStudySections, EconomicIntelligence(), impactIndicators (+20 more)

### Community 4 - "[category]/[slug]/page.tsx"
Cohesion: 0.15
Nodes (20): InsightCategoryPage(), Props, findArticle(), generateMetadata(), InsightArticlePage(), Props, InsightPage(), metadata (+12 more)

### Community 5 - "site.ts"
Cohesion: 0.07
Nodes (39): react-icons@^5.7.0, react, react-icons, crimsonPro, lato, metadata, RootLayout(), splineSansMono (+31 more)

### Community 6 - "Page Content Map & Prototype Core"
Cohesion: 0.06
Nodes (45): Contact Page Spec (form fields, enquiry types), Eight Core Services, EMI Index, ESI Index, Footer Copy, FSI Index, Functional Requirements FR-01..FR-14, Gaps and Mismatches (Part 4) (+37 more)

### Community 7 - "payload.config.ts"
Cohesion: 0.06
Nodes (23): nextConfig, securityHeaders, payload@^3.96.0, @payloadcms/next@^3.96.0, payload, @payloadcms/next, importMap, Args (+15 more)

### Community 8 - "payload-types.ts"
Cohesion: 0.10
Nodes (19): Auth, CollectionsWidget, Config, Media, MediaSelect, payload, GeneratedTypes, PayloadKv (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, graphql@^16.15.0, @hookform/resolvers@^7.0.21, lucide-react@^1.90.0, next@16.4.6, @payloadcms/db-mongodb@^3.96.0, @payloadcms/ui@^3.96.0, react@19.2.9 (+10 more)

### Community 10 - "Forms.tsx"
Cohesion: 0.09
Nodes (22): ContactPage(), details, mapQuery, metadata, H2(), Props, related, sections (+14 more)

### Community 11 - "package.json"
Cohesion: 0.17
Nodes (11): cross-env@^10.1.0, @payloadcms/richtext-lexical@^3.96.0, description, engines, node, name, private, type (+3 more)

### Community 12 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, generate:importmap, generate:types, lint, lint:fix, payload (+2 more)

### Community 13 - "eslint-config-next"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint-config-next@16.4.6, eslint-config-next

### Community 14 - "devDependencies"
Cohesion: 0.11
Nodes (19): devDependencies, eslint@^9.16.0, prettier@^3.4.2, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/node@22.19.9, @types/nodemailer@^8.0.2, @types/react@19.2.14 (+11 more)

### Community 16 - "Insights & Research Prototypes"
Cohesion: 0.09
Nodes (30): Insights Article Template, Author byline section, Related content section, Sources & references section, SPM Tailwind Design Tokens (tangerine/navy palette, Crimson Pro + Lato), Insights Index Page, Featured article section, Latest articles section (+22 more)

### Community 20 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+12 more)

### Community 35 - "Service Lines Prototype"
Cohesion: 0.17
Nodes (13): Capacity Building, Data & Statistics, Development Consulting, Economic Research & Analysis, Environment & Climate, Monitoring & Evaluation, Our Services Page, Policy Advisory (+5 more)

### Community 38 - "SPM-JARD Journal Prototype"
Cohesion: 0.24
Nodes (10): Declarations (funding, conflicts, generative tools), SPM-JARD Author Guidelines Page, Research Ethics Requirements, Submission Checklist (10 items), SPM-JARD Aims and Scope, SPM-JARD Journal Home Page, Publication Information, SPM-JARD Submit Manuscript Page (+2 more)

### Community 44 - "Website Content Master"
Cohesion: 0.05
Nodes (37): Color Palette, Deep Institutional Navy #0F2036, SPM Tangerine #FF5500 (primary), Cloudinary checklist (PDF delivery, size limits, backups), Operations & Handover Guide, MongoDB backup & restore procedure, Ownership & handover checklist, Scheduled publishing cron runner (/api/payload-jobs/run) (+29 more)

### Community 45 - "Track Record Prototype"
Cohesion: 0.24
Nodes (10): Case Study 10-Section Structure, Case Study Template Page, Identifying Details Withheld Toggle, Impact Snapshot, Our Impact, Track Record Page, Partnerships & Client Engagements, Testimonials (+2 more)

### Community 51 - "Brand Assets"
Cohesion: 0.50
Nodes (4): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish)

### Community 53 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 54 - "Graphify Config"
Cohesion: 0.50
Nodes (4): Claude graphify skill config, graphify skill, CLAUDE.md graphify rules, graphify knowledge graph (graphify-out)

## Ambiguous Edges - Review These
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to
- `Stats band (1200+ clients, 1262 projects, 15+ years)` → `Unverified Claims Rule (1,262 projects, 15+ years)`  [AMBIGUOUS]
  prototype/index.html · relation: conceptually_related_to

## Knowledge Gaps
- **86 isolated node(s):** `Author byline section`, `Related content section`, `Sources & references section`, `Featured article section`, `Latest articles section` (+81 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 280 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Icon` to `CollectionPage.tsx`, `careers/page.tsx`, `[section]/page.tsx`, `[category]/[slug]/page.tsx`, `site.ts`, `payload.config.ts`, `dependencies`, `Forms.tsx`, `package.json`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **What connects `Author byline section`, `Related content section`, `Sources & references section` to the rest of the system?**
  _86 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CollectionPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13257575757575757 - nodes in this community are weakly interconnected._
- **Why does `react` connect `site.ts` to `CollectionPage.tsx`, `Icon`, `[section]/page.tsx`, `payload.config.ts`, `dependencies`, `Forms.tsx`, `package.json`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.0700280112044818 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Stats band (1200+ clients, 1262 projects, 15+ years)` and `Unverified Claims Rule (1,262 projects, 15+ years)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._