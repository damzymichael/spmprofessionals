# Graph Report - spm_professionals  (2026-12-08)

## Corpus Check
- 312 files · ~196,495 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 4, .scss 4, .example 1)

## Summary
- 1371 nodes · 3330 edges · 70 communities (58 shown, 12 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 225 edges (avg confidence: 0.86)
- Token cost: 283,404 input · 0 output

## Community Hubs (Navigation)
- Payload Generated Types
- Form Builder & Charts
- Code Block & UI Primitives
- Payload Plugins & Cloudinary
- Journal & Site Chrome
- Contact & Editorial Pages
- Page Content Map & Prototype Core
- Publish Permission Access
- Core Collections & Access
- Payload Admin Integration
- Lint, Next Config & E2E
- Metadata & Research Routes
- Block & Global Configs
- Runtime Dependencies
- Dev Dependencies
- Block Renderer
- Insights & Research Prototypes
- SPM Custom Collections
- Seed Data Endpoint
- Posts Listing
- TypeScript Config
- Form & Shared Block Fields
- Header Theme Provider
- Docker Compose
- Package Manifest
- Content Block Components
- Related Posts & Cards
- NPM Scripts
- Newsletter Opt-in Routes
- Academy & Colloquium Pages
- Roles & Permissions
- Build Prompt & Plan
- Post Detail Page
- shadcn Components Config
- Content Rules & Placeholders
- Service Lines Prototype
- Leadership & Academy Landing
- Preview & Revalidation
- SPM-JARD Journal Prototype
- Reports & Working Papers
- Redirects
- Infrastructure Assumptions
- Design Brief & Palette
- Operations & Handover
- PRD & Economic Intelligence
- Track Record Prototype
- Insight Pages
- Checklists & Open Content
- Sitemaps
- Vitest Setup
- Seed Posts & Authors
- Brand Assets
- Logo Component
- Prettier Config
- Graphify Config
- Knowledge & Engagement Nav
- Seed Images
- Engines
- Env Types
- Footer Row Label
- Revalidate Options
- Analytics Events
- Tailwind Config
- Geist Font
- Sharp
- Tailwind Merge
- Nodemailer Types
- PostCSS Config

## God Nodes (most connected - your core abstractions)
1. `payload` - 120 edges
2. `next` - 87 edges
3. `cn()` - 58 edges
4. `Breadcrumbs()` - 51 edges
5. `RichText()` - 38 edges
6. `Antigravity Master Build Prompt` - 34 edges
7. `isPublisherOrAdmin()` - 25 edges
8. `lucide-react` - 23 edges
9. `LivePreviewListener()` - 22 edges
10. `@payloadcms/richtext-lexical` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Product principles (evidence before claims, maintainable publishing)` --semantically_similar_to--> `Governing Principle: everything visible is editable in Payload admin`  [INFERRED] [semantically similar]
  docs/SPM_Professionals_Website_Upgrade_PRD.md → README.md
- `Antigravity Master Build Prompt` --references--> `pnpm seed:spm idempotent seed script`  [EXTRACTED]
  docs/ANTIGRAVITY_BUILD_PROMPT.md → README.md
- `Featured Research and Indices cards (EMI/ESI/IAI/FSI)` --implements--> `SPM Economic Intelligence`  [INFERRED]
  prototype/index.html → docs/SPM_Professionals_Page_Content_Map.md
- `Contact Page Prototype` --implements--> `Contact Page Spec (form fields, enquiry types)`  [INFERRED]
  prototype/contact.html → docs/SPM_Professionals_Page_Content_Map.md
- `404 Page Prototype` --implements--> `404 Page Copy`  [INFERRED]
  prototype/404.html → docs/SPM_Professionals_Page_Content_Map.md

## Import Cycles
- 2-file cycle: `src/blocks/Banner/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/Banner/Component.tsx`
- 2-file cycle: `src/blocks/CallToAction/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/CallToAction/Component.tsx`
- 2-file cycle: `src/blocks/MediaBlock/Component.tsx -> src/components/RichText/index.tsx -> src/blocks/MediaBlock/Component.tsx`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Posts/index.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Insights.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Pages/index.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Projects.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Publications.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`
- 4-file cycle: `src/app/(frontend)/next/preview/route.ts -> src/payload.config.ts -> src/collections/Services.ts -> src/utilities/generatePreviewPath.ts -> src/app/(frontend)/next/preview/route.ts`

## Hyperedges (group relationships)
- **Publishing integrity guards (placeholders, consent, verification)** — docs_antigravity_build_prompt_placeholder_guard_hook, docs_spm_website_admin_guide_publish_guard, docs_spm_professionals_full_website_content_bracket_placeholders, docs_antigravity_build_prompt_content_rules, docs_spm_website_admin_guide_content_integrity_rules [INFERRED 0.85]
- **Knowledge & Engagement section** — docs_spm_website_remaining_work_checklist_updated_navigation, docs_spm_professionals_full_website_content_spm_jard, docs_spm_website_remaining_work_checklist_paul_alaje_colloquium, docs_spm_website_remaining_work_checklist_spm_academy, docs_antigravity_build_prompt_knowledge_engagement_nav, docs_antigravity_build_prompt_status_notice [EXTRACTED 1.00]
- **Cloudinary media pipeline** — docs_antigravity_build_prompt_cloudinary_storage, docs_assumptions_cloudinary_local_fallback, docs_assumptions_signed_direct_upload, docs_operations_cloudinary_checklist [INFERRED 0.85]
- **Shared prototype page shell (header nav, search toggle, footer)** — prototype_404_page, prototype_error_page, prototype_about_page, prototype_contact_page, prototype_index_page [INFERRED 0.85]
- **SPM Economic Intelligence index family** — docs_spm_professionals_page_content_map_spm_economic_intelligence, docs_spm_professionals_page_content_map_emi_index, docs_spm_professionals_page_content_map_esi_index, docs_spm_professionals_page_content_map_iai_index, docs_spm_professionals_page_content_map_fsi_index [EXTRACTED 1.00]
- **Research section page flow** — prototype_research_index, prototype_research_research_library, prototype_research_record_detail, prototype_research_spm_economic, prototype_research_single_index_page_template [EXTRACTED 1.00]
- **SPM-JARD manuscript submission flow** — prototype_spm_jard_journal_index_page, prototype_spm_jard_journal_author_guildelines_page, prototype_spm_jard_journal_submit_manuscript_page, prototype_spm_jard_journal_author_guildelines_submission_checklist, prototype_spm_jard_journal_submit_manuscript_submission_steps [INFERRED 0.85]
- **Track record drill-down: overview to listing to case study** — prototype_track_record_index_page, prototype_track_record_project_listing_page, prototype_track_record_case_study_template_page [EXTRACTED 1.00]

## Communities (70 total, 12 thin omitted)

### Community 0 - "Payload Generated Types"
Cohesion: 0.02
Nodes (82): AcademyProgramme, AcademyProgrammesSelect, Announcement, AnnouncementSelect, AuditLog, AuditLogSelect, Auth, CaseStudiesSelect (+74 more)

### Community 1 - "Form Builder & Charts"
Cohesion: 0.09
Nodes (42): @payloadcms/plugin-form-builder, react-hook-form, IndexDetailPage(), KNOWN_ACRONYMS, revalidate, Checkbox(), FormBlockType, Country() (+34 more)

### Community 2 - "Code Block & UI Primitives"
Cohesion: 0.07
Nodes (42): Code(), Props, CodeBlockProps, Props, CopyButton(), ContentBlock(), CMSLink(), CMSLinkType (+34 more)

### Community 3 - "Payload Plugins & Cloudinary"
Cohesion: 0.06
Nodes (41): cloudinary@^2.11.0, @payloadcms/plugin-cloud-storage@^3.94.2, @payloadcms/plugin-nested-docs@3.94.2, @payloadcms/plugin-redirects@3.94.2, @payloadcms/plugin-search@3.94.2, cloudinary, @payloadcms/plugin-cloud-storage, @payloadcms/plugin-nested-docs (+33 more)

### Community 4 - "Journal & Site Chrome"
Cohesion: 0.07
Nodes (33): JOURNAL_LINKS, JournalLandingPage(), metadata, revalidate, crimsonPro, lato, metadata, RootLayout() (+25 more)

### Community 5 - "Contact & Editorial Pages"
Cohesion: 0.06
Nodes (37): lucide-react, ContactPage(), metadata, revalidate, EditorialBoardPage(), metadata, revalidate, EconomicIntelligencePage() (+29 more)

### Community 6 - "Page Content Map & Prototype Core"
Cohesion: 0.06
Nodes (45): Contact Page Spec (form fields, enquiry types), Eight Core Services, EMI Index, ESI Index, Footer Copy, FSI Index, Functional Requirements FR-01..FR-14, Gaps and Mismatches (Part 4) (+37 more)

### Community 7 - "Publish Permission Access"
Cohesion: 0.19
Nodes (28): @payloadcms/plugin-seo, enforcePublishPermission(), isContentCreatorOrAbove(), isPublisherOrAdmin(), publishedOrStaff(), { afterChange: revalidateProg, afterDelete: revalidateProgDelete }, richEditor, { afterChange: revalidateCaseStudy, afterDelete: revalidateCaseStudyDelete } (+20 more)

### Community 8 - "Core Collections & Access"
Cohesion: 0.09
Nodes (23): payload, @payloadcms/richtext-lexical, anyone(), authenticated(), isAuthenticated, authenticatedOrPublished(), Archive, Banner (+15 more)

### Community 9 - "Payload Admin Integration"
Cohesion: 0.07
Nodes (20): @payloadcms/next@3.94.2, @payloadcms/ui@3.94.2, @payloadcms/next, @payloadcms/ui, importMap, Args, Args, GET (+12 more)

### Community 10 - "Lint, Next Config & E2E"
Cohesion: 0.07
Nodes (21): compat, __dirname, eslintConfig, __filename, dirname, __filename, nextConfig, securityHeaders (+13 more)

### Community 11 - "Metadata & Research Routes"
Cohesion: 0.09
Nodes (21): next, generateMetadata(), generateMetadata(), PublicationDetailPage(), queryPubBySlug, revalidate, generateMetadata(), queryServiceBySlug (+13 more)

### Community 12 - "Block & Global Configs"
Cohesion: 0.14
Nodes (18): CallToAction, columnFields, Content, appearanceOptions, link(), LinkAppearances, LinkType, linkGroup() (+10 more)

### Community 13 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, class-variance-authority@^0.7.0, cross-env@^7.0.3, graphql@^16.8.2, lucide-react@0.563.0, next@16.4.6, nodemailer@^10.6.4, payload@3.94.2 (+23 more)

### Community 14 - "Dev Dependencies"
Cohesion: 0.06
Nodes (31): devDependencies, autoprefixer@^10.4.19, eslint@^9.16.0, eslint-config-next@16.4.6, @eslint/eslintrc@^3.2.0, postcss@^8.5.34, prettier@^3.4.2, @tailwindcss/postcss@^4.3.5 (+23 more)

### Community 15 - "Block Renderer"
Cohesion: 0.17
Nodes (26): AnyBlockComponent, blockComponents, CallToActionBandComponent(), CardGridBlockComponent(), DownloadsListComponent(), FaqBlockComponent(), formatFileSize(), HeroBlockComponent() (+18 more)

### Community 16 - "Insights & Research Prototypes"
Cohesion: 0.09
Nodes (30): Insights Article Template, Author byline section, Related content section, Sources & references section, SPM Tailwind Design Tokens (tangerine/navy palette, Crimson Pro + Lato), Insights Index Page, Featured article section, Latest articles section (+22 more)

### Community 17 - "SPM Custom Collections"
Cohesion: 0.08
Nodes (25): AcademyProgrammes, AuditLog, CaseStudies, ColloquiumEditions, EditorialBoard, ImpactIndicators, IndexReleases, Indices (+17 more)

### Community 18 - "Seed Data Endpoint"
Cohesion: 0.11
Nodes (19): maxDuration, POST(), contactForm, contact(), ContactArgs, home(), HomeArgs, image1 (+11 more)

### Community 19 - "Posts Listing"
Cohesion: 0.13
Nodes (15): PageClient(), dynamic, Page(), Args, PageClient(), Page(), revalidate, revalidate (+7 more)

### Community 20 - "TypeScript Config"
Cohesion: 0.08
Nodes (23): compilerOptions, allowJs, baseUrl, esModuleInterop, ignoreDeprecations, incremental, isolatedModules, jsx (+15 more)

### Community 21 - "Form & Shared Block Fields"
Cohesion: 0.09
Nodes (20): FormBlock, blockMetaFields, CallToActionBandBlock, CardGridBlock, CollectionFeedBlock, ContactStripBlock, DownloadsListBlock, FaqBlock (+12 more)

### Community 22 - "Header Theme Provider"
Cohesion: 0.19
Nodes (14): ContextType, HeaderThemeContext, HeaderThemeProvider(), initialContext, Providers(), initialContext, ThemeContext, ThemeProvider() (+6 more)

### Community 23 - "Docker Compose"
Cohesion: 0.10
Nodes (20): driver, command, image, logging, ports, volumes, command, depends_on (+12 more)

### Community 24 - "Package Manifest"
Cohesion: 0.10
Nodes (19): @payloadcms/admin-bar@3.94.2, @payloadcms/db-mongodb@3.94.2, @radix-ui/react-label@^2.0.2, description, jsdom@28.0.0, tailwindcss@^4.3.5, @types/react-dom@19.2.3, license (+11 more)

### Community 25 - "Content Block Components"
Cohesion: 0.18
Nodes (14): BannerBlock(), Props, CallToActionBlock(), CodeBlock(), MediaBlock(), Props, TabItem, internalDocToHref() (+6 more)

### Community 26 - "Related Posts & Cards"
Cohesion: 0.16
Nodes (10): RelatedPosts(), RelatedPostsProps, SeedButton(), SuccessMessage(), Card(), CardPostData, Props, Props (+2 more)

### Community 27 - "NPM Scripts"
Cohesion: 0.11
Nodes (18): scripts, build, dev, dev:prod, generate:importmap, generate:types, ii, import:redirects (+10 more)

### Community 28 - "Newsletter Opt-in Routes"
Cohesion: 0.18
Nodes (7): GET(), GET(), BrevoStubProvider, getNewsletterProvider(), MailchimpStubProvider, NewsletterProvider, StoreOnlyProvider

### Community 29 - "Academy & Colloquium Pages"
Cohesion: 0.16
Nodes (9): AcademyProgrammeDetailPage(), revalidate, ColloquiumEditionPage(), revalidate, CaseStudyDetailPage(), revalidate, ProjectDetailPage(), revalidate (+1 more)

### Community 30 - "Roles & Permissions"
Cohesion: 0.21
Nodes (12): canAccessAdminPanel(), contributorOwnOrEditorAbove(), getUserRoles(), hasRole(), isAdministrator(), isAnalystOrAbove(), isEditorOrAbove(), isJournalEditorOrAbove() (+4 more)

### Community 31 - "Build Prompt & Plan"
Cohesion: 0.18
Nodes (13): Block library (Hero, Collection Feed, Stats Strip, Status Notice, ...), Payload collections (pages, services, insights, people, publications, indices, index-releases, projects, etc.), Definition of done (editor test, media test), Antigravity Master Build Prompt, /api/download/[id] tracked downloads, Editable Status Notice / Forthcoming state, trackEvent() analytics (GA4/Plausible), Build phases 0–12 (+5 more)

### Community 32 - "Post Detail Page"
Cohesion: 0.25
Nodes (9): Args, PageClient(), generateMetadata(), Post(), queryPostBySlug, PostHero(), Post, formatAuthors() (+1 more)

### Community 33 - "shadcn Components Config"
Cohesion: 0.14
Nodes (13): aliases, components, utils, rsc, $schema, style, tailwind, baseColor (+5 more)

### Community 34 - "Content Rules & Placeholders"
Cohesion: 0.15
Nodes (13): Reusable link field, Placeholder guard hook (publish guard), Website Content Master, Editorial and publication rules, Eight service lines, Nine Insight categories, Tagline: Research. Intelligence. Policy. Impact., Values: Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship (+5 more)

### Community 35 - "Service Lines Prototype"
Cohesion: 0.17
Nodes (13): Capacity Building, Data & Statistics, Development Consulting, Economic Research & Analysis, Environment & Climate, Monitoring & Evaluation, Our Services Page, Policy Advisory (+5 more)

### Community 36 - "Leadership & Academy Landing"
Cohesion: 0.19
Nodes (10): LeadershipPage(), metadata, revalidate, AcademyLandingPage(), metadata, revalidate, ColloquiumLandingPage(), metadata (+2 more)

### Community 37 - "Preview & Revalidation"
Cohesion: 0.21
Nodes (8): PreviewSearchParams, spmBlocks, revalidateDelete(), revalidatePage(), Pages, collectionPrefixMap, generatePreviewPath(), Props

### Community 38 - "SPM-JARD Journal Prototype"
Cohesion: 0.24
Nodes (10): Declarations (funding, conflicts, generative tools), SPM-JARD Author Guidelines Page, Research Ethics Requirements, Submission Checklist (10 items), SPM-JARD Aims and Scope, SPM-JARD Journal Home Page, Publication Information, SPM-JARD Submit Manuscript Page (+2 more)

### Community 39 - "Reports & Working Papers"
Cohesion: 0.29
Nodes (8): metadata, ReportsPage(), revalidate, metadata, revalidate, WorkingPapersPage(), LibrarySearchParams, ResearchLibraryView()

### Community 40 - "Redirects"
Cohesion: 0.29
Nodes (8): PayloadRedirects(), Props, Config, Collection, getCachedDocument(), getDocument(), getCachedRedirects(), getRedirects()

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

### Community 46 - "Insight Pages"
Cohesion: 0.29
Nodes (6): InsightsLandingPage(), metadata, revalidate, InsightCategoryOrArticlePage(), revalidate, NewsletterSignupForm()

### Community 47 - "Checklists & Open Content"
Cohesion: 0.28
Nodes (9): Checklist Tracker, Content Needed From SPM, Remaining Work Checklist, Paul Alaje Colloquium, SPM-Academy, Decisions and materials SPM must provide, README, pnpm seed:spm idempotent seed script (+1 more)

### Community 48 - "Sitemaps"
Cohesion: 0.32
Nodes (6): next-sitemap@^4.2.3, next-sitemap, GET(), getPagesSitemap, GET(), getPostsSitemap

### Community 49 - "Vitest Setup"
Cohesion: 0.25
Nodes (6): vite-tsconfig-paths@6.0.5, @vitejs/plugin-react@4.5.2, vitest@4.0.18, vite-tsconfig-paths, @vitejs/plugin-react, vitest

### Community 50 - "Seed Posts & Authors"
Cohesion: 0.38
Nodes (3): populateAuthors(), PostArgs, User

### Community 51 - "Brand Assets"
Cohesion: 0.33
Nodes (6): Hexagonal S-shaped Favicon (white on black, light/dark variants), prefers-color-scheme Light/Dark Icon Switching, SPM Brand Logo (white serif italic SPM on black, orange square and underline), SPM Orange Accent Color (#FF5500-ish), Payload Website Template OG Image, Payload CMS

### Community 52 - "Logo Component"
Cohesion: 0.40
Nodes (3): clsx@^2.1.1, clsx, Props

### Community 53 - "Prettier Config"
Cohesion: 0.40
Nodes (4): printWidth, semi, singleQuote, trailingComma

### Community 54 - "Graphify Config"
Cohesion: 0.50
Nodes (4): Claude graphify skill config, graphify skill, CLAUDE.md graphify rules, graphify knowledge graph (graphify-out)

### Community 55 - "Knowledge & Engagement Nav"
Cohesion: 0.50
Nodes (3): Payload globals (site-settings, header, footer, homepage, enquiry-routing, announcement, journal-settings), Knowledge & Engagement navigation dropdown (Journal, Colloquium, Academy), SPM Journal of Applied Research and Development (SPM-JARD)

### Community 56 - "Seed Images"
Cohesion: 0.50
Nodes (4): Hero Seed Image (abstract dark blue diagonal light streaks with amber glow), Post 1 Seed Image (abstract dark peaked ribbon shapes, blue with amber rim light), Post 2 Seed Image (abstract sweeping curved blue/gold arcs on black), Post 3 Seed Image (dim abstract curved gold-blue ribbons on black)

### Community 57 - "Engines"
Cohesion: 0.67
Nodes (3): engines, node, pnpm

## Ambiguous Edges - Review These
- `Unverified Claims Rule (1,262 projects, 15+ years)` → `Stats band (1200+ clients, 1262 projects, 15+ years)`  [AMBIGUOUS]
  prototype/index.html · relation: conceptually_related_to
- `Hexagonal S-shaped Favicon (white on black, light/dark variants)` → `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`  [AMBIGUOUS]
  public/favicon.svg · relation: conceptually_related_to

## Knowledge Gaps
- **88 isolated node(s):** `Claude graphify skill config`, `CLAUDE.md graphify rules`, `Next.js 16 + Payload CMS 3 + MongoDB + Tailwind + Cloudinary`, `Payload collections (pages, services, insights, people, publications, indices, index-releases, projects, etc.)`, `Definition of done (editor test, media test)` (+83 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 514 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `payload` connect `Core Collections & Access` to `Form Builder & Charts`, `Payload Plugins & Cloudinary`, `Journal & Site Chrome`, `Contact & Editorial Pages`, `Publish Permission Access`, `Payload Admin Integration`, `Lint, Next Config & E2E`, `Metadata & Research Routes`, `Block & Global Configs`, `Runtime Dependencies`, `Block Renderer`, `SPM Custom Collections`, `Seed Data Endpoint`, `Posts Listing`, `Form & Shared Block Fields`, `Package Manifest`, `Newsletter Opt-in Routes`, `Academy & Colloquium Pages`, `Roles & Permissions`, `Post Detail Page`, `Leadership & Academy Landing`, `Preview & Revalidation`, `Reports & Working Papers`, `Redirects`, `Insight Pages`, `Sitemaps`, `Vitest Setup`, `Seed Posts & Authors`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **What connects `Claude graphify skill config`, `CLAUDE.md graphify rules`, `Next.js 16 + Payload CMS 3 + MongoDB + Tailwind + Cloudinary` to the rest of the system?**
  _88 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Payload Generated Types` be split into smaller, more focused modules?**
  _Cohesion score 0.024096385542168676 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Metadata & Research Routes` to `Form Builder & Charts`, `Code Block & UI Primitives`, `Payload Plugins & Cloudinary`, `Journal & Site Chrome`, `Contact & Editorial Pages`, `Core Collections & Access`, `Payload Admin Integration`, `Lint, Next Config & E2E`, `Block & Global Configs`, `Runtime Dependencies`, `Block Renderer`, `Seed Data Endpoint`, `Posts Listing`, `Package Manifest`, `Content Block Components`, `Related Posts & Cards`, `Newsletter Opt-in Routes`, `Academy & Colloquium Pages`, `Post Detail Page`, `Leadership & Academy Landing`, `Preview & Revalidation`, `Reports & Working Papers`, `Redirects`, `Insight Pages`, `Sitemaps`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Form Builder & Charts` be split into smaller, more focused modules?**
  _Cohesion score 0.08954203691045796 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Unverified Claims Rule (1,262 projects, 15+ years)` and `Stats band (1200+ clients, 1262 projects, 15+ years)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Hexagonal S-shaped Favicon (white on black, light/dark variants)` and `SPM Brand Logo (white serif italic SPM on black, orange square and underline)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._