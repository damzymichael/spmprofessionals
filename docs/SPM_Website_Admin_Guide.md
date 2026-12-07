# SPM Professionals Website — Administrator & Editor Guide

How to navigate the website, and how to add, edit, publish and delete content.

**Audience:** SPM staff (administrators, publishers, editors, contributors, journal editors, analysts) and the project owner.
**Technology:** Next.js website with the Payload CMS admin panel.
**Golden rule:** If a visitor can see it, you can change it from the admin panel — no developer needed.

---

## Contents

1. [How the system fits together](#1-how-the-system-fits-together)
2. [The public website: a tour](#2-the-public-website-a-tour)
3. [Logging in and finding your way around the admin](#3-logging-in-and-finding-your-way-around-the-admin)
4. [Core concepts every editor must know](#4-core-concepts-every-editor-must-know)
5. [Roles: who can do what](#5-roles-who-can-do-what)
6. [Step-by-step: site-wide settings](#6-step-by-step-site-wide-settings)
7. [Step-by-step: pages and sections](#7-step-by-step-pages-and-sections)
8. [Step-by-step: services](#8-step-by-step-services)
9. [Step-by-step: research and SPM Economic Intelligence](#9-step-by-step-research-and-spm-economic-intelligence)
10. [Step-by-step: insights and the newsletter](#10-step-by-step-insights-and-the-newsletter)
11. [Step-by-step: track record](#11-step-by-step-track-record)
12. [Step-by-step: Knowledge & Engagement](#12-step-by-step-knowledge--engagement)
13. [Step-by-step: people, media, forms, redirects, users](#13-step-by-step-people-media-forms-redirects-users)
14. [Editing, publishing, scheduling, restoring and deleting](#14-editing-publishing-scheduling-restoring-and-deleting)
15. [Content integrity rules (read before publishing)](#15-content-integrity-rules-read-before-publishing)
16. [Quick answers: "How do I…?"](#16-quick-answers-how-do-i)
17. [Troubleshooting](#17-troubleshooting)
18. [Presenting the website: a 20-minute demo script](#18-presenting-the-website-a-20-minute-demo-script)
19. [Glossary](#19-glossary)

---

## 1. How the system fits together

The system has two connected parts that share one database:

| Part | Address (example) | What it is |
|---|---|---|
| **Public website** | `https://your-domain.org/` | What visitors see. Fast, read-only. |
| **Admin panel** | `https://your-domain.org/admin` | Where staff manage content. Login required. |

When you press **Publish** in the admin panel, the public website updates (normally within seconds).

Content is stored in three kinds of containers. Knowing which one to open is 80% of using the system:

1. **Globals** are single, site-wide records. Examples: the menu, the footer, contact details, the homepage. There is only one of each.
2. **Collections** are lists of similar items. Examples: Services, Insights, Publications, Projects, People. You add, edit and delete items in a list.
3. **Pages** are flexible pages built from **sections (blocks)** that you can add, reorder, hide and delete, for About, Contact, Colloquium, Academy, and any new page you create.

> **Where does it live?** Menu or footer → a Global. A repeating item (a report, an article, a project) → a Collection. A normal page like "About" → Pages.

---

## 2. The public website: a tour

### 2.1 Main navigation

| Menu item | Purpose | Pages inside |
|---|---|---|
| **HOME** | First impression: who SPM is, services, research, insights, evidence | Single page built from reorderable sections |
| **ABOUT** | Institutional identity and accountability | Who we are · Vision, mission & values · Leadership · Institutional partnerships · Contact |
| **SERVICES** | The eight specialist practices | Economic research & analysis · Policy advisory · Development consulting · Public health · Environment & climate · Data & statistics · Capacity building · Monitoring & Evaluation |
| **RESEARCH** | Research and economic intelligence | SPM Economic Intelligence (EMI, ESI, IAI, FSI) · Reports · Working papers & policy briefs · Funded projects |
| **KNOWLEDGE & ENGAGEMENT** | Journal, colloquium and academy | **SPM Journal** · **Paul Alaje Colloquium** · **SPM-Academy** (each has its own landing page) |
| **INSIGHT** | Editorial and public knowledge | Economic insights · Policy perspectives · Expert opinions · Industry insights · Data stories · Special commentary · News & updates · Media & interviews · SPM newsletter |
| **TRACK RECORD** | Evidence of experience | Our experience · Completed & ongoing projects · Research & publications · Economic intelligence · Client engagements · Partnerships & collaborations · Case studies · Testimonials · Our impact |

Always visible: **Contact** button, **Search**, and the footer (links, newsletter signup, legal links).

### 2.2 What visitors can do

- Browse and filter research (by type, topic, year, author, sector, geography).
- Search the whole site from the header.
- Download reports and see file type, size, date and version.
- Submit an enquiry (routed automatically to the right mailbox).
- Subscribe to the newsletter (confirmation email required).
- Follow links out to the SPM Journal system for manuscript submission and issues.

### 2.3 Things you will notice by design

- **Empty means hidden.** If a section has no content (for example, no verified projects yet), it simply does not appear. It does not show placeholders.
- **"Forthcoming" notices.** Where an area is not live yet (for example, the journal's submission portal), the site shows an editable notice instead of a broken button.
- **Only the hero banner and footer are dark.** Everything else is light, as per the design brief.

---

## 3. Logging in and finding your way around the admin

### 3.1 Logging in

1. Go to `/admin` on the website address.
2. Enter your email and password.
3. If you forget your password, use **Forgot password** on the login screen.

### 3.2 The admin layout

- **Left sidebar:** navigation, grouped by purpose (see 3.3).
- **Top bar:** breadcrumbs, search, and your account menu (account / log out).
- **Main area:** lists of items, or the editor for the item you opened.
- **Dashboard:** shortcuts to every collection and global, plus a **content readiness** view showing items still awaiting approval or required fields.

### 3.3 Sidebar groups

| Group | Contains |
|---|---|
| **Pages** | Pages |
| **Site** (Globals) | Site Settings · Header & Menu · Footer · Homepage · Enquiry Routing · Announcement Bar |
| **Services** | Services |
| **Research** | Publications · Indices · Index Releases |
| **Insights** | Insights · Insight Categories |
| **Track Record** | Projects · Case Studies · Testimonials · Partners · Impact Indicators |
| **Knowledge & Engagement** | Journal Settings · Editorial Board · Colloquium Editions · Academy Programmes |
| **People** | People (leadership, authors, speakers, trainers) |
| **Media** | Media library |
| **Forms** | Forms · Form Submissions · Newsletter Subscribers |
| **Settings** | Redirects · Search Index · Users · Audit Log |

You only see what your role allows.

### 3.4 Working in a list

Every collection opens as a **list**:

- **Search / filter** at the top to find items.
- **Columns:** choose which columns to show.
- **Create New** button (top right) to add an item.
- **Select** items with the checkboxes to perform bulk actions (publish/unpublish/delete, if your role allows).
- Click a row to open the item.

### 3.5 Working in an editor

Items open in an editor with:

- **Fields** in the main area. Required fields are marked. Hover over or read the grey description under a field for guidance.
- **Tabs** (Content · SEO · and sometimes Relationships or Files) across the top of the form.
- **Right-hand panel:** status (Draft / Published), **Save Draft**, **Publish**, **Schedule Publish**, **Preview / Live Preview**, **Versions**, and last-edited information.

---

## 4. Core concepts every editor must know

### 4.1 Draft vs Published

- **Draft:** saved, not visible to the public.
- **Published:** visible on the website.
- You can edit a published item safely: your changes stay as a draft until you press **Publish** again; the live version does not change in the meantime.

### 4.2 Saving, autosave and publishing

- **Autosave** saves your draft regularly while you type. It is not publishing.
- **Save Draft** saves manually.
- **Publish** makes your changes live. (Editors and Contributors may not see **Publish**; they hand off to a Publisher.)
- **Approval status** (Draft / In review / Approved) is an internal label to track sign-off. Change it as the item moves through review.

### 4.3 Preview before publishing

- **Live Preview** shows the page beside the form and updates as you type.
- **Preview** opens the draft in a new tab exactly as it would look live.

### 4.4 Versions and restore

Every save and publish is recorded. Open the **Versions** tab to see history, compare two versions, and **Restore** an earlier one. This is your safety net.

### 4.5 Scheduling

Open the arrow beside **Publish** and choose **Schedule Publish** to pick a date and time. Use this for news, call-for-papers announcements and event notices. (An administrator must have the scheduler enabled; see `OPERATIONS.md`.)

### 4.6 Delete vs Unpublish

- **Unpublish** removes an item from the public site but keeps it in the admin. **Prefer this.**
- **Delete** removes the item from the admin. Depending on the system configuration it either goes to a recoverable *Trash* or is permanent. If in doubt, unpublish.
- Deleting something that other content links to (for example a person who authors insights, or a category) can leave gaps. The admin will warn you where possible; re-check the related items afterwards.

### 4.7 Links and buttons

Every button and link uses the same **Link** control:

| Setting | Meaning |
|---|---|
| **Type** | *Internal page* (choose from a list, stays correct if the page address changes) or *Custom URL* (any web address, email `mailto:` or phone `tel:`) |
| **Label** | The text on the button |
| **Open in new tab** | Tick for external sites |
| **Style** | Primary (orange), Secondary (outline) or Text link |

### 4.8 Images and files

Always upload through the **Media** library or the upload buttons in a field.

- **Alt text is required** for informative images (describe what the image shows). Tick **Decorative** only for purely decorative pictures.
- Add **credit** and **caption** where relevant.
- Files (images, video, PDFs) are stored on **Cloudinary**; you upload them through the admin as usual and do not need a Cloudinary login.
- Keep images under the size stated in the field description; the site resizes them automatically.
- **Hero video:** silent, looping, about 10–15 seconds, 1080p or lower, MP4 or WebM, ideally a few MB. Always add a poster image.
- Upload PDFs for reports. Make sure PDFs are accessible and the current version.

### 4.9 The "publish guard"

The system will refuse to **publish** content that still contains bracket placeholders (for example `[Confirm email]`), "TBD" or "lorem ipsum", and will tell you which field to fix. You can still save such content as a draft.

---

## 5. Roles: who can do what

| Role | Can do | Cannot do |
|---|---|---|
| **Administrator** | Everything, including users, settings, audit log | — |
| **Publisher** | Publish, unpublish, delete content; manage redirects; read enquiries and subscribers | Manage users and system settings |
| **Editor** | Create, edit, review, schedule | Publish (unless also Publisher) |
| **Contributor** | Create drafts; edit own drafts | Edit others' content; publish |
| **Journal editor** | Journal Settings, Editorial Board, journal pages | Other areas |
| **Analyst / data manager** | Indices, Index Releases, Impact Indicators, data fields on Publications | Pages, menus |

Reviewers for the journal work inside the journal's own system (OJS), not in this admin.

A typical flow: *Contributor drafts → Editor reviews and sets "In review" → Publisher sets "Approved" and publishes.*

---

## 6. Step-by-step: site-wide settings

### 6.1 Site Settings (contact details, logo, social, footer text)

**Admin → Site → Site Settings**

1. Upload the **logo** (and the version for dark backgrounds, used in the hero and footer).
2. Enter **official email, telephone, address and business hours**. Leave blank anything not confirmed; blank items are not displayed anywhere.
3. Paste the **map embed link** if you want a map on the contact page.
4. Add **social media links**.
5. Edit **footer text** and the **copyright** line (the current year updates automatically).
6. Choose the **default social-sharing image**.
7. **Save** (Publish if you see it).

### 6.2 Header & Menu (navigation)

**Admin → Site → Header & Menu**

- **Change a label or destination:** open the menu item, edit **Label** and the **Link**.
- **Reorder:** drag the item by its handle.
- **Add a top-level item:** *Add item*, give it a label and link (or leave the link empty if it only opens a dropdown).
- **Add a dropdown child:** open the parent, *Add child*, set label and link. Use no more than two levels.
- **Hide temporarily:** tick **Hidden**.
- **Remove:** use the item's menu (⋯) → **Remove**.
- The **Contact button** and **search icon** are edited in the same screen.

**Knowledge & Engagement** must contain: **SPM Journal**, **Paul Alaje Colloquium**, **SPM-Academy**, each linking to its own landing page.

### 6.3 Footer

**Admin → Site → Footer**: edit link columns, legal links (Privacy, Terms), the newsletter blurb and copyright, using the same add/reorder/remove controls.

### 6.4 Homepage

**Admin → Site → Homepage**

1. **Hero:** headline, supporting copy, primary and secondary buttons, **hero video** (upload a short, silent, looping MP4/WebM) and a **poster image** (shown while the video loads or if no video is set). Keep videos short and compressed (about 10–15 seconds, 1080p or lower, a few MB).
2. **Modules:** the sections below the hero (Who we are, Core services, Featured research & indices, Journal highlights, Projects, Latest insights, Partners, Impact, Testimonials, Contact strip, closing call to action).
   - **Reorder** by dragging; **hide** with the **Hidden** tick; **add** with *Add module*; **remove** from the item's menu.
   - Modules that pull from a list (projects, insights, partners, testimonials) fill themselves automatically and hide themselves if there is nothing to show.

### 6.5 Enquiry Routing

**Admin → Site → Enquiry Routing**: for each enquiry type (Consulting and advisory, Research collaboration, Training and capacity building, M&E, Journal and manuscript enquiries, Media, Partnership, Other) enter the email address(es) that should receive those enquiries. **Test after changing** (see 13.4).

### 6.6 Announcement Bar

**Admin → Site → Announcement Bar**: add a short message and link, with optional start and end dates (useful for calls for papers or event registration).

---

## 7. Step-by-step: pages and sections

### 7.1 Edit an existing page (About, Colloquium, Academy, Contact, etc.)

**Admin → Pages**

1. Search for the page and open it.
2. In the **Content** tab, find the **Layout** area. Each section is a block.
3. Click a block to expand it and edit the text, images, buttons.
4. Use **Live Preview** to check the result.
5. **Save Draft**, then **Publish**.

### 7.2 Create a brand-new page

1. **Pages → Create New.**
2. Enter **Title**. The web address (**slug**) is generated; edit it if needed (lowercase, hyphens only).
3. If the page belongs inside another (for example inside About), choose its **Parent** page so the address becomes `/about/your-page`.
4. Under **Layout**, click **Add block** and choose sections (see 7.3). Fill each one.
5. Open the **SEO** tab: set the page title and description (shown in Google results) and an optional sharing image.
6. **Publish.**
7. **Add it to the menu or footer** (6.2 / 6.3) if visitors should find it. New pages do not appear in the menu automatically.

### 7.3 The section (block) library

| Block | Use it for |
|---|---|
| **Hero** | Top banner for a page: headline, supporting text, buttons, image |
| **Rich Text** | Headings, paragraphs, lists, links, quotes |
| **Image + Text** | A picture beside text |
| **Card Grid** | Cards you write by hand: image, title, text, link |
| **Collection Feed** | An automatic list from a collection: services, insights, publications, projects, case studies, people, partners, testimonials, Colloquium editions, Academy programmes. Choose the collection, optional filters, sort and how many to show. |
| **Call To Action Band** | A strong invitation with a button |
| **Stats Strip** | Verified impact figures only (from Impact Indicators) |
| **Logo Strip** | Approved partner logos only |
| **Testimonials** | Approved quotes only |
| **FAQ** | Question-and-answer accordion |
| **Downloads List** | Files with type, size, date, version |
| **Timeline** | Dated milestones |
| **Video Embed** | A video with caption/transcript |
| **Tabs** | Switchable panels of content |
| **Contact Strip** | Email, phone, address and a button (empty fields hide) |
| **Index Spotlight** | Latest release of a chosen index |
| **Status Notice** | An editable "Forthcoming" message |
| **Form Block** | An enquiry, application or registration form |

Every block has a **Hidden** tick (switch it off without deleting) and a spacing option.

**Add / reorder / remove a section:** *Add block* to insert; drag the handle to reorder; ⋯ → *Remove* to delete.

### 7.4 Rich text tips

- Use **Heading 2** for section titles and **Heading 3** for sub-sections. Do not use **Heading 1** (the page title is already H1).
- Write link text that makes sense out of context ("Download the 2026 report", not "click here").
- Avoid pasting from Word with heavy formatting; paste as plain text and re-apply headings.

---

## 8. Step-by-step: services

**Admin → Services** (eight items: Economic research & analysis, Policy advisory, Development consulting, Public health, Environment & climate, Data & statistics, Capacity building, Monitoring & Evaluation).

**Edit a service:** open it and edit:

1. **Overview** and **Client challenges**
2. **SPM approach**
3. **Capabilities** (list) and **Typical deliverables** (list)
4. **Sectors served**
5. **FAQs** (add as many as useful)
6. **Related projects / publications** (select existing items)
7. **Enquiry button** (link)
8. **SEO** tab

**Add a new service line:** *Create New*, fill the same fields, and add it to the menu and to the homepage services section (which updates automatically if it is a Collection Feed).

> Do not promise outcomes or guarantee results in service descriptions. Public Health pages must not imply clinical services.

---

## 9. Step-by-step: research and SPM Economic Intelligence

### 9.1 Publications (reports, working papers, policy briefs)

**Admin → Research → Publications → Create New**

1. **Title** and **Type** (Report / Working paper / Policy brief / Other).
2. **Abstract** or summary, **Authors** (pick from People), **Series**, **Publication date**.
3. **Topic, Geography, Period covered, Keywords, Funder** (only if approved).
4. **Methodology note** and **Citation** text.
5. **File:** upload the PDF. The site shows file type, size and date. Fill **Version** and **Licence**.
6. **DOI:** only if one has actually been assigned.
7. **Peer reviewed?** Tick only for genuinely peer-reviewed outputs. Working papers and preliminary analysis are labelled as such automatically.
8. **Related items**, then **SEO**.
9. **Save Draft → Approval status → Publish.**

To **update** a report with a new version, edit the item, upload the new file, update **Version** and **date**, and publish. The old version stays in **Versions**.

### 9.2 Indices (EMI, ESI, IAI, FSI)

**Admin → Research → Indices**

Each index has a **profile** (who/what/how) and separate **releases** (results over time).

1. Open the index. **Full name** is required before the index can be published. Enter only the **approved** name.
2. Complete: purpose, what it measures, coverage, frequency, conceptual framework, indicator definitions, data sources, normalisation / weighting / aggregation, missing-data treatment, revision policy, limitations, citation, contact, and methodology document.
3. Publish.

### 9.3 Index releases

**Admin → Research → Index Releases → Create New**

1. Choose the **Index** and **Release period**, **Publication date**.
2. Enter the **headline value**, **unit** and a plain-language **interpretation**.
3. Add **Data points** (period, value, and whether it is *Observed*, *Estimate* or *Projection*). These draw the chart.
4. Fill **chart title, units, source and notes** (required for accessibility).
5. Upload **technical report** and, if approved, the **dataset**.
6. Add **methodology version** and any **revision note**.
7. **Publish.** The latest release automatically appears on the index page and in the homepage feature.

> Do not publish a score until the result has been approved by the Research lead.

### 9.4 The Research landing page and Funded projects

The Research landing page is a normal page (**Pages → Research**) using Collection Feed blocks. Funded projects are managed in **Track Record → Projects** (tick *Funded project* where offered).

---

## 10. Step-by-step: insights and the newsletter

### 10.1 Publish an insight

**Admin → Insights → Insights → Create New**

1. **Headline** and **Standfirst** (one or two sentence summary).
2. **Category** (one of the nine).
3. **Author(s)** from People. (If new, add them in **People** first; consent is required.)
4. **Hero image** with alt text and credit.
5. **Body** (rich text). Add charts or images with captions.
6. **Sources / references** for factual or data claims.
7. **Tags**, **Featured** (shows on the homepage/insight landing page), **Related items**.
8. **Opinion** tick for opinion pieces; the site adds "Opinion — not an official SPM position".
9. Dates: publish date (and updated date if revised).
10. **SEO** tab, then **Save Draft → Publish** (or **Schedule Publish**).

**Correct a published article:** edit, update the **updated date**, add a correction note in the body if the change is substantive, publish.

### 10.2 Insight categories

**Admin → Insights → Insight Categories**: rename, reorder, or add. Keep the approved nine unless SPM decides otherwise.

### 10.3 Newsletter

- Visitors sign up through the footer or newsletter page. They receive a **confirmation email**; only confirmed subscribers are active. Every email carries an **unsubscribe** link.
- **View subscribers:** **Forms → Newsletter Subscribers**. Status: *Pending*, *Confirmed*, *Unsubscribed*. Do not manually mark someone confirmed without their consent.
- **Export:** use the list's export option (administrators/publishers) to move subscribers to your email platform.
- **Email platform:** the system stores subscribers; connection to the chosen provider (e.g. Mailchimp or Brevo) is configured by an administrator (see `OPERATIONS.md`).

---

## 11. Step-by-step: track record

### 11.1 Projects

**Admin → Track Record → Projects → Create New**

1. **Title, Sector, Country/location, Period, Status** (Completed/Ongoing).
2. **SPM role**, **Summary**, **Objectives**, **Methods**, **Outputs**, **Outcomes**.
3. **Client / funder disclosure:** name them only if permission is recorded.
4. **Confidentiality:** *Public*, *Anonymised* (hides identifying details and shows a note), or *Hidden*.
5. **Evidence reference** (internal note pointing to proof/approval).
6. **Related publications**, **SEO**, then publish.

### 11.2 Case studies

**Track Record → Case Studies**: challenge, context, objectives, scope, methods, SPM role, activities, deliverables, outcomes, evidence, lessons and limitations, plus **client approval** tick. Link the related project.

### 11.3 Testimonials

**Track Record → Testimonials → Create New**: the **exact approved quote**, name, role, organisation, optional photo, then tick **Consent confirmed**, record **consent date** and a **review-by date**. Testimonials without consent never display, and expire from the site after the review date until renewed.

### 11.4 Partners

**Track Record → Partners → Create New**: name, logo, link, **relationship type** (Institutional partner, Research collaborator, Consortium member, Technical partner, Client, Funder, Event partner), scope, period, and **Permission confirmed**. Only permitted logos display. Use relationship labels accurately; a logo on a flyer is not a partnership.

### 11.5 Impact indicators

**Track Record → Impact Indicators**: label, value, **definition, period, source, calculation method, limitations**, type (Input/Activity/Output/Outcome/Estimated impact) and **Verified**. Only *Verified* indicators appear on the site. Do not claim causation unless an evaluation supports it.

> The old website numbers (e.g. total projects, years of experience) must not be reused until verified with evidence and entered here.

---

## 12. Step-by-step: Knowledge & Engagement

### 12.1 SPM Journal

The journal's submission, peer review and issue archive run on a **separate journal system (OJS)**. This website holds the information pages and links out to it.

**Journal Settings (Admin → Knowledge & Engagement → Journal Settings)**

1. **Status:** *Forthcoming* or *Live*. While *Forthcoming*, submit/reviewer/archive buttons are replaced by a "forthcoming" notice.
2. Fill **official title, publisher, frequency, language, access model, contact**.
3. **ISSN / eISSN:** enter only when formally assigned, then tick **Confirmed**. Otherwise leave blank.
4. Add the **OJS website, submission and reviewer-registration URLs**.
5. Save and publish.

**Journal pages (Admin → Pages → Journal…)**: About, Aims and scope, Author guidelines, Peer review, Ethics, Special issues, Reviewers. Edit them like any page (7.1). Policies must match actual practice and be approved by the Editor-in-Chief.

**Editorial Board (Admin → Knowledge & Engagement → Editorial Board)**: add each member (name, role, affiliation, country, expertise, photo), tick **Consent confirmed**, and set the display **order**. Do not add anyone without confirmed appointment and consent.

> Never publish indexing claims (Scopus, DOAJ, Web of Science, etc.), impact factor, acceptance rate or review turnaround without documents proving them.

### 12.2 Paul Alaje Colloquium

**Landing page:** *Pages → Colloquium* (introduction, objectives, themes, audience; use *Status Notice* while content is pending).

**Editions:** **Knowledge & Engagement → Colloquium Editions → Create New**

> The Colloquium and Academy sections are new and SPM has not yet confirmed their details, so these fields are a starting structure. Until content is approved the landing pages show a short "coming soon" notice. Use **Additional details** to capture anything the standard fields do not cover.

1. **Title/edition**, **Status** (*Upcoming* or *Past*), **Date(s)**, **Venue**, **Theme**.
2. **Programme / agenda** and **Speakers** (select from People; add speakers there first).
3. **Keynotes, papers, proceedings:** upload only where publication permission exists.
4. **Photos / videos** with captions, alt text and credits.
5. **Registration:** link or form, and contact route for partnerships/sponsorship.
6. **Additional details:** use this list to add any extra label-and-value information (for example *Dress code*, *Language*, *Partners*) without needing a developer.
7. Publish. When the event ends, change **Status** to *Past* and add outputs.

> Do not enter dates, speakers, sponsors, venues, attendance figures or outcomes that are not confirmed.

### 12.3 SPM-Academy

**Landing page:** *Pages → SPM-Academy* (purpose, target learners, relationship to SPM).

**Programmes:** **Knowledge & Engagement → Academy Programmes → Create New**

1. **Title, Category, Description, Learning objectives, Target audience, Entry requirements**.
2. **Delivery mode, Duration, Dates, Fees** (only if applicable).
3. **Trainers** (from People, with consent).
4. **Registration / application** link or form, and **Certificate arrangement** wording (do not claim accreditation unless confirmed).
5. **Additional details:** add any extra label-and-value information (for example *Prerequisites*, *Materials*).
6. **Status** (*Upcoming / Ongoing / Completed / Archived*). Publish.

---

## 13. Step-by-step: people, media, forms, redirects, users

### 13.1 People

**Admin → People → Create New**: name, title, biography, expertise, credentials, photo, links, and tick the **roles** they serve (Leadership, Author, Colloquium speaker, Academy trainer). **Consent to publish** must be ticked or they will not appear. Use for leadership team, article authors, speakers and trainers.

### 13.2 Media library

**Admin → Media**: upload, search, edit alt text, credit, caption. Deleting a file used elsewhere will leave a gap: check where it is used first (the item page lists usage if enabled).

### 13.3 Redirects

**Admin → Settings → Redirects → Create New**: *From* (old address, e.g. `/old-page`) → *To* (new page or URL). Use this whenever a page address changes, or to map old website addresses to new ones. Test the old address afterwards.

### 13.4 Forms and submissions

- **Admin → Forms → Forms:** edit field labels, required rules, confirmation messages. Keep the **consent** field on contact and newsletter forms.
- **Admin → Forms → Form Submissions:** read enquiries. Each shows the submitted data and date. These contain personal information: restrict access, and delete according to your retention policy.
- **Test after changes:** submit the form as a visitor, confirm the message appears **only after** success, and confirm the correct mailbox received it.

### 13.5 Users and roles (administrators)

**Admin → Settings → Users → Create New**: name, email, role(s). Remove access immediately when someone leaves (set their role to none or delete the user). Use strong, unique passwords.

### 13.6 Audit Log (administrators)

**Admin → Settings → Audit Log**: a read-only record of who created, changed, published, unpublished or deleted what, and when. Use it to investigate unexpected changes.

---

## 14. Editing, publishing, scheduling, restoring and deleting

| I want to… | Do this |
|---|---|
| **Create** something | Open its list → **Create New** → fill fields → **Save Draft** → **Publish** |
| **Edit** something live | Open it → change fields → **Live Preview** → **Publish** |
| **Reorder** sections/menu items | Drag using the handle on the left of the row |
| **Hide** a section/menu item without deleting | Tick **Hidden** → save → publish |
| **Schedule** | Arrow beside **Publish** → **Schedule Publish** → choose date/time |
| **Unpublish** | Open item → status control → **Unpublish** |
| **Restore an old version** | Open item → **Versions** → pick version → **Restore** → Publish |
| **Duplicate** | Open item → ⋯ menu → **Duplicate** (check slug and dates) |
| **Delete one item** | Open item → ⋯ menu → **Delete** → confirm |
| **Delete several** | In the list, tick the checkboxes → **Delete** |
| **Undo a delete** | If *Trash* is enabled: open **Trash** and restore. Otherwise contact an administrator (database restore). |

**Before deleting, ask:** Is anything linking to it? Would unpublishing be enough? Do I need a redirect?

---

## 15. Content integrity rules (read before publishing)

These protect SPM's credibility. The system enforces some; people must follow the rest.

1. **Verify, then publish.** Statistics, project counts, client names, logos, testimonials, partnerships, team titles and contact details need evidence and approval.
2. **No invented content.** Never add names, dates, venues, speakers, sponsors, fees, ISSNs, DOIs, indexing or accreditation that is not confirmed.
3. **Consent first.** People (including editorial board members), testimonials, photos and logos need recorded permission.
4. **Label correctly.** Peer-reviewed vs working paper vs commentary; observed vs estimated vs projected data; client vs partner vs funder.
5. **Opinion is not policy.** Tick *Opinion* on opinion pieces.
6. **Accessibility.** Alt text on images, captions or transcripts for video/audio, descriptive link text, headings in order, chart notes with units and source.
7. **Confidentiality.** Use *Anonymised* or *Hidden* for projects where the client has not approved disclosure.
8. **Review cadence.** Give every page/content type an owner and review date (at least annually).
9. **Privacy.** Treat form submissions and subscriber lists as personal data under applicable Nigerian and international rules.

---

## 16. Quick answers: "How do I…?"

| Question | Answer |
|---|---|
| Change a button's text or where it goes | Open the page/global that contains it → open the block or module → edit the **Link** field → Publish |
| Add a new item to the main menu | **Site → Header & Menu → Add item** |
| Add something to the Knowledge & Engagement dropdown | **Header & Menu → Knowledge & Engagement → Add child** |
| Change the homepage headline or video | **Site → Homepage → Hero** |
| Hide the testimonials section | **Homepage** (or the page) → the Testimonials block → tick **Hidden** |
| Add a new page with sections | **Pages → Create New → Add block…** then add to menu |
| Put a latest-news list on any page | Add a **Collection Feed** block → choose **Insights** |
| Change the email that receives enquiries | **Site → Enquiry Routing** |
| Update phone/address | **Site → Site Settings** |
| Publish a new report | **Research → Publications → Create New** |
| Release a new index result | **Research → Index Releases → Create New** |
| Add a new project to the portfolio | **Track Record → Projects → Create New** |
| Add a testimonial | **Track Record → Testimonials** (tick consent) |
| Announce an upcoming Colloquium | **Knowledge & Engagement → Colloquium Editions** (status *Upcoming*) |
| Open applications for an Academy course | **Knowledge & Engagement → Academy Programmes** (add registration link, status *Upcoming*) |
| Mark the journal as live | **Journal Settings → Status → Live** (only after OJS is operational) |
| Find who changed something | **Settings → Audit Log**, or the item's **Versions** tab |
| Redirect an old address | **Settings → Redirects** |
| Add a team member | **People → Create New** (tick consent) |
| Give a colleague access | **Settings → Users → Create New** (administrators) |

---

## 17. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| I published but the website still shows the old version | Wait about a minute and hard-refresh (Ctrl+F5). If it persists, re-publish; if still stale, tell an administrator (revalidation/cache). |
| I cannot see the **Publish** button | Your role cannot publish. Set Approval status to *In review* and ask a Publisher. |
| "Cannot publish: field contains placeholder text" | A field still has `[bracket text]`, "TBD" or similar. Complete it or remove it. |
| A section I added doesn't show | It may be **Hidden**, or it is an automatic list with nothing to show (e.g. no verified stats). |
| A testimonial/logo/person isn't appearing | Consent/permission box not ticked, or the review-by date has passed. |
| An index cannot be published | **Full name** is empty. Enter the approved name. |
| A new page is not in the menu | Add it in **Header & Menu** (pages are not added automatically). |
| An image looks blurry/cropped | Upload a larger original (at least the recommended width); adjust the focal point if offered. |
| A form says "sent" but nobody got an email | Check **Enquiry Routing**, then **Form Submissions** (the entry should exist). If it does, an administrator should check the email settings. |
| I deleted something by mistake | Check **Trash** (if enabled) or **Versions** of the parent. Otherwise contact an administrator to restore from backup. |
| A link goes to "page not found" | The target was unpublished/deleted or its address changed. Edit the link or add a redirect. |
| I forgot my password | **Forgot password** on the login page, or ask an administrator. |

---

## 18. Presenting the website: a 20-minute demo script

**Goal:** show that the site is credible, easy to navigate, and fully editable without a developer.

### Part A — The visitor experience (7 minutes)

1. **Homepage.** Point out the hero (video or poster), the clear calls to action, and the sections that follow the visitor's decisions: *who we are → services → research → journal → projects → insights → partners → contact*.
   - *Talking point:* "Every section here is a block the team can reorder, hide or replace."
2. **Navigation.** Open **Knowledge & Engagement** and show the three destinations. Use the keyboard (Tab/Enter/Esc) and then a phone-width view to show the mobile menu.
   - *Talking point:* "It is accessible by keyboard and touch, and meets our WCAG 2.2 AA target."
3. **Services.** Open one service page: overview, approach, deliverables, FAQs, enquiry button.
4. **Research and SPM Economic Intelligence.** Show the filters, an index page, the chart and its "view as table" toggle.
   - *Talking point:* "Every chart carries units, period and source, and separates observed data from estimates."
5. **Knowledge & Engagement.** Show the Journal page (and its status), the Colloquium and Academy landing pages.
   - *Talking point:* "Where content is pending, visitors see an honest 'forthcoming' notice, not a broken page."
6. **Search and contact.** Run a search; submit the contact form.

### Part B — The editor experience (10 minutes)

Log in at `/admin` as an Editor/Publisher and do these live:

1. **Change a button.** Open **Homepage → Hero**, change the primary button label and destination, **Publish**, refresh the site. *(1 min)*
2. **Edit the menu.** **Header & Menu**: add a dropdown child under Knowledge & Engagement, reorder it, then remove it. *(1.5 min)*
3. **Create a new page with sections.** **Pages → Create New** ("Partnership Opportunities"), add Rich Text, Image + Text and a CTA band, **Live Preview**, publish, add to the menu. *(3 min)*
4. **Publish an insight.** **Insights → Create New** with author, category and image; **Schedule Publish** to a time. *(2 min)*
5. **Add a testimonial with consent** and show it appearing only after the consent box is ticked. *(1 min)*
6. **Safety net.** Open **Versions**, compare, and **Restore**. Show the **Audit Log**. *(1.5 min)*

### Part C — Governance and close (3 minutes)

- Show **roles** (Contributor → Editor → Publisher) and the **Approval status** field.
- Show the **publish guard** refusing a field with placeholder text.
- Show the **content readiness** view: what SPM still needs to provide.
- Close with: *"The site is ready for SPM to run. What remains is approving content and supplying the verified materials listed on the readiness page."*

### Likely questions and good answers

| Question | Answer |
|---|---|
| "Can we add a page ourselves?" | Yes — Pages → Create New, add sections, then add it to the menu. No developer needed. |
| "Can we change colours or fonts?" | Brand colours and typography are fixed in the design system on purpose, so pages stay consistent. A developer changes them in one place if the brand changes. |
| "Can we stop a section showing?" | Yes — tick **Hidden** on the section. |
| "What if someone publishes something wrong?" | Restore a previous version in one click; the Audit Log shows who changed what. |
| "Is the journal submission on this site?" | The journal's submission and peer review run on a dedicated journal system; this site holds the information and links to it. |
| "Who can publish?" | Only Publishers and Administrators; Editors and Contributors draft and review. |
| "What about the statistics from the old site?" | They stay off the site until verified and entered as Verified indicators with evidence. |

---

## 19. Glossary

| Term | Meaning |
|---|---|
| **Admin panel** | The private area at `/admin` for managing content |
| **Block / section** | A building block of a page (hero, text, cards, etc.) |
| **Collection** | A list of similar items (Services, Insights, Projects…) |
| **Global** | A single site-wide record (Header, Footer, Site Settings…) |
| **Draft** | Saved but not public |
| **Publish / Unpublish** | Make visible / remove from public view |
| **Slug** | The last part of a web address (`/services/policy-advisory`) |
| **Live Preview** | Seeing your changes beside the form as you type |
| **Versions** | History of saved changes, with restore |
| **Approval status** | Internal label: Draft / In review / Approved |
| **Consent confirmed** | Tick showing permission is on record |
| **Redirect** | Automatic forward from an old address to a new one |
| **SEO** | Search engine settings: page title, description, sharing image |
| **Alt text** | Text description of an image for screen readers |
| **OJS** | Open Journal Systems: the dedicated journal platform |
| **Cloudinary** | The external service where uploaded images, videos and PDFs are stored |
| **EMI, ESI, IAI, FSI** | SPM Economic Intelligence indices (full names to be confirmed by SPM) |

---

*Document version 1.0 — prepared for SPM Professionals. Field and button names reflect the intended admin configuration; the build team updates this guide to match the final system at handover.*
