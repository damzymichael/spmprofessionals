# SPM Professionals Website — Operations & Handover Guide

## 1. Architecture Overview
- **Frontend & CMS:** Next.js 16 (App Router) + Payload CMS 3.94.2 (`src/payload.config.ts`)
- **Database:** MongoDB (`@payloadcms/db-mongodb`, `MONGODB_URI` or `DATABASE_URL`)
- **Media Storage:** Cloudinary (`cloudinary` v2 SDK via `@payloadcms/plugin-cloud-storage` adapter in `src/lib/cloudinaryAdapter.ts`; local disk fallback in dev when Cloudinary env vars are omitted)
- **Email Transport:** Resend (`RESEND_API_KEY`) or SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`); console-log transport in local dev

---

## 2. Environment Variables (see `.env.example`)
- `DATABASE_URL` / `MONGODB_URI`: MongoDB connection string
- `PAYLOAD_SECRET`: Random 32+ char secret for JWT/session encryption
- `NEXT_PUBLIC_SERVER_URL`: Canonical public URL (no trailing slash)
- `CRON_SECRET`: Bearer token for `/api/payload-jobs/run`
- `PREVIEW_SECRET`: Secret for Draft/Live Preview
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER`
- `SMTP_*` or `RESEND_API_KEY`, `SMTP_FROM`
- `NEWSLETTER_PROVIDER`: `store-only` (default) | `mailchimp` | `brevo`
- `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (optional, consent-aware)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` or `HCAPTCHA_SECRET_KEY` (optional)
- `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`

---

## 3. Cloudinary Checklist
1. Ensure **PDF and ZIP delivery** is enabled in Cloudinary Security Settings (*Settings → Security → PDF and ZIP files delivery* = Allowed). Without this, `/api/download/[id]` redirects to Cloudinary will return 401/403 for PDFs.
2. Check your Cloudinary plan's **per-file size limits** (free tier: 10 MB images/raw, 100 MB video).
3. For **20–50 MB hero videos** on serverless hosts (which cap request bodies around 4.5 MB), either:
   - Use the signed direct-upload endpoint (`POST /api/cloudinary/sign`) or upload directly to Cloudinary and paste the URL/asset, OR
   - Compress hero loops to 10–15 seconds, 1080p or lower, MP4 (H.264) / WebM (~3–5 MB).
4. **Asset Backup:** Enable Cloudinary auto-backup to an S3/GCS bucket or schedule periodic exports via the Cloudinary Admin API.

---

## 4. MongoDB Schema Changes & Backups
- MongoDB does **not** use SQL migrations. Structural changes are applied by updating `src/payload.config.ts` and running `pnpm seed:spm` (idempotent).
- **Backups:**
  - If hosted on MongoDB Atlas: enable **Continuous Cloud Backup / Snapshots** with point-in-time recovery.
  - Otherwise, schedule `mongodump --uri="$MONGODB_URI" --archive=spm-backup-$(date +%F).gz --gzip`.
- **Restore Test Procedure:**
  1. Restore archive to a staging database: `mongorestore --uri="$STAGING_MONGODB_URI" --archive=spm-backup.gz --gzip --drop`
  2. Start the app against staging and verify `/`, `/admin`, `/services`, and `/research`.

---

## 5. Scheduled Publishing Cron Runner
Payload's `schedulePublish` queues jobs in `payload-jobs`. Configure your host's cron (e.g. Vercel Cron or system crontab) to call every 5 minutes:
```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://your-domain.org/api/payload-jobs/run
```

---

## 6. Security & Access Control
- **MFA Mitigation:** Payload's built-in email/password auth does not include native TOTP MFA. Enforce host-level SSO / Cloudflare Access / IP allow-listing on `/admin`, plus strong unique passwords (14+ chars). Lockout after 5 failed attempts (10 min) is enabled on `users`.
- **Least Privilege:** Only `administrator` and `publisher` roles can set `_status: published` (enforced server-side in `src/access/roles.ts`).
- **Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and `Permissions-Policy` are configured in `next.config.ts`.

---

## 7. Redirects Import
1. Populate `docs/REDIRECT_MAP_TEMPLATE.csv` (`from,to,type`).
2. Run `npm run import:redirects` (or `pnpm import:redirects`).

---

