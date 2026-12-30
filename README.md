# SPM Professionals — Static Website (Next.js)

A fast-to-deploy, **non-CMS** version of the SPM Professionals website, built with **Next.js 16 (App Router)** and **Tailwind CSS 4**. Every page is pre-rendered as static HTML. The design is converted from the HTML prototype in `prototype/`; the copy comes from:

- `docs/SPM_Professionals_Full_Website_Content.md`
- `docs/SPM_Professionals_Website_Upgrade_PRD.md`
- `docs/SPM_Website_Remaining_Work_Checklist.md`

Text in **[square brackets]** on the site is information SPM still has to supply or verify. The full list is in [`docs/INFORMATION_NEEDED_FROM_SPM.md`](docs/INFORMATION_NEEDED_FROM_SPM.md).

> This version is deliberately not editable through an admin panel. Content changes are made in code (see below).

## Quick start

```bash
npm install
cp .env.example .env.local   # optional — see "Forms"
npm run dev                   # http://localhost:3000
npm run build && npm start    # production build (also generates sitemap.xml + robots.txt)
```

## Where the content lives

| What | File |
| --- | --- |
| Navigation, services, indices, insight categories, track-record sections, contact details | `src/content/site.ts` |
| SPM-JARD publication information and journal platform link | `src/content/journal.ts` |
| Site search index | `src/content/searchIndex.ts` |
| Page layouts | `src/app/**/page.tsx` |
| Shared components (header, footer, forms, cards, placeholders) | `src/components/` |
| Design tokens (colours, fonts, spacing) | `src/app/globals.css` |

To fill in a placeholder, search the code for the bracketed text (e.g. `[Confirm official email address]`) and replace it.

## Careers

Jobs, job categories and applications are managed in the admin under **Careers**. The first categories and jobs come
from `src/seed/careers-data.ts` and are only added while those collections are empty; seeded jobs start unpublished.

Applications go to `/api/careers/apply`, which emails HR the CV and confirms receipt to the applicant. It needs
`GMAIL_USER` and `GMAIL_APP_PASSWORD` (a Google app password). CVs are kept only in that inbox.

## Forms

The contact, service-enquiry and newsletter forms (not career applications) post to a hosted form service. Set:

```
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xxxx
NEXT_PUBLIC_NEWSLETTER_FORM_ENDPOINT=https://formspree.io/f/yyyy
```

Without these, the forms validate input but show a "[not yet connected]" notice instead of a success message.

## Deploying

- **Vercel / Netlify:** import the repo; no environment variables are required to build.
- **Docker:** `docker build -t spm-site . && docker run -p 3000:3000 spm-site` (uses Next.js standalone output).
