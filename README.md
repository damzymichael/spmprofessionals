# SPM Professionals — Institutional Website (Next.js + Payload CMS)

The official institutional website for **SPM Professionals** — *Research. Intelligence. Policy. Impact.* — built with **Next.js 16 (App Router)**, **Payload CMS 3**, **MongoDB**, **Tailwind CSS**, and **Cloudinary** media storage.

## Governing Principle

Everything a visitor can see is editable by SPM staff from the Payload admin panel (`/admin`) without touching code: text, buttons, link destinations, navigation menus, dropdowns, hero video/poster, pages, sections, services, research publications, economic intelligence indices, insights, track record, and Knowledge & Engagement content.

---

## Quick Start

### 1. Install dependencies
```bash
pnpm install
# or: npm install --legacy-peer-deps
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill in at minimum:
- `DATABASE_URL` (or `MONGODB_URI`) — MongoDB connection string
- `PAYLOAD_SECRET` — random secret string
- `NEXT_PUBLIC_SERVER_URL` — e.g. `http://localhost:3000`
- `SEED_ADMIN_EMAIL` & `SEED_ADMIN_PASSWORD` — initial administrator account
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — required in production (local disk fallback in dev if omitted)

### 3. Seed the database (idempotent)
```bash
pnpm seed:spm
# or: npm run seed:spm
```
This seeds all approved verbatim copy, the 8 services, 9 insight categories, 4 index profiles (kept in draft until `fullName` is confirmed), all ~60 pages, header/footer menus (including the **Knowledge & Engagement** dropdown), the homepage modules, the contact form, and the initial administrator account.

### 4. Run locally
```bash
pnpm dev
# or: npm run dev
```
- **Public website:** `http://localhost:3000`
- **Admin panel:** `http://localhost:3000/admin`

### 5. Build & Test
```bash
npx tsc --noEmit
pnpm lint
pnpm build
pnpm test:int
pnpm test:e2e
```

---

## Key Documentation
- [`docs/SPM_Website_Admin_Guide.md`](docs/SPM_Website_Admin_Guide.md) — Staff & Editor guide
- [`docs/OPERATIONS.md`](docs/OPERATIONS.md) — Hosting, Cloudinary, MongoDB backups, cron, security & handover
- [`docs/CONTENT_NEEDED_FROM_SPM.md`](docs/CONTENT_NEEDED_FROM_SPM.md) — Pending content & decisions from SPM
- [`docs/CHECKLIST_TRACKER.md`](docs/CHECKLIST_TRACKER.md) — Checklist completion tracker
- [`docs/TEST_EVIDENCE.md`](docs/TEST_EVIDENCE.md) — Test & verification evidence
- [`docs/ASSUMPTIONS.md`](docs/ASSUMPTIONS.md) — Recorded architectural assumptions
