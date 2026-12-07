# MASTER BUILD PROMPT — SPM Professionals Website (Next.js + Payload)

> Paste everything below the line into Antigravity. If the agent stops or runs out of context, paste the **Resume prompt** at the bottom of this file.

---

## 0. Your role and mission

You are a senior full-stack engineer. Build the complete SPM Professionals institutional website in this repository, using the **Next.js + Payload CMS application that already exists in the repo root** (created from the Payload *website* template), and turn the static HTML design in `/prototype` into the real, CMS-driven site.

The client has **no developer** after handover. Therefore the governing principle is:

> **Everything a visitor can see must be editable by SPM staff from the Payload admin panel: text, buttons, button destinations, menus, images, video, new pages, new sections, new items in every listing. Nothing visible may be hard-coded in a component except UI chrome that is not content (e.g. "Skip to content", "Previous/Next", form validation messages).**

You are not finished until the site can be fully operated, demonstrated, and handed over without touching code.

## 1. Step 0 — Read before you write (mandatory)

Before writing any code, read these in full and summarise what you learned in `docs/BUILD_PLAN.md`:

1. `docs/SPM_Professionals_Website_Upgrade_PRD.md` — requirements, personas, functional requirements FR-01…FR-14, content templates (Appendix B), priorities P0/P1/P2.
2. `docs/SPM_Professionals_Full_Website_Content.md` — the **approved draft copy**. Use it verbatim.
3. `docs/SPM_Professionals_Page_Content_Map.md` — the page-by-page map (~60 pages). This is your master list of routes.
4. `docs/SPM Professionals – Website Design Brief.md` — visual direction.
5. `docs/color-palette.md` — colour tokens.
6. `docs/SPM_Website_Remaining_Work_Checklist.md` — the outstanding-work register. This is your **definition of done**.
7. `docs/SPM_Website_Admin_Guide.md` — the intended editor experience. Treat it as the spec for admin labels, grouping and workflows. If you must deviate, update the guide to match what you actually build.
8. The `/prototype` folder — every HTML page, shared CSS, scripts, assets. Inventory it in `docs/BUILD_PLAN.md` (page → route mapping, shared components, interactions).
9. The existing app: `package.json`, `payload.config.ts`, `src/collections`, `src/globals`, `src/blocks`, `src/Header`, `src/Footer`, plugins in use, the **MongoDB** adapter configuration (`MONGODB_URI`), and how `Pages`/`Posts` currently render. **Reuse and adapt the template instead of duplicating it** (e.g. rename/extend `Posts` into `Insights`; extend the existing `Header`/`Footer` globals; keep the template's drafts, live preview, SEO, redirects, search, form-builder and nested-docs plugins and verify each is correctly configured).

### Precedence rules when documents conflict
1. The **Checklist** and the **Knowledge & Engagement navigation change** override the PRD and Content Master.
2. The PRD overrides the prototype where they differ on structure or functionality.
3. The prototype overrides everything on *visual styling*, except where the Design Brief/colour palette are explicit.
4. When truly ambiguous, choose the simplest option, record it in `docs/ASSUMPTIONS.md`, and continue. **Do not stop to ask questions unless you are genuinely blocked.**

## 2. Non-negotiable content rules

These come straight from the PRD and Checklist. Violating them is a defect.

- **Use supplied copy verbatim.** Do not invent, rewrite, embellish or "improve" copy, statistics, client names, partners, testimonials, team members, titles, biographies, project records, journal details, index definitions, event details, fees, dates or contact details.
- **Text in `[square brackets]` in the Content Master is a field SPM must fill. Never render it publicly.** Model it as an empty optional field. When a field or module is empty, **hide the module** (or show an explicit, editable "Forthcoming" notice where the checklist allows it). No lorem ipsum, no "TBD", no "[Year]", no placeholder emails/phones/addresses.
- **Image placeholders are allowed** (neutral, clearly decorative, with empty alt) because assets are not supplied yet. Every image slot must be replaceable from the admin.
- **No unverified claims.** The old site's figures ("1,262 projects", "15+ years", client counts) must **not** appear anywhere unless entered through a Stats item that has the `verified` box ticked and its evidence fields filled.
- **Index names (EMI, ESI, IAI, FSI):** do not expand or invent acronyms. The `fullName` field is required before an index page can be published.
- **Journal:** never show ISSN/eISSN, DOI, indexing, impact factor, acceptance rate or review timelines unless entered and flagged confirmed. Never present a non-functional portal as live.
- **Testimonials and partner logos:** only render when `consentConfirmed` is ticked (and not past `reviewBy` date).
- **Colloquium and Academy** were added after the PRD and SPM has **not yet supplied any details** (purpose, editions, dates, programmes, speakers, fees, registration, certificates). Build the full structure, collections and landing pages so that `/colloquium` and `/academy` resolve and look finished, using only an editable `Status Notice` with neutral wording (e.g. "Information for this section will be published soon.") and the destination page title. Do **not** write introductions, objectives, themes, audiences, programme lists or any other substantive copy for them; record the notice wording as an assumption. Empty collection lists must hide themselves.

## 3. Design and front-end requirements

- **Palette:** Navy `#0F2036` and Tangerine `#FF5500`, otherwise per `docs/color-palette.md`. **Light theme throughout. Only the hero and the footer may be dark.** No dark-mode toggle, no dark sections elsewhere.
- Port the prototype's look faithfully into React components with Tailwind (the template already includes Tailwind/shadcn). Put colours, fonts and spacing in design tokens (CSS variables / Tailwind config), not scattered literals.
- **Homepage hero:** looping, muted, `playsInline`, `autoplay` background video, **uploaded via the admin**, with an editable poster image fallback. Footage is not ready, so the hero must look correct with no video (poster or brand gradient). Pause/hide the video for `prefers-reduced-motion` and provide an accessible pause control.
- **Header/navigation:**
  - Primary items in this order: **HOME, ABOUT, SERVICES, RESEARCH, KNOWLEDGE & ENGAGEMENT, INSIGHT, TRACK RECORD** + persistent **Contact** button + search.
  - **KNOWLEDGE & ENGAGEMENT** dropdown contains exactly: **SPM Journal, Paul Alaje Colloquium, SPM-Academy**, each with its own landing page. There is **no** separate top-level JOURNAL item.
  - Max two navigation levels. Desktop dropdowns must work by mouse, keyboard (disclosure pattern, Esc to close, arrow/Tab order sensible) and touch; mobile uses an accessible expandable menu. Active/current page state, breadcrumbs, skip-link, visible focus.
  - Menu structure is **fully driven by the `header` global** (labels, order, children, destinations, show/hide). Footer likewise.
- Responsive mobile-first, no horizontal page scroll; wide tables/charts scroll inside their own container.
- **WCAG 2.2 AA**: semantic headings (one H1 per page), labelled forms, contrast, focus states, alt text enforced for informative images, captions/transcript fields for media, reduced motion respected, charts have text/table alternatives and never rely on colour alone.
- Performance: `next/image`, lazy loading, font optimisation, minimal client JS, static/ISR rendering with on-demand revalidation.

## 4. CMS architecture to implement

Group the admin sidebar exactly as below (use `admin.group`). Use plain-English labels and field descriptions (`admin.description`) written for non-technical staff.

### 4.1 Shared building blocks
- **`link` field (reusable):** type = *Internal page* (relationship to pages/services/insights/publications/indices/projects/case-studies/colloquium-editions/academy-programmes) or *Custom URL*; `label`, `newTab`, `style` (primary/secondary/text). **Every button/link in the site uses this field** so destinations can be changed without code. Internal links must survive slug changes.
- **`media` collection:** `alt` required (with an explicit "decorative" checkbox as the only way to leave it empty), `credit`, `caption`; image sizes; PDF and video allowed; file-size guidance in the description. **Files are stored on Cloudinary — see §4.6.**
- **Placeholder guard hook** (`beforeChange` on all public text fields of publishable docs): block **publishing** (not drafting) if text contains `[` + `]` bracket placeholders, "lorem ipsum", "TBD", "TBC", "XXX", or the literal `[Year]`; return a clear editor-friendly error naming the field.
- **Revalidation hooks:** `afterChange`/`afterDelete` on every collection and global call `revalidatePath`/`revalidateTag` so published edits appear immediately. Header/footer/site-settings changes must revalidate the whole layout.
- **Audit:** every collection gets `lastEditedBy` (auto-set). Create a read-only, admin-only `audit-log` collection recording create/update/delete/publish/unpublish and login events for content collections.
- **Approval fields:** `approvalStatus` (Draft / In review / Approved) on content collections, plus Payload drafts, versions (with sensible `maxPerDoc`), **autosave** and **scheduled publishing** (document in `docs/OPERATIONS.md` how the jobs/cron runner is configured for the chosen host).
- **Soft delete:** if the installed Payload version supports the `trash` option, enable it on content collections; otherwise document clearly that deletion is permanent and recommend *unpublish*.

### 4.2 Roles and access control
Roles (field on `users`, multi-select): `administrator`, `publisher`, `editor`, `contributor`, `journal-editor`, `analyst`.
- Administrator: everything incl. users, globals, plugins config, audit log.
- Publisher: publish/unpublish/delete content, manage redirects, view submissions.
- Editor: create/edit/review/schedule; **cannot publish** unless also publisher.
- Contributor: create drafts and edit only own drafts.
- Journal editor: Journal settings, editorial board, journal pages.
- Analyst/data manager: Indices, Index releases, Publications' data fields, Impact indicators.
- **Enforce "only Publisher/Administrator can set `_status: published`"** server-side (access control + `beforeChange`), not just by hiding buttons.
- Reviewers are handled inside the journal's OJS system, not in Payload — do not build a reviewer role beyond what is needed.
- Form submissions and newsletter subscribers: restricted to administrator/publisher.
- Do **not** claim MFA exists unless you actually implement it; if Payload cannot provide it, document the recommended mitigation (host-level SSO/IP allow-list/strong password policy, 2FA via chosen auth solution) in `docs/OPERATIONS.md`.

### 4.3 Globals
| Slug | Admin label | Contents |
|---|---|---|
| `site-settings` | Site Settings | org name, logo (light/dark variants), official email, phone, address, business hours (all optional; hidden when empty), map embed URL (optional), social links, footer text, copyright text with auto-current-year token, default SEO image, privacy-notice link |
| `header` | Header & Menu | nested menu items (label, link, children[], hidden), Contact button, search toggle |
| `footer` | Footer | columns of links, legal links, newsletter blurb, copyright |
| `homepage` | Homepage | hero group (headline, supporting copy, primary & secondary `link` CTAs, video, poster) + ordered `modules` blocks array reorderable/hideable, seeded in the PRD homepage sequence |
| `enquiry-routing` | Enquiry Routing | per enquiry type → recipient email(s) |
| `announcement` | Announcement Bar | optional text + link + start/end dates |
| `journal-settings` | Journal Settings | status (**Forthcoming / Live**), official title, publisher, ISSN, eISSN, frequency, language, access model, contact, OJS URL, submission URL, reviewer-registration URL, `issnConfirmed` flag. Each optional value renders only if filled (ISSN only if `issnConfirmed`). |

### 4.4 Collections
| Slug | Admin label | Group | Notes |
|---|---|---|---|
| `pages` | Pages | Pages | block builder; nested docs / breadcrumbs for hierarchical URLs (`/about/leadership`, `/journal/ethics`…); SEO tab; draft/live preview |
| `services` | Services | Services | the 8 service lines; fields: overview, client challenges, approach, capabilities[], typical deliverables[], sectors, FAQs[], related projects/publications (relationships), CTA link, SEO |
| `insights` | Insights | Insights | extend the template `Posts`: category (rel), author(s) (rel `people`), standfirst, body, sources[], tags, featured, hero image + alt + credit, related, publish/updated date, reading time (auto), "is opinion" flag (renders an "Opinion — not an official SPM position" label), social/SEO meta |
| `insight-categories` | Insight Categories | Insights | seed the 9 approved categories |
| `people` | People | People | name, title, bio, expertise, credentials, photo, links, `categories` (Leadership / Author / Colloquium speaker / Academy trainer), `consentToPublish` (**required true to render**) |
| `publications` | Publications | Research | `type`: Report / Working paper / Policy brief / Other; **all Appendix B "Research report" fields** (abstract, authors, series, date, topic, geography, period, methodology, keywords, funder, citation, file, version, licence, DOI if assigned, related); file metadata (type/size/date/version) auto-shown; `peerReviewed` flag with label rules |
| `indices` | Indices | Research | EMI, ESI, IAI, FSI profile: `acronym`, **`fullName` required before publish**, purpose, what it measures, coverage, frequency, framework, indicator definitions, sources, normalisation/weighting/aggregation, missing-data, revision policy, limitations, citation, contact, methodology file |
| `index-releases` | Index Releases | Research | relationship to index, period, publication date, headline value/unit, interpretation, methodology version, data points[] (period, value, `kind`: observed/estimate/projection), chart title/units/source/notes, technical report, dataset file, revision note. Latest approved release feeds homepage/Research. |
| `projects` | Projects | Track Record | title, sector, country/location, period, status, SPM role, summary, objectives, methods, outputs, outcomes, client/funder disclosure, **confidentiality** (Public / Anonymised / Hidden), evidence reference, related publications |
| `case-studies` | Case Studies | Track Record | challenge, context, objectives, scope, methods, SPM role, activities, deliverables, outcomes, evidence, lessons, limitations, client approval flag |
| `testimonials` | Testimonials | Track Record | exact quote, name, role, organisation, photo (optional), `consentConfirmed`, `consentDate`, `reviewBy` |
| `partners` | Partners | Track Record | name, logo, link, **relationship type** dropdown (Institutional partner / Research collaborator / Consortium member / Technical partner / Client / Funder / Event partner), scope, period, `permissionConfirmed` |
| `impact-indicators` | Impact Indicators | Track Record | label, value, definition, period, source, method, limitations, type (Input/Activity/Output/Outcome/Estimated impact), **`verified`** — only verified rows render |
| `editorial-board` | Editorial Board | Knowledge & Engagement | name, role, affiliation, country, expertise, photo, `consentConfirmed`, order |
| `colloquium-editions` | Colloquium Editions | Knowledge & Engagement | title/edition, status (Upcoming/Past), date(s), venue, theme, programme/agenda (rich text or array), speakers (rel `people`), keynote/papers/proceedings files, gallery/video, registration link or form, contact, publish permission flags, **`additionalDetails`** (see note below) |
| `academy-programmes` | Academy Programmes | Knowledge & Engagement | title, category, description, learning objectives[], audience, entry requirements, delivery mode, duration, dates, fees (optional), trainers (rel `people`), registration/application link or form, certificate arrangement text, status (Upcoming/Ongoing/Completed/Archived), **`additionalDetails`** (see note below) |
| `media` | Media | — | see 4.1 |
| `forms` / `form-submissions` | Forms / Submissions | Forms | form-builder plugin |
| `newsletter-subscribers` | Newsletter Subscribers | Forms | email, consent text + timestamp, status (Pending/Confirmed/Unsubscribed), tokens |
| `redirects` | Redirects | Settings | redirects plugin |
| `search` | Search Index | Settings | search plugin (read-only) |
| `audit-log` | Audit Log | Settings | read-only |
| `users` | Users | Settings | roles per 4.2 |

**Colloquium and Academy field models are provisional.** SPM has not supplied any details for either section yet, so the fields above are best guesses from the checklist. To let staff adapt them without a developer, give both collections an **`additionalDetails`** field: an array of `{ label, value (rich text) }` rows rendered on the public page as a titled details list, plus a free `body` rich-text field. Every field on both collections must be optional except `title` and `slug`, and every public field must hide itself when empty.

### 4.5 Block library (used by `pages` and the `homepage` global)
Every block has `hidden` (checkbox), optional `anchorId`, and `spacing` variant. Build, with admin-friendly names and descriptions:
`Hero`, `Rich Text`, `Image + Text`, `Card Grid` (manual cards: image, title, text, link), **`Collection Feed`** (choose collection: services / insights / publications / projects / case studies / people / partners / testimonials / colloquium editions / academy programmes; filters; sort; limit; layout; "view all" link — **auto-hides when it returns nothing**), `Call To Action Band`, `Stats Strip` (pulls only `verified` impact indicators), `Logo Strip` (only consented partners), `Testimonials`, `FAQ` (accessible accordion), `Downloads List`, `Timeline`, `Video Embed` (with caption/transcript field), `Tabs`, `Contact Strip` (pulls site settings; hides empty fields), `Index Spotlight` (latest release of a chosen index), `Status Notice` ("Forthcoming" / "Applications open soon" — editable text, used where content is pending), `Form Block`.

Keep the set small, consistent and well-styled; do not offer free-form styling (no colour pickers, no arbitrary CSS).

### 4.6 Media storage (Cloudinary) and database (MongoDB)

**Media storage — Cloudinary.** All uploads (images, hero video, PDFs, other documents) must be stored on Cloudinary, not on the server disk.
- Payload has no first-party Cloudinary adapter. **Research and verify** a maintained, Payload 3–compatible Cloudinary storage plugin/adapter; if none is reliable, implement a small custom adapter on `@payloadcms/plugin-cloud-storage`'s adapter interface using the official `cloudinary` SDK. Record the choice and reasons in `docs/ASSUMPTIONS.md`.
- Env vars (add to `.env.example`, never commit values): `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER` (e.g. `spm-professionals`).
- Map file types to the right Cloudinary resource type (images → image, video → video, PDFs/documents → raw or image as appropriate) and make sure **delete and replace in the admin also work correctly against Cloudinary** (no orphaned or broken URLs).
- Configure `next.config` image `remotePatterns` for `res.cloudinary.com`. Serve images through `next/image`, and serve the hero video from Cloudinary with delivery optimisation (e.g. `f_auto,q_auto`) while keeping the poster image as a fast fallback.
- **Large uploads must work in production.** Serverless hosts limit request body size, so verify that an editor can upload a hero video of 20–50 MB and PDFs of several MB from the admin. If the adapter cannot do this through the Payload server, implement signed/direct client-side upload to Cloudinary, or clearly document the limit in the Admin Guide and in the field description. Do not leave this as an untested assumption.
- Cloudinary account settings can silently break delivery (for example, PDF/ZIP delivery may be disabled by default on some accounts, and plans have per-file size limits). Add a **Cloudinary checklist** to `docs/OPERATIONS.md` and test a real PDF download via `/api/download/[id]`.
- Local development may use a separate Cloudinary folder or local disk behind an env flag, but production must use Cloudinary.
- **Hero video guidance** (put in the field description and the Admin Guide): silent, looping, about 10–15 seconds, 1080p or lower, MP4 (H.264) or WebM, ideally a few MB; always add a poster image.

**Database — MongoDB** (`@payloadcms/db-mongodb`, `MONGODB_URI`).
- MongoDB does not use SQL migrations; do not generate them. Handle structural changes through the Payload config plus the idempotent seed script, and document the procedure in `docs/OPERATIONS.md`.
- Add sensible indexes for slugs and common filters (publications by type/date, insights by category/date, projects by status/sector). Use unique slugs.
- Backups: document MongoDB backup and restore (Atlas snapshots if hosted on Atlas, otherwise `mongodump`/`mongorestore`), plus a Cloudinary asset export/backup approach, and a restore test.
- Make sure the search plugin, versions/drafts, scheduled publishing and the audit-log work correctly on MongoDB, and note any limitation.

## 5. Routes to implement

Implement every route in `docs/SPM_Professionals_Page_Content_Map.md` and reconcile with this structure (use nested docs/breadcrumbs for pages; dedicated templates for collections):

- `/` · `/about` · `/about/vision-mission-values` · `/about/leadership` · `/about/partners` · `/contact`
- `/services` · `/services/{economic-research | policy-advisory | development-consulting | public-health | environment-climate | data-statistics | capacity-building | monitoring-evaluation}`
- `/research` · `/research/economic-intelligence` · `/research/indices/{emi|esi|iai|fsi}` (+ releases) · `/research/reports` · `/research/working-papers` (incl. policy briefs) · `/research/projects` · `/research/{publication-slug}`
- **`/knowledge-engagement`** (parent landing linking to the three) · `/journal` + `/journal/{about | editorial-board | aims-and-scope | author-guidelines | submit | peer-review | ethics | issues | special-issues | reviewers}` · `/colloquium` (+ `/colloquium/{edition-slug}`) · `/academy` (+ `/academy/{programme-slug}`)
- `/insight` · `/insight/{economic-insights | policy-perspectives | expert-opinions | industry-insights | data-stories | special-commentary | news | media-interviews | newsletter}` · `/insight/{article-slug}`
- `/track-record` · `/track-record/{experience | projects | research-publications | economic-intelligence | client-engagements | partnerships | case-studies | testimonials | impact}` · project and case-study detail pages
- `/search` · `/privacy` · `/terms` (if in the content map) · `/404` custom · `/sitemap.xml` · `/robots.txt`
- **Journal behaviour:** SPM-JARD itself runs on a separate OJS system. The Next.js `/journal/*` pages hold the informational content (managed in Payload) and link out to OJS for submission, current issue/archive and reviewer registration using `journal-settings` URLs. If `status = Forthcoming`, replace submit/reviewer/archive actions with the editable Status Notice. **Do not build a native manuscript submission/peer-review workflow in Payload.**

## 6. Functional requirements

1. **Forms (contact + enquiry):** use the form-builder plugin. Fields per Content Master (name, email, organisation, phone optional, enquiry type, subject, message, consent). Server-side validation (zod), honeypot + rate limiting, optional Cloudflare Turnstile/hCaptcha via env, **success message only after the submission is stored and the email is sent**, recipients chosen by `enquiry-routing`, privacy notice link, submissions viewable in admin. Provide a dev-safe email adapter (SMTP/Resend via env; console/log transport locally).
2. **Newsletter:** signup form (reusable block + footer), explicit consent text, double opt-in (confirmation email with token), working unsubscribe route, subscribers stored in `newsletter-subscribers`. Put the email-platform integration behind a small adapter interface (`lib/newsletter/provider.ts`) with a default "store only" provider and a documented Mailchimp/Brevo stub — SPM has **not** chosen a provider yet.
3. **Global search:** search plugin indexing pages, services, insights, publications, indices, projects, case studies, colloquium editions, academy programmes. `/search` shows type badge, title, date, excerpt, pagination, empty/no-results states. Header search opens it.
4. **Listings with filters/sort (URL query params, server-rendered, pagination):** Publications (type, topic, year, author, sector, geography, keyword; sort newest/oldest/title), Insights (category, tag, year), Projects (sector, status, country, year), Academy programmes (category, status), Colloquium editions (status, year).
5. **Downloads:** show file type, size, date, version. Route downloads through `/api/download/[id]` which records an analytics event then serves/redirects. Only files in public documents are exposed.
6. **Index pages:** accessible chart component from `index-releases.dataPoints` (title, units, period, source, notes, observed vs estimate vs projection visibly distinct by pattern/label not colour alone) with a "view as table" toggle, plus technical-notes, limitations, citation and downloads. No claims of causation.
7. **Analytics:** provider-agnostic `trackEvent()` utility; implement GA4 (via env) **or** Plausible (via env), consent-aware. Events: `enquiry_submit`, `download`, `newsletter_subscribe`, `outbound_click`, `journal_submit_click`, `colloquium_register_click`, `academy_apply_click`, `search`. Document the event taxonomy.
8. **SEO:** SEO plugin on all public content; unique title/description, canonical, OpenGraph/Twitter; sitemap + robots; JSON-LD (`Organization`, `Article`/`NewsArticle` for insights, `Person` only with consent, `Event` for Colloquium editions with real dates) **only where data is accurate**; breadcrumbs.
9. **Redirects:** redirects plugin configured; ship `docs/REDIRECT_MAP_TEMPLATE.csv` (old URL → new URL) and an import script; document the process.
10. **Draft preview + live preview** working for pages, services, insights, publications, projects.
11. **Privacy & cookies:** privacy notice page (editable), cookie/analytics consent banner if analytics requires it.
12. **Security:** env-based secrets (`.env.example` complete), secure headers/CSP baseline, server-side validation everywhere, least-privilege access, no secrets in the repo, rate limiting on public POST routes.

## 7. Seeding (critical for demo and handover)

Create `pnpm seed:spm` (idempotent — safe to run repeatedly; match on slug) that:
- Creates **every page, service, category, index profile, journal page, Colloquium/Academy landing page** from `docs/SPM_Professionals_Full_Website_Content.md` and the Page Content Map, **verbatim**, mapped into the correct fields/blocks.
- Seeds the **homepage** modules in the PRD sequence (Hero → Who we are → Core services → Featured research & indices → Journal highlights → Projects → Latest insights → Partners → Impact → Testimonials → Contact strip → closing CTA). Modules with no real data auto-hide; do not fabricate records to fill them.
- Seeds the header/footer menus including the **Knowledge & Engagement** dropdown.
- Seeds `/knowledge-engagement`, `/colloquium` and `/academy` as minimal pages containing only the title and the editable Status Notice (no invented content).
- Seeds the 8 services, 9 insight categories, 4 index profiles (with `fullName` empty and marked unpublished/`In review`), journal pages, enquiry types, form definitions.
- Never seeds bracketed placeholders, invented people, projects, partners, testimonials, statistics, ISSNs, dates or contacts.
- Seeded items are published by default so the site can be demonstrated, with `approvalStatus = In review`; support `SEED_AS_DRAFT=true`. Output a summary of what was created and what is **still awaiting SPM content** (see §9).
- Create an initial administrator from env vars (`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`) and refuse to run in production without explicit confirmation.

## 8. Work plan — execute in phases with checkpoints

After **each phase**: run typecheck, lint and `next build`; fix errors; commit with a clear message; update `docs/BUILD_PROGRESS.md` (phase, what was done, what is pending, known issues); tick completed items in `docs/CHECKLIST_TRACKER.md` **only with evidence**.

- **Phase 0 — Recon & plan:** read everything (§1), write `docs/BUILD_PLAN.md`, `docs/ASSUMPTIONS.md`, create `docs/CHECKLIST_TRACKER.md` (every checklist item with columns: Status [Not started/In progress/Completed/Deferred/Blocked—awaiting SPM], Owner, URL/feature, Evidence).
- **Phase 1 — Foundation:** tokens/theme, fonts, layout shell, reusable `link` field, media rules, roles & access control, hooks (placeholder guard, revalidation, lastEditedBy, audit), admin grouping/labels.
- **Phase 2 — Globals & navigation:** all globals, header (with Knowledge & Engagement dropdown, a11y), footer, announcement bar, breadcrumbs, skip link.
- **Phase 3 — Block library, Pages, Homepage:** every block (admin + frontend), page renderer, homepage global & hero video, nested pages.
- **Phase 4 — Services, People, About:** 8 service pages (fixed template), About set, leadership, partnerships.
- **Phase 5 — Research & Economic Intelligence:** publications, indices, releases, charts, listings/filters, downloads tracking.
- **Phase 6 — Insights & newsletter:** collections, templates, listings, related/featured, newsletter double opt-in + unsubscribe.
- **Phase 7 — Track Record:** projects, case studies, testimonials, partners, impact indicators and all nine Track Record pages.
- **Phase 8 — Knowledge & Engagement:** parent landing, Journal info pages + `journal-settings`, Colloquium, Academy (all with Forthcoming states).
- **Phase 9 — Contact, forms, search, SEO, analytics, redirects, privacy.**
- **Phase 10 — Seed script** and full seeded run.
- **Phase 11 — QA & hardening:** Playwright E2E (navigation incl. dropdown by keyboard and touch viewport, forms success/failure/spam, search, filters, newsletter flow, role permissions), `axe` accessibility checks on key templates, responsive checks (360/768/1280), Lighthouse/Core Web Vitals notes, broken-link check, 404 handling. Record results in `docs/TEST_EVIDENCE.md` mapped to checklist items.
- **Phase 12 — Documentation & handover:** finalise `docs/SPM_Website_Admin_Guide.md` to match the actual admin (labels, screens, field names), write `README.md`, `docs/OPERATIONS.md` (hosting, env vars incl. MongoDB and Cloudinary, Cloudinary checklist, scheduled-publish runner, MongoDB backups & restore test, Cloudinary asset backup, updates, monitoring, incident contacts, data export/portability, ownership checklist), `docs/CONTENT_NEEDED_FROM_SPM.md`.

## 9. Content still needed from SPM

Generate `docs/CONTENT_NEEDED_FROM_SPM.md` from Checklist §15, listing for each item the admin screen where it goes and what the site shows meanwhile (hidden module / Forthcoming notice). Also add an admin dashboard widget (or a documented admin view) listing records with `approvalStatus ≠ Approved` and indices missing `fullName`, so staff can see what is not launch-ready.

## 10. Definition of done

- Every checklist item is Completed (with evidence), Deferred (P2, with note) or **Blocked — awaiting SPM** (content/decision only SPM can provide). None may be silently skipped.
- **Media test:** from the admin in a production-like environment, upload a hero video (20–50 MB) and a multi-MB PDF to Cloudinary, replace and delete them, and confirm the public pages and `/api/download/[id]` behave correctly.
- **Editor test (you must run this and write it up in `docs/TEST_EVIDENCE.md`):** logged in as an *Editor/Publisher* with no code access, demonstrate that you can (a) change a button's label and destination, (b) add/reorder/delete a menu item and a dropdown child, (c) edit hero text and swap the hero video, (d) create a brand-new page with new sections and link it from the menu, (e) add an insight, a publication, a project, a testimonial (with consent), a Colloquium edition and an Academy programme and see each on the public site, (f) schedule a publish, (g) unpublish and restore a previous version, (h) read a contact-form submission, (i) add a redirect.
- No visible placeholders, bracket text, "[Year]", fake data or dead links anywhere on the public site. All internal CTAs resolve.
- `pnpm build` passes; no TypeScript errors; lint clean; E2E and accessibility tests pass.
- Docs delivered: `README.md`, `docs/SPM_Website_Admin_Guide.md` (accurate to the build), `docs/OPERATIONS.md`, `docs/BUILD_PROGRESS.md`, `docs/CHECKLIST_TRACKER.md`, `docs/TEST_EVIDENCE.md`, `docs/ASSUMPTIONS.md`, `docs/CONTENT_NEEDED_FROM_SPM.md`, `docs/REDIRECT_MAP_TEMPLATE.csv`.

## 11. Working rules

- Work autonomously through all phases. Do not ask for confirmation between phases. Record decisions in `docs/ASSUMPTIONS.md` and keep going; stop only if blocked by missing credentials or an irreconcilable contradiction.
- Prefer the simplest implementation that satisfies the requirement. Do not add features not in the PRD/Checklist.
- Do not delete or overwrite anything in `/docs` or `/prototype`. Keep `/prototype` as reference.
- Write small, readable, typed code; commit often. The database is MongoDB, so there are no migrations to maintain.
- Never print or commit secrets.
- If a requirement cannot be met as specified (e.g. a Payload version limitation), implement the closest safe alternative, state the limitation plainly in `docs/ASSUMPTIONS.md` and in the Admin Guide, and never imply the feature exists.
- At the end, give me a concise report: what is built, what is Deferred, what is Blocked awaiting SPM, how to run it (`pnpm install`, env setup, `pnpm dev`, `pnpm seed:spm`), and the admin login.

Begin with Phase 0.

---

## Resume prompt (use if the agent stops or the context resets)

> Continue the SPM Professionals build. First read `docs/BUILD_PROGRESS.md`, `docs/BUILD_PLAN.md`, `docs/ASSUMPTIONS.md` and `docs/CHECKLIST_TRACKER.md`, plus the master requirements in `ANTIGRAVITY_BUILD_PROMPT.md`. Run `pnpm build` to confirm the current state, fix any breakage, then continue from the first phase that is not marked complete. Follow all content rules (verbatim copy, no placeholders, no unverified claims) and keep updating the progress and tracker files after each phase.
