# SPM Professionals — Checklist Tracker

> Tracks every item from `docs/SPM_Website_Remaining_Work_Checklist.md`.
> Status values: `Not started` | `In progress` | `Completed` | `Deferred` | `Blocked—awaiting SPM`

## §2. Updated Primary Navigation — Knowledge & Engagement

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Replace separate top-level JOURNAL item with KNOWLEDGE & ENGAGEMENT | Not started | Dev | Header global / Nav | — |
| Place SPM Journal, Paul Alaje Colloquium, SPM-Academy in dropdown | Not started | Dev | Header global / Nav | — |
| Dedicated landing page for each dropdown item | Not started | Dev | `/journal`, `/colloquium`, `/academy` | — |
| Dropdown works by mouse, keyboard, touch & mobile expandable menu | Not started | Dev | `Header.client.tsx` | — |
| Active/current-page states & logical keyboard focus order | Not started | Dev | `Header.client.tsx` | — |
| Update internal links, footer links, breadcrumbs, sitemap, SEO nav | Not started | Dev | Layout, Footer, Sitemap | — |
| Retain all existing SPM Journal requirements under Knowledge & Engagement | Not started | Dev | `/journal/*` | — |
| Dedicated Colloquium and Academy pages with approved/status-notice content | Not started | Dev | `/colloquium`, `/academy` | — |

## §3. Homepage

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Remove visible drafting placeholders, bracketed text, generic labels | Not started | Dev | `/` & Publish Guard | — |
| Replace index placeholders with approved names/releases or hide | Not started | Dev / SPM | `/` Index Spotlight | — |
| Populate journal highlights with real issue/articles or Forthcoming notice | Not started | Dev | `/` Journal Highlights | — |
| Replace project-card placeholders or hide until verified | Not started | Dev | `/` Projects Collection Feed | — |
| Replace partner-logo & testimonial placeholders or hide until consented | Not started | Dev | `/` Logo Strip & Testimonials | — |
| Replace placeholder contact details with verified or hide empty fields | Not started | Dev | `/` Contact Strip | — |
| Replace literal `[Year]` footer field with dynamic current year | Not started | Dev | Footer global | — |
| Remove unverified homepage claims unless verified with evidence | Not started | Dev | `/` Stats Strip | — |
| Test every homepage CTA & link destination | Not started | Dev | `/` | — |
| Clear routes to Knowledge & Engagement and all three dropdown pages | Not started | Dev | `/`, `/knowledge-engagement` | — |

## §4. About SPM

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Leadership profiles structure (approved bios/photos with consent) | Not started | Dev / SPM | `/about/leadership`, `people` | — |
| Vision, mission, values & positioning copy (verbatim) | Not started | Dev | `/about`, `/about/vision-mission-values` | — |
| Institutional partnerships directory & accurate relationship labels | Not started | Dev / SPM | `/about/partners`, `partners` | — |
| Verify office address, contact info & hours (hide when empty) | Not started | Dev / SPM | `/contact`, `site-settings` | — |
| Confirm permission for profile photos & partner logos | Not started | Dev / SPM | `consentToPublish`, `permissionConfirmed` | — |

## §5. Services — Eight Distinct Pages

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Services landing page + 8 distinct service routes | Not started | Dev | `/services`, `/services/[slug]` | — |
| Consistent template (overview, challenges, approach, capabilities, deliverables, sectors, related, FAQs, CTA, SEO) | Not started | Dev | `services` collection & template | — |
| No guaranteed outcomes; no implied clinical services on Public Health | Not started | Dev | Verbatim copy | — |

## §6. Research and SPM Economic Intelligence

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Research landing page & discoverable catalogue | Not started | Dev | `/research` | — |
| Dedicated profile/release pages for EMI, ESI, IAI, FSI | Not started | Dev | `/research/economic-intelligence`, `/research/indices/[slug]` | — |
| Require `fullName` before publishing any index; never invent expansions | Not started | Dev / SPM | `indices` validation | — |
| Latest release, historical series, methodology, limitations, citation | Not started | Dev | `index-releases`, index template | — |
| Accessible charts with observed/estimate/projection distinction & table toggle | Not started | Dev | `IndexChart.tsx` | — |
| Publications catalogue with URL filters/sort & `/api/download/[id]` tracking | Not started | Dev | `/research/reports`, `/research/working-papers`, `/research/[slug]` | — |

## §7. Knowledge & Engagement Pages

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| 7.1 SPM Journal settings, OJS links, Forthcoming state, ISSN/DOI guards | Not started | Dev | `journal-settings`, `/journal/*` | — |
| 7.1 Editorial board with `consentConfirmed` | Not started | Dev / SPM | `editorial-board`, `/journal/editorial-board` | — |
| 7.1 Journal info pages (about, aims, guidelines, submit, peer-review, ethics, issues, special-issues, reviewers) | Not started | Dev | `/journal/*` | — |
| 7.2 Paul Alaje Colloquium landing + `colloquium-editions` + `additionalDetails` | Not started | Dev / SPM | `/colloquium`, `/colloquium/[slug]` | — |
| 7.3 SPM-Academy landing + `academy-programmes` + `additionalDetails` | Not started | Dev / SPM | `/academy`, `/academy/[slug]` | — |

