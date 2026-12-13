# Graph Report - spm_professionals  (2026-12-13)

## Corpus Check
- 78 files · ~131,774 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .example 1, .csv 1)

## Summary
- 549 nodes · 1121 edges · 33 communities (31 shown, 2 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.88)
- Token cost: 433,794 input · 0 output

## Graph Freshness
- Built from commit: `9b7c35b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Icon
- Forms.tsx
- Priority 3 — Research, journal and programmes
- [section]/page.tsx
- [category]/[slug]/page.tsx
- site.ts
- Page Content Map & Prototype Core
- react
- layout.tsx
- CollectionPage
- EngagementPage.tsx
- indices/[slug]/page.tsx
- contact/page.tsx
- services/[slug]/page.tsx
- package.json
- Insights & Research Prototypes
- TypeScript Config
- Build Prompt & Plan
- Content Rules & Placeholders
- Service Lines Prototype
- SPM-JARD Journal Prototype
- Infrastructure Assumptions
- Design Brief & Palette
- Operations & Handover
- PRD & Economic Intelligence
- Track Record Prototype
- Checklists & Open Content
- Brand Assets
- Prettier Config
- Graphify Config
- Knowledge & Engagement Nav
- PostCSS Config

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 45 edges
2. `PageHero()` - 43 edges
3. `Section()` - 39 edges
4. `next` - 39 edges
5. `Antigravity Master Build Prompt` - 34 edges
6. `cn()` - 27 edges
7. `CtaBand()` - 23 edges
8. `Placeholder()` - 19 edges
9. `compilerOptions` - 17 edges
10. `ArrowLink()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Product principles (evidence before claims, maintainable publishing)` --semantically_similar_to--> `Governing Principle: everything visible is editable in Payload admin`  [INFERRED] [semantically similar]
  docs/SPM_Professionals_Website_Upgrade_PRD.md → README.md
- `Antigravity Master Build Prompt` --references--> `pnpm seed:spm idempotent seed script`  [EXTRACTED]
  docs/ANTIGRAVITY_BUILD_PROMPT.md → README.md
- `404 Page Prototype` --implements--> `404 Page Copy`  [INFERRED]
  prototype/404.html → docs/SPM_Professionals_Page_Content_Map.md
- `Contact Page Prototype` --implements--> `Contact Page Spec (form fields, enquiry types)`  [INFERRED]
  prototype/contact.html → docs/SPM_Professionals_Page_Content_Map.md
- `Featured Research and Indices cards (EMI/ESI/IAI/FSI)` --implements--> `SPM Economic Intelligence`  [INFERRED]
  prototype/index.html → docs/SPM_Professionals_Page_Content_Map.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Knowledge & Engagement section** — docs_spm_website_remaining_work_checklist_updated_navigation, docs_spm_professionals_full_website_content_spm_jard, docs_spm_website_remaining_work_checklist_paul_alaje_colloquium, docs_spm_website_remaining_work_checklist_spm_academy, docs_antigravity_build_prompt_knowledge_engagement_nav, docs_antigravity_build_prompt_status_notice [EXTRACTED 1.00]
- **Research section page flow** — prototype_research_index, prototype_research_research_library, prototype_research_record_detail, prototype_research_spm_economic, prototype_research_single_index_page_template [EXTRACTED 1.00]
- **SPM Economic Intelligence index family** — docs_spm_professionals_page_content_map_spm_economic_intelligence, docs_spm_professionals_page_content_map_emi_index, docs_spm_professionals_page_content_map_esi_index, docs_spm_professionals_page_content_map_iai_index, docs_spm_professionals_page_content_map_fsi_index [EXTRACTED 1.00]
- **Track record drill-down: overview to listing to case study** — prototype_track_record_index_page, prototype_track_record_project_listing_page, prototype_track_record_case_study_template_page [EXTRACTED 1.00]
- **Cloudinary media pipeline** — docs_antigravity_build_prompt_cloudinary_storage, docs_assumptions_cloudinary_local_fallback, docs_assumptions_signed_direct_upload, docs_operations_cloudinary_checklist [INFERRED 0.85]
- **Shared prototype page shell (header nav, search toggle, footer)** — prototype_404_page, prototype_error_page, prototype_about_page, prototype_contact_page, prototype_index_page [INFERRED 0.85]
- **Publishing integrity guards (placeholders, consent, verification)** — docs_antigravity_build_prompt_placeholder_guard_hook, docs_spm_website_admin_guide_publish_guard, docs_spm_professionals_full_website_content_bracket_placeholders, docs_antigravity_build_prompt_content_rules, docs_spm_website_admin_guide_content_integrity_rules [INFERRED 0.85]
- **SPM-JARD manuscript submission flow** — prototype_spm_jard_journal_index_page, prototype_spm_jard_journal_author_guildelines_page, prototype_spm_jard_journal_submit_manuscript_page, prototype_spm_jard_journal_author_guildelines_submission_checklist, prototype_spm_jard_journal_submit_manuscript_submission_steps [INFERRED 0.85]

## Communities (33 total, 2 thin omitted)

### Community 0 - "Icon"
Cohesion: 0.09
Nodes (54): AboutPage(), leadership, metadata, valueIcons, values, ContactPage(), JournalPage(), metadata (+46 more)

### Community 1 - "Forms.tsx"
Cohesion: 0.28
Nodes (9): ContactForm(), ENDPOINTS, Field(), Honeypot(), NewsletterForm(), required(), Status, StatusMessage() (+1 more)

### Community 2 - "Priority 3 — Research, journal and programmes"
Cohesion: 0.10
Nodes (20): 10. SPM Economic Intelligence: EMI, ESI, IAI and FSI, 11. Research publications, 12. SPM Journal (SPM-JARD), 13. Paul Alaje Colloquium, 14. SPM-Academy, 15. Insights (articles), 16. Track record, 1. Contact details (+12 more)

### Community 3 - "[section]/page.tsx"
Cohesion: 0.10
Nodes (21): bodies, CaseStudies(), caseStudySections, EconomicIntelligence(), impactIndicators, outcomeAreas, Partnerships(), Projects() (+13 more)

### Community 4 - "[category]/[slug]/page.tsx"
Cohesion: 0.17
Nodes (17): InsightCategoryPage(), Props, findArticle(), generateMetadata(), InsightArticlePage(), Props, InsightPage(), metadata (+9 more)

### Community 5 - "site.ts"
Cohesion: 0.13
Nodes (12): analyticalApproach, enquiryTypes, footerLinks, IndexInfo, IndexPoint, InsightCategory, NavItem, NavLink (+4 more)

### Community 6 - "Page Content Map & Prototype Core"
Cohesion: 0.06
Nodes (45): Contact Page Spec (form fields, enquiry types), Eight Core Services, EMI Index, ESI Index, Footer Copy, FSI Index, Functional Requirements FR-01..FR-14, Gaps and Mismatches (Part 4) (+37 more)

### Community 7 - "react"
Cohesion: 0.25
Nodes (8): react, metadata, SearchPage(), SearchResults(), SearchEntry, searchIndex, indices, trackRecordSections

### Community 8 - "layout.tsx"
Cohesion: 0.23
Nodes (9): crimsonPro, lato, metadata, RootLayout(), splineSansMono, Footer(), Header(), isActive() (+1 more)

### Community 9 - "CollectionPage"
Cohesion: 0.10
Nodes (24): nextConfig, securityHeaders, next, collections, metadata, FundedProjectsPage(), metadata, metadata (+16 more)

### Community 10 - "EngagementPage.tsx"
Cohesion: 0.33
Nodes (6): AcademyPage(), metadata, ColloquiumPage(), metadata, EngagementPage(), Module

### Community 11 - "indices/[slug]/page.tsx"
Cohesion: 0.22
Nodes (4): Props, IndexChart(), indexLimitations, indexMethod

### Community 12 - "contact/page.tsx"
Cohesion: 0.25
Nodes (6): details, metadata, socials, usefulLinks, services, site

### Community 13 - "services/[slug]/page.tsx"
Cohesion: 0.33
Nodes (4): H2(), Props, sections, ServicePage()

### Community 14 - "package.json"
Cohesion: 0.05
Nodes (47): eslintConfig, dependencies, lucide-react@^1.90.0, next@16.4.6, next-sitemap@^4.2.3, react@19.2.9, react-dom@19.2.9, react-icons@^5.7.0 (+39 more)

### Community 16 - "Insights & Research Prototypes"
Cohesion: 0.09
Nodes (30): Insights Article Template, Author byline section, Related content section, Sources & references section, SPM Tailwind Design Tokens (tangerine/navy palette, Crimson Pro + Lato), Insights Index Page, Featured article section, Latest articles section (+22 more)

### Community 20 - "TypeScript Config"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 31 - "Build Prompt & Plan"
Cohesion: 0.18
Nodes (13): Block library (Hero, Collection Feed, Stats Strip, Status Notice, ...), Payload collections (pages, services, insights, people, publications, indices, index-releases, projects, etc.), Definition of done (editor test, media test), Antigravity Master Build Prompt, /api/download/[id] tracked downloads, Editable Status Notice / Forthcoming state, trackEvent() analytics (GA4/Plausible), Build phases 0–12 (+5 more)

### Community 34 - "Content Rules & Placeholders"
Cohesion: 0.15
Nodes (13): Reusable link field, Placeholder guard hook (publish guard), Website Content Master, Editorial and publication rules, Eight service lines, Nine Insight categories, Tagline: Research. Intelligence. Policy. Impact., Values: Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship (+5 more)

### Community 35 - "Service Lines Prototype"
Cohesion: 0.17
Nodes (13): Capacity Building, Data & Statistics, Development Consulting, Economic Research & Analysis, Environment & Climate, Monitoring & Evaluation, Our Services Page, Policy Advisory (+5 more)

### Community 38 - "SPM-JARD Journal Prototype"
Cohesion: 0.24
Nodes (10): Declarations (funding, conflicts, generative tools), SPM-JARD Author Guidelines Page, Research Ethics Requirements, Submission Checklist (10 items), SPM-JARD Aims and Scope, SPM-JARD Journal Home Page, Publication Information, SPM-JARD Submit Manuscript Page (+2 more)

### Community 41 - "Infrastructure Assumptions"
Cohesion: 0.22
Nodes (6): Cloudinary media storage, Newsletter double opt-in with provider adapter, Assumptions Log, MONGODB_URI || DATABASE_URL fallback, Newsletter provider adapter (store-only default, mailchimp/brevo stubs), Cloudinary checklist (PDF delivery, size limits, backups)

### Community 42 - "Design Brief & Palette"
Cohesion: 0.20
Nodes (9): Homepage hero background video with poster fallback, Color Palette, Deep Institutional Navy #0F2036, SPM Tangerine #FF5500 (primary), Data visualisation standards (observed vs estimate vs projection, table view), Website Design Brief, Hero video direction (layering, fallbacks, accessible pause), Information architecture (seven nav items) (+1 more)

### Community 43 - "Operations & Handover"
Cohesion: 0.20
Nodes (9): MongoDB database (no SQL migrations), Roles & access control (administrator, publisher, editor, contributor, journal-editor, analyst), Operations & Handover Guide, MongoDB backup & restore procedure, Ownership & handover checklist, Scheduled publishing cron runner (/api/payload-jobs/run), Security: MFA mitigation, least privilege, headers, Minimum CMS roles (+1 more)

### Community 44 - "PRD & Economic Intelligence"
Cohesion: 0.20
Nodes (8): SPM Economic Intelligence (EMI, ESI, IAI, FSI), Appendix B content template fields, Website Upgrade PRD, Functional requirements FR-01..FR-14, Index page template, Launch priorities P0/P1/P2, Risks, dependencies and decisions required, Recommended delivery order P0/P1/P2

### Community 45 - "Track Record Prototype"
Cohesion: 0.24
Nodes (10): Case Study 10-Section Structure, Case Study Template Page, Identifying Details Withheld Toggle, Impact Snapshot, Our Impact, Track Record Page, Partnerships & Client Engagements, Testimonials (+2 more)

### Community 47 - "Checklists & Open Content"
Cohesion: 0.28
Nodes (9): Checklist Tracker, Content Needed From SPM, Remaining Work Checklist, Paul Alaje Colloquium, SPM-Academy, Decisions and materials SPM must provide, README, pnpm seed:spm idempotent seed script (+1 more)

### Community 51 - "Brand Assets"
Cohesion: 0.50
Nodes (4): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish)

### Community 53 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 54 - "Graphify Config"
Cohesion: 0.50
Nodes (4): Claude graphify skill config, graphify skill, CLAUDE.md graphify rules, graphify knowledge graph (graphify-out)

### Community 55 - "Knowledge & Engagement Nav"
Cohesion: 0.50
Nodes (3): Payload globals (site-settings, header, footer, homepage, enquiry-routing, announcement, journal-settings), Knowledge & Engagement navigation dropdown (Journal, Colloquium, Academy), SPM Journal of Applied Research and Development (SPM-JARD)

## Ambiguous Edges - Review These
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to
- `Stats band (1200+ clients, 1262 projects, 15+ years)` → `Unverified Claims Rule (1,262 projects, 15+ years)`  [AMBIGUOUS]
  prototype/index.html · relation: conceptually_related_to

## Knowledge Gaps
- **85 isolated node(s):** `Author byline section`, `Related content section`, `Sources & references section`, `Featured article section`, `Latest articles section` (+80 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 234 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `CollectionPage` to `Icon`, `[section]/page.tsx`, `[category]/[slug]/page.tsx`, `react`, `layout.tsx`, `EngagementPage.tsx`, `indices/[slug]/page.tsx`, `contact/page.tsx`, `services/[slug]/page.tsx`, `package.json`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `Author byline section`, `Related content section`, `Sources & references section` to the rest of the system?**
  _85 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.08778467908902692 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Icon` to `Forms.tsx`, `[section]/page.tsx`, `[category]/[slug]/page.tsx`, `react`, `layout.tsx`, `CollectionPage`, `indices/[slug]/page.tsx`, `contact/page.tsx`, `services/[slug]/page.tsx`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Priority 3 — Research, journal and programmes` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Stats band (1200+ clients, 1262 projects, 15+ years)` and `Unverified Claims Rule (1,262 projects, 15+ years)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._