# SPM Professionals Website — Build Plan

> Generated in Phase 0 after reading all specification documents in `/docs`, auditing `/prototype`, and inspecting the existing Next.js 16 + Payload CMS 3.94.2 (`@payloadcms/db-mongodb`) application.

---

## 1. Summary of Requirements & Precedence

- **Governing principle:** Everything a visitor can see must be editable by SPM staff from the Payload admin panel (text, buttons, destinations, menus, images, video, new pages, new sections, new listing items). Only non-content UI chrome is hard-coded.
- **Precedence:**
  1. `SPM_Website_Remaining_Work_Checklist.md` and the **Knowledge & Engagement** navigation change override the PRD and Content Master.
  2. `SPM_Professionals_Website_Upgrade_PRD.md` overrides `/prototype` on structure and functionality.
  3. `/prototype` overrides everything on visual styling, except where `SPM Professionals – Website Design Brief.md` and `color-palette.md` are explicit (Light theme throughout; only Hero and Footer are dark `#0B1524`/`#0F2036`).
- **Non-negotiable content rules:**
  - Use `SPM_Professionals_Full_Website_Content.md` verbatim.
  - Never render `[square bracket]` placeholders publicly; model as optional empty fields and hide empty modules or show an editable `Status Notice`.
  - Never display unverified claims ("1,262 projects", "15+ years") unless entered as `verified` Impact Indicators with evidence.
  - Never expand EMI, ESI, IAI, FSI acronyms; `fullName` is required before an index can be published.
  - Journal ISSN/eISSN, DOI, indexing, impact factor, acceptance rate, and review timelines only render when entered and flagged confirmed. SPM-JARD runs on an external OJS system; Payload holds informational pages and links out.
  - Testimonials and Partner logos only render when `consentConfirmed` / `permissionConfirmed` is true (and not past `reviewBy`).
  - Colloquium and Academy have no supplied copy yet: build full collections (`colloquium-editions`, `academy-programmes`) with `additionalDetails` and `body`, and seed `/colloquium` and `/academy` with only the title and an editable `Status Notice`.

---

## 2. Prototype Inventory & Route Mapping

| Prototype File | Target Route(s) | Notes / Shared Components |
|---|---|---|
| `prototype/index.html` | `/` | Tailwind design tokens (`#FF5500`, `#0F2036`, `#0B1524`, `#F0F4F9`, Crimson Pro + Lato + Spline Sans Mono), fixed header, video hero + pause/play, 12-module homepage sequence, dark footer |
| `prototype/about.html` | `/about`, `/about/vision-mission-values`, `/about/leadership`, `/about/partners` | Editorial single-column, pull statement, 7 values card grid, leadership profile grid, partner directory |
| `prototype/contact.html` | `/contact` | 2-column form + verified contact details (hide empty fields) + routing cards |
| `prototype/service/index.html` | `/services` | Intro + 8-card 4×2 grid |
| `prototype/service/single-service-template.html` | `/services/[slug]` (8 service lines) | Hero band, 2-col capabilities & deliverables, sectors, FAQs accordion, related items, CTA |
| `prototype/research/index.html` | `/research` | Intro, featured EI panel, latest reports, working papers/briefs, funded projects |
| `prototype/research/spm-economic.html` | `/research/economic-intelligence` | Flagship EI overview + 4 index cards (EMI, ESI, IAI, FSI) |
| `prototype/research/single-index-page-template.html` | `/research/indices/[slug]` | Index profile, latest release, accessible chart + table toggle, methodology, downloads, citation |
| `prototype/research/research-library.html` | `/research/reports`, `/research/working-papers` | URL-param filterable & sortable publication library |
| `prototype/research/record-detail.html` | `/research/[slug]` | Publication detail, metadata, citation, tracked `/api/download/[id]` |
| `prototype/insights/index.html` | `/insight`, `/insight/[category]` | Featured insight, 9 category chips, filtered list, newsletter signup |
| `prototype/insights/article-template.html` | `/insight/[slug]` | Article header, opinion badge if `isOpinion`, hero image + credit, body, sources, related |
| `prototype/spm-jard_journal/index.html` | `/journal`, `/journal/*` | Quiet scholarly variant; OJS links or Forthcoming notice per `journal-settings` |
| `prototype/spm-jard_journal/author_guildelines.html` | `/journal/author-guidelines` | Long-form with sticky in-page TOC |
| `prototype/spm-jard_journal/submit_manuscript.html` | `/journal/submit` | Informational submission steps + OJS link or Forthcoming notice |
| `prototype/track-record/index.html` | `/track-record`, `/track-record/*` | Impact snapshot (verified only), featured projects & case studies, 9 subpages |
| `prototype/track-record/project-listing.html` | `/track-record/projects`, `/research/projects` | Filterable project cards with confidentiality controls |
| `prototype/track-record/case-study-template.html` | `/track-record/case-studies/[slug]` | Structured 10-part case study |
| `prototype/404.html` | `/404` (`not-found.tsx`) | Friendly 404 with nav & search |
| `prototype/error.html` | `error.tsx` | Error boundary |