## 8. Ownership & Handover Checklist
- [ ] Domain & DNS registrar under SPM Professionals account
- [ ] Hosting account (e.g. Vercel / cloud VM) under SPM Professionals
- [ ] MongoDB Atlas cluster & backups under SPM Professionals
- [ ] Cloudinary account under SPM Professionals
- [ ] GitHub/source repository under SPM Professionals
- [ ] Email provider (SMTP / Resend) & Newsletter provider under SPM Professionals
- [ ] Analytics (GA4 / Plausible) under SPM Professionals
- [ ] Initial Administrator password rotated from `SEED_ADMIN_PASSWORD`

## 9. CMS content and seeding (Indices, Projects, Insights)

Indices are edited in the admin under **Research > Indices**; their PDFs live in **Research > Documents**.

- **Initial data:** `src/seed/indices-data.ts` holds the indices as currently published (EMI, ESI, IAI, FSI).
- **Projects** are edited under **Track Record > Projects**; initial data is in `src/seed/projects-data.ts` (matched by title). "Home page position" 1–3 features a project on the home page.
- **Testimonials** are edited under **Track Record > Testimonials**; initial data is in `src/seed/testimonials-data.ts` (matched by name). Photos come from `public/images/testimonials` and are uploaded to Media (Cloudinary in production) on first seed. Tick "Show on home page" to feature one; the first three by order appear on the home page.
- **Partners** are edited under **Track Record > Partners**; initial data is in `src/seed/partners-data.ts` (matched by name). Logos come from `public/images/partner_logos` and are uploaded to Media on first seed. "Show on home page" adds the logo to the scrolling strip; "Show on About page" adds a card on /about and /track-record/partnerships and makes relationship, description and period required. Partners appear in the order they were added. The relationship options are hardcoded in `src/collections/Partners.ts`.
- **Leadership team** profiles are edited under **About > Leadership team**; initial data is in `src/seed/leadership-data.ts` (matched by name). Photos come from `public/images/leadership` and are uploaded to Media on first seed. In the bio, separate paragraphs with a blank line: the first is always shown and the rest sit under "Read full bio". Profiles appear in the order they were added.
- **Case studies** are edited under **Track Record > Case studies**; initial data is in `src/seed/case-studies-data.ts` (matched by title).
- **Research publications** (reports, working papers, policy briefs) are edited under **Research > Publications**; their **Publication types** and **Publication topics** are separate collections in the same group, so new types and topics can be added at any time. A type's *section* decides whether its publications appear on /research/reports or /research/working-papers. Initial data is in `src/seed/publications-data.ts` (types and topics matched by name, publications by slug).
- **Insight articles** are edited under **Insight > Insight articles**; initial data is in `src/seed/insights-data.ts` (matched by slug). The newest three appear on the home page; tick **Featured** to choose the lead article on /insight. Categories are fixed in code (`insightCategories` in `src/content/site.ts`) because they also drive the menu and category pages.
- **Seed on deploy (Vercel):** `npm run build` runs `npm run seed` before `next build`, so every deployment creates any index, project or insight article from the data files that is not yet in that environment's database. Existing records are never changed, so admin edits survive redeploys. The build **fails** if the seed cannot reach the database, so `DATABASE_URL` must be available to the build step and MongoDB Atlas must accept connections from Vercel.
- **Development:** the dev server also seeds on start (Payload `onInit`); production cold starts never do. Set `SEED_ON_INIT=false` to switch the dev seed off.
- **Production seeds data only, no files.** Download slots stay empty and show "Not yet available" until the research team uploads the confirmed PDFs.
- **Manual seed:** `npm run seed` (same behaviour as the build step). `npm run seed:files` also attaches the sample PDFs to empty download slots. Use it in development only.
- **Sample PDFs:** `npm run generate:index-pdfs` rebuilds `src/seed/files/*.pdf` (methodology, technical data and release briefing per index, plus `test-download.pdf`). They are marked "illustrative, not for citation".
- **Cloudinary:** documents upload to Cloudinary in production. PDF delivery is blocked on new Cloudinary accounts until **Settings > Security > "Allow delivery of PDF and ZIP files"** is enabled.
- **Removing an index, project or article:** untick **Published** rather than deleting it. A deleted record is recreated by the seed on the next deploy.