## §8. Insights & Newsletter

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Insights collection + 9 categories + article template + opinion label | Not started | Dev | `/insight`, `/insight/[category]`, `/insight/[slug]` | — |
| Newsletter double opt-in, consent, confirmation, unsubscribe & provider adapter | Not started | Dev | `newsletter-subscribers`, `/api/newsletter/*` | — |

## §9. Track Record — Projects and Evidence

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Projects, Case Studies, Testimonials, Partners, Impact Indicators collections | Not started | Dev | Track Record collections | — |
| All 9 Track Record pages + project & case-study detail pages | Not started | Dev | `/track-record/*` | — |
| Confidentiality controls (`Public`/`Anonymised`/`Hidden`), consent & verified guards | Not started | Dev | Access/render filters | — |

## §10. Contact & Enquiry

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Contact page with verified details (hidden if empty) & form-builder form | Not started | Dev | `/contact` | — |
| Server-side zod validation, honeypot, rate limit, optional Turnstile/hCaptcha | Not started | Dev | `/api/contact` or form handler | — |
| Enquiry routing by type + success only after DB save & email send | Not started | Dev | `enquiry-routing` | — |

## §11. Site-wide Functionality & CMS

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Global search across all public collections + `/search` + empty state | Not started | Dev | `/search`, `searchPlugin` | — |
| RBAC roles (admin, publisher, editor, contributor, journal-editor, analyst) | Not started | Dev | `users`, access control | — |
| Server-side publish guard (`_status: published` only for Publisher/Admin) | Not started | Dev | Access + `beforeChange` | — |
| Placeholder guard, revalidation hooks, `lastEditedBy`, `audit-log`, versions/autosave/schedule | Not started | Dev | Shared hooks | — |
| Cloudinary media storage (images, video, PDFs, delete/replace) | Not started | Dev | `Media` + Cloudinary adapter | — |
| Content Readiness admin widget | Not started | Dev | Admin dashboard | — |

## §12. Technical, Accessibility, Security & SEO

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Responsive 360/768/1280, WCAG 2.2 AA, axe checks | Not started | Dev | Playwright + axe | — |
| SEO plugin, unique meta, canonical, OG, sitemap.xml, robots.txt, JSON-LD | Not started | Dev | SEO & sitemaps | — |
| Redirects plugin + `REDIRECT_MAP_TEMPLATE.csv` + import script | Not started | Dev | `redirects`, script | — |
| Security headers/CSP, rate limiting, no secrets | Not started | Dev | `next.config.ts` / middleware | — |

## §13. Launch Acceptance Tests & Handover

| Item | Status | Owner | URL / Feature | Evidence |
|---|---|---|---|---|
| Playwright E2E suite passing | Not started | Dev | `tests/e2e/` | — |
| Editor/Publisher handover test documented | Not started | Dev | `docs/TEST_EVIDENCE.md` | — |
| Idempotent `seed:spm` verified | Not started | Dev | `src/seed/spm.ts` | — |
| Final documentation (`README.md`, `ADMIN_GUIDE`, `OPERATIONS`, `CONTENT_NEEDED`) | Not started | Dev | `/docs`, `README.md` | — |

## §15. Decisions and Materials SPM Must Provide

| Item | Status | Owner | Admin Screen | Site Behaviour Meanwhile |
|---|---|---|---|---|
| Approved positioning, brand assets, official contact details | Blocked—awaiting SPM | SPM | Site Settings | Empty fields hidden |
| Verified leadership profiles, photos & consent | Blocked—awaiting SPM | SPM | People | Empty grid hidden |
| Approved partner/client/funder names, logos & permissions | Blocked—awaiting SPM | SPM | Partners | Unconsented hidden |
| Verified project records, dates, evidence & confidentiality | Blocked—awaiting SPM | SPM | Projects / Case Studies | Empty list hidden |
| Full names, methodologies, indicators & releases for EMI, ESI, IAI, FSI | Blocked—awaiting SPM | SPM | Indices / Index Releases | Unpublished (`fullName` empty) |
| SPM-JARD status, official title, ISSN, board, OJS URLs | Blocked—awaiting SPM | SPM | Journal Settings / Editorial Board | `Forthcoming` Status Notice |
| Paul Alaje Colloquium purpose, editions, speakers, registration | Blocked—awaiting SPM | SPM | Pages (`colloquium`) / Colloquium Editions | Editable `Status Notice` |
| SPM-Academy mandate, programmes, trainers, fees, certificates | Blocked—awaiting SPM | SPM | Pages (`academy`) / Academy Programmes | Editable `Status Notice` |
| Approved testimonials & verified impact indicators | Blocked—awaiting SPM | SPM | Testimonials / Impact Indicators | Unverified/unconsented hidden |
| Selected email/newsletter provider & analytics ID + legal privacy/terms copy | Blocked—awaiting SPM | SPM | Env / Pages (`privacy`, `cookies`, `terms`) | Store-only adapter + Status Notice |