---

## 3. Existing App Audit & Adaptation Plan

- **Stack:** Next.js `16.4.6`, Payload CMS `3.94.2`, `@payloadcms/db-mongodb`, Tailwind CSS v4 (`@tailwindcss/postcss`), React `19.2.9`.
- **Database:** `mongooseAdapter` using `process.env.DATABASE_URL` (supporting `MONGODB_URI` fallback). No SQL migrations; schema changes via Payload config + idempotent `seed:spm` script.
- **Template reuse:**
  - Extend `Users` with multi-select `roles` (`administrator`, `publisher`, `editor`, `contributor`, `journal-editor`, `analyst`).
  - Extend `Media` with required `alt` (or explicit `isDecorative` checkbox), `credit`, `caption`, PDF/video mimeTypes, and Cloudinary storage adapter via `@payloadcms/plugin-cloud-storage` + `cloudinary` SDK (with local fallback when Cloudinary env vars are absent in dev).
  - Rename/extend `Posts` → `Insights` (`slug: 'insights'`) and `Categories` → `InsightCategories` (`slug: 'insight-categories'`).
  - Extend `Pages` with `nestedDocsPlugin` (`parent`, `breadcrumbs`) and full SPM block library.
  - Extend `Header` and `Footer` globals for 2-level navigation (with Knowledge & Engagement dropdown), Contact CTA, search toggle, legal links, newsletter blurb, and dynamic copyright year.
  - Keep and configure `seoPlugin`, `redirectsPlugin`, `searchPlugin`, `formBuilderPlugin`, `nestedDocsPlugin`.

---

## 4. Phased Execution Plan

- **Phase 0:** Recon, `BUILD_PLAN.md`, `ASSUMPTIONS.md`, `CHECKLIST_TRACKER.md`, `BUILD_PROGRESS.md`.
- **Phase 1:** Design tokens (`globals.css`, `tailwind.config.mjs`, Google Fonts `Crimson Pro`, `Lato`, `Spline Sans Mono`), reusable `link` field, `Media` + Cloudinary adapter, `Users` roles & RBAC, shared hooks (placeholder guard, `lastEditedBy`, `audit-log`, revalidation, `approvalStatus`, `trash`).
- **Phase 2:** All 7 globals (`site-settings`, `header`, `footer`, `homepage`, `enquiry-routing`, `announcement`, `journal-settings`), accessible Header with Knowledge & Engagement dropdown, Footer, Announcement Bar, Breadcrumbs, Skip Link.
- **Phase 3:** Full 18-block library (admin + frontend), `Pages` with nested docs, `Homepage` renderer with hero video + reduced-motion + pause/play.
- **Phase 4:** `Services` collection (8 service lines + `/services` + `/services/[slug]`), `People` collection, About pages (`/about`, `/about/vision-mission-values`, `/about/leadership`, `/about/partners`).
- **Phase 5:** `Publications`, `Indices`, `IndexReleases`, Research landing, Economic Intelligence, Index pages with accessible chart + table toggle, filterable Research Library, `/api/download/[id]`.
- **Phase 6:** `Insights` & `InsightCategories`, `/insight` + category + article templates, `NewsletterSubscribers` with double opt-in & unsubscribe + provider adapter.
- **Phase 7:** `Projects`, `CaseStudies`, `Testimonials`, `Partners`, `ImpactIndicators`, and all 9 Track Record routes + detail pages.
- **Phase 8:** Knowledge & Engagement landing (`/knowledge-engagement`), `EditorialBoard`, Journal pages (`/journal/*`), `ColloquiumEditions` (`/colloquium/*`), `AcademyProgrammes` (`/academy/*`) with Forthcoming states and `additionalDetails`.
- **Phase 9:** Contact form + enquiry routing + spam protection, Global `/search`, SEO + JSON-LD + sitemap + robots, Analytics (`trackEvent`), Redirects CSV + import, Privacy/Cookies/Terms, Security headers + CSP, Content Readiness admin widget.
- **Phase 10:** Idempotent `pnpm seed:spm` (`npm run seed:spm`) seeding all verbatim content, menus, pages, services, categories, indices, forms, and initial admin user.
- **Phase 11:** Playwright E2E + axe-core accessibility + responsive checks + Editor handover test + `TEST_EVIDENCE.md`.
- **Phase 12:** Finalize `SPM_Website_Admin_Guide.md`, `README.md`, `OPERATIONS.md`, `CONTENT_NEEDED_FROM_SPM.md`.
