# SPM Professionals – Website Design Brief

Prepared for the lead UX/UI designer. Based on the Website Content Master (v1.0) and the Website Upgrade PRD (v1.0), both dated 21 November 2026.

**How to read this brief.** Anything marked **\[Assumption\]** is a design recommendation or inference that the supplied material does not state. Anything marked **\[Question\]** needs an answer from SPM before high-fidelity design. Unmarked statements come from the content document or the PRD.

---

## 1. Project overview

**What the site is.** An upgrade of the SPM Professionals website from a general professional-services presence into an institutional platform. It must communicate consulting capability, show research authority, publish economic intelligence, host a scholarly journal (SPM-JARD) and document verifiable project impact.

**Positioning (proposed, not yet approved by SPM).** SPM Professionals is a multidisciplinary research, advisory and development organisation. Tagline: *Research. Intelligence. Policy. Impact.* Descriptor: *Economic research, policy advisory and development solutions.*

**Who it serves.** Governments and public institutions, development partners and NGOs, businesses and investors, researchers and academics, policy analysts and media, students and the general public.

**What it should achieve (PRD §3.1).**

- Strengthen SPM's reputation with public, private and development-sector decision-makers.
- Generate qualified enquiries.
- Increase discovery and use of research, reports and indices.
- Give SPM-JARD a professional digital home.
- Demonstrate experience through credible project records and case studies.

**Design thesis.** The PRD's closing recommendation says the main differentiator should be the quality and transparency of the research, indices, journal governance and documented impact, not simply a more modern look. The design should therefore feel *evidence-first*: calm, precise, authoritative, with data and publications given real prominence.

**Note on the hero.** The PRD describes the hero as a headline, short explanation and two calls to action, with an optional restrained visual or data-led graphic. This brief makes a looping background video the central hero element, as requested. Confirm with SPM that this is approved (see §9).

---

## 2. Audience and user needs

| Audience | What they need | Typical path (PRD §4) | Design implication |
| --- | --- | --- | --- |
| Government and public institutions | Policy evidence, fiscal and economic analysis, programme design, M&E | Home → Services / Research → capability or report → case study → enquiry | Clear service pages, visible credibility, easy enquiry |
| Development partners and NGOs | Research partners, implementation, evaluation, climate and public-health expertise | Home → About / Services → Track Record → Partnerships → enquiry | Evidence-led Track Record; clear distinction between partners, clients and supporters |
| Businesses and investors | Market intelligence, financial advisory, feasibility, valuation | Home → Services → service → case study → enquiry | Outcome-oriented service pages; scannable deliverables |
| Researchers and academics | Journal scope, guidelines, submissions, policies, articles | Journal → Aims and scope → Guidelines → Submit / Register as reviewer | Journal area that feels scholarly and standalone-credible |
| Policy analysts and media | Commentary, data stories, indices, reports, expert views | Insight / Research → article or index → author profile / contact | Strong editorial templates, citation and download tools, media contact route |
| Students and general public | Accessible explanations, data, learning resources, training | Home → Insights / Capacity building → resource → subscribe / enquire | Plain language, approachable data explainers |

**Core calls to action (PRD §4.1).** Discuss a project / Request a consultation; Explore our research; View the latest index; Download report; Read the latest insight; Submit a manuscript; Register as a reviewer; Subscribe to the SPM newsletter.

---

## 3. Brand and visual direction

### 3.1 What the supplied material tells us

- The PRD asks for a look that is **contemporary, analytical, credible and distinctly African**, without relying on generic corporate stock imagery.
- It asks for strong typographic hierarchy, generous white space, a restrained institutional palette with **one accent colour** for calls to action and data highlights, consistent cards and templates, and data-led visuals that explain rather than decorate.
- It requires real team, project, event and research imagery where permissions exist, and source notes and labels on every chart.
- The content document's voice is plain, professional English that explains acronyms on first use and avoids unsupported promotional claims.
- The PRD says to use SPM's approved brand colours and logo, and to create a brand guide first if none exists. **\[Question\]** Does a brand guide, logo or colour palette exist? Nothing was supplied.

### 3.2 Atmosphere

Think *institute*, not *agency*. Quiet confidence, plenty of space, content-led layouts, and motion used sparingly. The site should feel closer to a respected research institution than a flashy consultancy, while the hero video adds warmth and a sense of real-world activity.

### 3.3 Colour **\[Assumption\]**

Final colours must come from SPM's brand guide if one exists. Until then, explore this structure:

- **Primary ink:** a deep, desaturated navy or blue-green for text, headers and video overlays. It reads as analytical and institutional.
- **Neutrals:** warm off-white page background and two or three greys for cards and dividers.
- **One accent:** a warm, saturated hue (for example amber or terracotta) used only for primary buttons, key data highlights and links. This nods to the PRD's 'distinctly African' direction without using clichéd patterns.
- **Data palette:** a separate, colour-blind-safe set of 5–6 hues, tested for contrast. Never rely on colour alone to carry chart meaning (PRD §10.2).
- Define all colours as tokens, with light-mode values at launch. **\[Question\]** Is a dark mode wanted?

### 3.4 Typography **\[Assumption\]**

- A confident serif or semi-serif for headlines and editorial titles, paired with a highly legible sans-serif for body, UI and data labels. This pairing supports the 'research institution' feel.
- Define a scale for display, H1–H4, standfirst, body, caption, table text and chart labels. The PRD asks for a strong hierarchy and readable typography.
- Body text no smaller than 16px on mobile; comfortable line length (about 60–75 characters) on article and report pages.
- Choose typefaces with good coverage for numerals, tabular figures and diacritics, since data and names will be frequent.

### 3.5 Imagery

- Prefer **real** photography of SPM's team, events, field and project work, and research outputs, only where permission exists (PRD §10.1). Avoid generic boardroom stock.
- Where real photography is unavailable at launch, use typographic and data-led graphics instead of placeholder stock.
- Informative images need meaningful alt text; credits and captions follow the editorial rules in the content document.

### 3.6 Data visualisation

- Every chart needs a descriptive title, units, time period, source, notes and an accessible text alternative (PRD §8.3).
- Visually distinguish observed data, estimates, projections and illustrative values (for example solid versus dashed lines, labelled legends).
- Provide a table view alongside charts and a downloadable-dataset affordance where approved.

### 3.7 UI microcopy tone

Plain, direct, professional. Use the button labels supplied in the content document, for example 'Explore Our Services', 'Discover Our Research', 'Start a Conversation', 'Submit to SPM-JARD', 'Contact our team'.

### 3.8 Component library (reusable templates)

Build one design system with consistent templates for: service pages, research records, report pages, index pages, insight articles, project cards and case studies, journal articles and issues, team profiles, forms, and notices. The PRD requires consistent cards and templates across the site.

---

## 4. Information architecture

### 4.1 Primary navigation (seven items, fixed by SPM)

HOME · ABOUT · SERVICES · RESEARCH · JOURNAL · INSIGHT · TRACK RECORD. Keep dropdowns to two levels at most. Add a **persistent top-level Contact button**, which the PRD recommends. Global utilities: search, newsletter, social links.

### 4.2 Section purpose and priority

| Section | Purpose | Launch priority (PRD §16) |
| --- | --- | --- |
| Home | Say who SPM is, what it does, why it is credible and how to engage | P0 |
| About | Identity, credibility, leadership, accountability; Contact | P0 (leadership and partners P1) |
| Services | Eight specialist practices, one consistent template | P0 landing, P1 full pages |
| Research | Make outputs discoverable and citable; flagship SPM Economic Intelligence (EMI, ESI, IAI, FSI) | P0 landing and basic index profiles; P1 full library; P2 interactive dashboards |
| Journal | SPM-JARD portal for authors, reviewers, readers | P2 for full submission and review workflow; static information pages may come earlier |
| Insight | Accessible, authoritative commentary | P0 landing, P1 growth |
| Track Record | Evidence of experience | P0 landing, P1 portfolio and case studies |

### 4.3 How the pages relate

- **Services ↔ Track Record ↔ Research:** every service page links to related projects and publications; every project and report links back to the service line.
- **Research ↔ Insight:** data stories and commentary should point to the index or report behind them, and index pages should point to related insights.
- **Research ↔ Journal:** make the distinction between peer-reviewed journal content, working papers, commissioned reports and commentary visible through labels. The PRD calls this research integrity.
- **Every page ends in an action:** enquiry, download, subscribe or submit.

### 4.4 URL structure

Follow PRD §5.1. Pages the content document covers but the PRD does not name (Aims and scope, Peer review, Special issues, five Insight pages, six Track Record pages, privacy and cookies) need URLs confirmed. **\[Question\]**

---

## 5. Page-by-page guidance

For each page: layout, content hierarchy, primary action. Page copy is in the Website Content Master; the Page-to-Content Map matches each block to its page.

### 5.1 Home (`/`)

**Primary action:** Explore Our Services / Discover Our Research; secondary: Start a Conversation.

| Order | Module | Layout and hierarchy notes |
| --- | --- | --- |
| 1 | Hero with background video | Full-bleed. See §6. |
| 2 | Who we are | Short introduction in a narrow text column; 'Read more' to About. Optionally pair with a single real photograph. |
| 3 | Core services | Eight cards in a 4×2 grid (2×4 on tablet, single column on mobile). Each card: icon or simple graphic, title, one-line outcome. **\[Question\]** Card blurbs still need writing. |
| 4 | Featured research and indices | Highlight the latest approved index release: name, period, release date, methodology link. Do not show a score until approved. |
| 5 | Journal highlights | Current issue and latest articles only once confirmed; otherwise show a call-for-papers panel. |
| 6 | Projects | Three to four project cards: sector, dates, outcome summary. Client names only where approved. |
| 7 | Latest insights | Three to six article cards with category, title, author, date. |
| 8 | Evidence / impact | Verified metrics only. **Gap:** no copy exists; design a flexible stat strip that can be hidden until figures are verified. |
| 9 | Partners and testimonials | Logo row (approved only); testimonial slot with name, title, organisation. Hide if not approved. **Gap:** no homepage copy. |
| 10 | Closing call to action and contact strip | 'Start a Conversation' button, plus email and phone once confirmed. |

### 5.2 About

| Page | Layout | Hierarchy | Primary action |
| --- | --- | --- | --- |
| Who we are (`/about/`) | Editorial single column with a pull statement | Page heading, introductory statement, main body, how we work, closing | Contact SPM |
| Vision, mission and values (`/about/vision-mission-values/`) | Vision and mission as two large statements, then seven values as a card grid (Hard Work, Excellence, Leverage, Professionalism, Enthusiasm, Respect, Stewardship) | Vision → Mission → Values | Learn about services |
| Leadership (`/about/leadership/`) | Profile grid with headshot, name, title, short bio, expertise; detail view or modal | Introduction → profiles | Contact |
| Institutional partnerships (`/about/partners/`) | Intro, partnership approach, collaboration areas, then a directory using labels that distinguish formal partners from clients and collaborators | Approach → areas → directory | Discuss a partnership |
| Contact (`/contact/`) | Two-column: form on one side, details on the other | Intro → form → details and hours → routes for consulting, media and journal | Submit enquiry |

Contact form fields (content doc): name, email, organisation, telephone (optional), enquiry type, subject, message, consent. Show a clear confirmation message. **\[Question\]** Official email, phone, address, hours and map are all bracketed placeholders.

### 5.3 Services

- **Landing (`/services/`):** short introduction, then the eight service cards. Primary action: Request a consultation.
- **Eight service pages** use one template (PRD §6.3): overview; client challenges; SPM's approach; capabilities; typical outputs; sectors served; related projects and publications; FAQs; enquiry call to action. The services are Economic research & analysis, Policy advisory, Development consulting, Public health, Environment & climate, Data & statistics, Capacity building, and Monitoring & Evaluation.
- **Layout:** hero band with service title and one-line summary; two-column body with capabilities on one side and 'What we deliver' on the other; related content row; sticky or repeated enquiry button.
- **Constraint:** do not imply guaranteed outcomes. The PRD notes that clinical services must not be implied on the Public health page.

### 5.4 Research

| Page | Layout | Primary action |
| --- | --- | --- |
| Research landing (`/research/`) | Intro; featured SPM Economic Intelligence panel; latest reports; working papers and policy briefs; funded projects | Explore our research |
| SPM Economic Intelligence (`/research/economic-intelligence/`) | Flagship landing: purpose, approach, products, four index cards (EMI, ESI, IAI, FSI), publication schedule | View the latest index |
| Index pages (`/research/indices/emi/` and the other three) | Template: name and acronym, one-sentence purpose, latest headline result with chart and plain-language reading, coverage, framework, methodology, history, downloads, citation, data contact | Download report |
| Reports (`/research/reports/`) | Filterable library; report page with summary, key findings, methodology, download | Download report |
| Working papers and policy briefs (`/research/working-papers/`) | Same library pattern with series labels, version and date | Download |
| Funded projects (`/research/projects/`) | Project cards with status, geography, duration, outputs | View project |

**Research library filters:** topic, publication type, year, author, sector, keyword. Each record shows title, summary, authors, date, type, citation and download details.

**\[Question\]** Index acronym expansions, definitions and methodologies are unconfirmed. Design the index template generically, with no invented titles or scores.

### 5.5 Journal (SPM-JARD)

Give the journal a slightly more scholarly, quieter variant of the same design system so it reads as credible to academics.

| Page | Layout and key content | Primary action |
| --- | --- | --- |
| Journal landing (`/journal/`) | Journal title and overview; links to author and reviewer routes; current issue when confirmed | Submit a manuscript |
| About SPM-JARD | Overview and publication information (publisher, frequency, access model, etc.) | Submit |
| Editorial board | Role-grouped list with affiliations and expertise | – |
| Aims and scope | Aims, scope, article types, editorial fit | Submit |
| Author guidelines | Long-form, sticky in-page table of contents, submission checklist | Submit |
| Submit manuscript | Stepped flow: author account, metadata, files, declarations, confirmation, status | Submit |
| Peer review | Policy statement and process diagram | – |
| Ethics | Accordion by topic (authorship, originality, humans and animals, conflicts, corrections, complaints) | – |
| Current issue and archives | Issue cards, table of contents, article abstracts, PDF/HTML full text, citation metadata | Read issue |
| Special issues | Call-for-papers cards with dates and status | Submit |
| Reviewer registration | Short form: expertise, affiliation, keywords, availability, consent | Register as a reviewer |

**Constraints.** Do not display ISSN, DOI, impact factor, indexing status or review turnaround as fact until verified (PRD §6.5). Reserve flexible fields for these. **\[Question\]** The journal platform decision affects how much of this is native design versus a themed external system.

### 5.6 Insight

- **Landing (`/insight/`):** featured article, category chips (Economic insights, Policy perspectives, Expert opinions, Industry insights, Data stories, Special commentary, News & updates, Media & interviews), latest list, newsletter signup.
- **Article template:** headline, standfirst, author and date, category, hero image with credit, body, charts, sources, related content, share. Clearly label opinion as distinct from institutional research (PRD §6.6).
- **Category pages:** list with filters and an optional featured item.
- **Media and interviews:** supports video and audio embeds with captions or transcripts.
- **Newsletter:** signup with explicit consent, confirmation and archive.
- **Primary action:** Read the latest insight; Subscribe.

### 5.7 Track Record

- **Landing (`/track-record/`):** intro, our experience, impact snapshot (verified metrics only), featured projects and case studies.
- **Pages:** Our experience; Completed & ongoing projects (searchable cards); Research & publications; Economic intelligence; Client engagements; Partnerships & collaborations; Case studies; Testimonials; Our impact.
- **Project card:** title, sector, location, period, status, SPM role. Detail page adds scope, outputs and approved client disclosure.
- **Case study template:** challenge, context, SPM's role, method, outputs, outcome evidence, limitations.
- **Rules to design for:** confidential projects appear as anonymised case studies with a note that identifying details are withheld; logos are not shown as implied partnerships; testimonials need name, role and organisation; impact figures need a definition, period and source.
- **Primary action:** Discuss a project.

### 5.8 Global elements and utility pages

- **Header:** logo, seven nav items, search, Contact button.
- **Footer:** organisational description, links (About SPM, Services, Research, SPM-JARD, Insights, Track Record, Contact, Privacy Policy, Terms of Use), copyright, social links.
- **Search:** placeholder 'Search research, reports, insights, projects and pages…'; results show type, date and excerpt; designed no-results state.
- **404:** friendly message with navigation and homepage link.
- **Privacy, cookies and Terms:** plain long-form templates. **\[Question\]** Terms of Use has no copy.

---

## 6. Hero-section direction (central to the design)

### 6.1 Role of the video

The video is the first impression. It should show that SPM is *grounded in real contexts and evidence*, support the tagline *Research. Intelligence. Policy. Impact.*, and then step back so the headline and calls to action carry the message. It sets mood. It does not carry information on its own.

### 6.2 What the video should show **\[Assumption\]**

The supplied material does not say what footage exists, so these are recommended directions, in order of preference.

1. **Real footage of SPM's work**, where people have given consent: workshops, fieldwork, data collection, team collaboration, convenings. This best supports the PRD's call for real imagery.
2. **Abstract data-led motion** in brand colours: slowly evolving charts, maps or indicator lines. This supports 'Intelligence' and avoids stock clichés. It can be produced without needing footage permissions.
3. **A hybrid** that moves between human context and data overlays.

Optional creative idea: structure the loop as four soft visual beats, one for each tagline word (research, intelligence, policy, impact). The headline stays static and does not change with the footage.

**Avoid:** generic boardroom stock, handshake clichés, stereotyped imagery of Africa, any identifiable person without consent, footage that implies clients, partners or projects SPM cannot verify, and any depiction of clinical care (the PRD cautions against implying clinical services).

**\[Question\]** Is there existing footage, a budget for filming or motion graphics, and who owns usage rights?

### 6.3 Visual qualities

- **Slow and calm:** gentle camera movement or slow transitions; no fast cuts, shaking or flashing.
- **Low contrast and low detail** in the area behind the headline, so text stays legible.
- **Colour-graded to the brand palette:** a restrained, cool-leaning grade with the accent colour appearing sparingly. This helps the video look like part of the brand.
- **Seamless loop** of roughly 12–20 seconds so the join is not noticeable. **\[Assumption\]**
- **Composition:** keep subjects and motion toward the right or lower third; leave quiet space on the left for text (flip for right-to-left needs, if any).
- **No audio:** the video is decorative and silent.

### 6.4 Layering and layout

From back to front:

1. Video (full-bleed, cropped with `object-fit: cover`).
2. Overlay: a dark brand-ink gradient, strongest on the text side (for example about 75–85% opacity at the left fading to about 30–40% at the right), plus a light overall tint. Tune per final footage. **\[Assumption\]**
3. Text block, left-aligned in a narrow column.
4. Controls (pause/play) in a consistent corner.

Hero content, taken from the content document:

- **Headline:** Research. Intelligence. Policy. Impact.
- **Supporting copy:** 'SPM Professionals delivers evidence-based economic research, policy advisory and development solutions to support better decisions, stronger institutions and sustainable outcomes…' (shorten to one or two sentences for the hero).
- **Primary button:** Explore Our Services. **Secondary button:** Discover Our Research (PRD says CTAs link to enquiry and research). The header Contact button stays visible.

Height: about 80–100% of the viewport on desktop, leaving a hint of the next section so people know to scroll. On mobile, use content-driven height rather than forcing full screen.

### 6.5 Keeping text readable

- **Test against the worst frame.** Sample the brightest, busiest frames of the final video and check text contrast on each; do not judge from a single still.
- Target **4.5:1 or better** for the supporting copy and button text, and at least 3:1 for the large headline (WCAG AA), aiming higher where possible.
- Use light text on the dark overlay. Do not rely on text shadows as the main fix.
- Give buttons solid backgrounds (primary in the accent colour, secondary as a solid or high-contrast outline), not transparent text-only buttons.
- Keep copy short in the hero; put detail below it.
- Keep key text away from areas where the video's brightest or busiest elements appear.

### 6.6 Video technical guidance **\[Assumption\]**

- Autoplay, muted, looping, inline (`playsinline`), with a **poster image** set.
- Provide MP4 (H.264) and WebM versions; no audio track.
- Keep file size small (a suggested target is roughly 3–4 MB on desktop and under about 1.5 MB for any mobile version); the PRD sets performance as a launch requirement, with Core Web Vitals measured on mobile and desktop.
- Load the poster first so the hero appears instantly; start video after it is ready so it does not delay page rendering or cause layout shifts.
- Do not use a third-party embed player in the background.

### 6.7 Fallbacks

Show the **poster still** (an image with the same overlay and text) instead of video when:

- the visitor prefers reduced motion;
- the video cannot load, or autoplay is blocked;
- a data-saver setting or slow connection is detected;
- **on mobile / small screens**, where the still is the default. If performance testing shows a lighter looped version is acceptable, it may be offered, but the still must always be an available state. **\[Assumption\]**

The poster should be a strong, designed frame, not a blank colour, and it should work on its own as the hero image. Use the same overlay so text contrast is identical in both states. Prepare crops for desktop, tablet and portrait mobile.

### 6.8 Accessible video behaviour

- Provide a visible, keyboard-focusable **Pause/Play** control with a clear accessible name and state. Moving content that lasts more than five seconds needs a way to pause it (WCAG 2.2).
- Treat the video as decorative: hide it from assistive technology. Because it contains no audio or essential information, it needs no captions. If speech or meaningful on-screen text is ever added, it will need captions and a transcript.
- Honour `prefers-reduced-motion`: do not autoplay; show the poster and let the visitor choose to play.
- No flashing content; no motion that distracts from reading.
- Make sure focus order goes: header, headline, primary button, secondary button, pause control.

---

## 7. Interaction and functionality

Based on PRD §7 (FR-01 to FR-14).

- **Navigation:** accessible dropdowns with keyboard support; current page clearly identified; expandable mobile menu; no more than two levels.
- **Global search:** covers pages, insights, reports, working papers, journal articles and projects; results show type, date and excerpt.
- **Forms:** enquiry, newsletter, manuscript submission, reviewer registration. Visible labels, inline validation, clear success and error states, consent checkbox where required, spam protection.
- **Research library:** filters and sort controls (topic, type, year, author, sector, keyword); download buttons with file type and size; citation copy.
- **Index pages:** charts with a table toggle; latest release and history; downloadable report. Launch with static verified releases; design interactive dashboards as a later phase (PRD §15).
- **Journal:** stepped submission flow with progress and status tracking; reviewer account area; issue and article browsing.
- **Insight:** category filtering, related articles, share, newsletter.
- **Track Record:** searchable project cards with sector, region and status filters.
- **Buttons and cards:** consistent hover, focus and active states; the accent colour reserved for primary actions.
- **Animation:** subtle and purposeful: gentle fades or slide-ins on scroll, chart reveals. Respect reduced-motion settings and avoid intrusive effects.
- **Downloads:** accessible PDFs with metadata.

---

## 8. Responsive and accessibility considerations

**Responsive.** Design mobile-first (PRD §10.2) and review at least mobile (about 360–430px), tablet and desktop. No horizontal scrolling for standard content. Reflow card grids (4→2→1). Wide tables and charts scroll inside their own container or offer a table view. Touch targets large enough for fingers (about 44px).

**Accessibility.** Target **WCAG 2.2 AA** (PRD).

- Semantic headings and landmarks; visible focus states; keyboard-operable menus, filters, accordions and forms.
- Colour contrast: 4.5:1 for body text, 3:1 for large text and UI components, including text over the hero video.
- Never convey meaning by colour alone, especially in charts.
- Alt text for informative images; decorative images ignored by assistive technology.
- Captions and transcripts for any relevant video or audio (insight and interview content).
- Accessible PDFs and an HTML alternative for important reports where practical.
- Respect reduced-motion preferences; no auto-playing content without controls.

**Performance.** Optimise images, lazy-load below the fold, and keep the hero light, since the PRD requires performance targets and Core Web Vitals measurement.

---

## 9. Design priorities and open questions

### 9.1 Priorities, in order

1. **The hero video and its fallback:** settle the content, overlay and still-image state early, since everything else on the homepage depends on it.
2. **The design system and templates:** one system covering service, research, index, insight, journal and project pages.
3. **Credibility signals:** how authorship, dates, sources, methodology notes and verified evidence are displayed.
4. **Research and index experience:** library, filtering, chart standards and downloads.
5. **Clear enquiry pathways:** persistent Contact button and a well-designed form.
6. **Accessibility and performance** as built-in requirements, not final checks.
7. **Flexible modules** that can be hidden until content is verified (impact metrics, testimonials, partner logos, journal details, scores).

### 9.2 Open questions for SPM

| # | Question | Why it matters |
| --- | --- | --- |
| 1 | Is there an approved brand guide, logo, colours and typefaces? | Drives the entire visual direction |
| 2 | Is a video-led hero approved, given the PRD describes a restrained visual? | Confirms the central design decision |
| 3 | What video footage exists, or is there budget for filming or motion graphics? Who holds the rights and consents? | Determines the video approach |
| 4 | Which official domain will be retained? | PRD §15.1 asks SPM to reconcile this |
| 5 | Final full names, constructs and methodologies for EMI, ESI, IAI, FSI? | Index pages cannot be finalised without them |
| 6 | Is SPM-JARD already publishing? ISSN status, frequency, board, review model, platform? | Affects journal pages and whether a separate platform needs theming |
| 7 | Verified metrics, project records, testimonials and partner permissions? | Needed for homepage evidence and Track Record |
| 8 | Leadership names, titles, bios, photographs and consent? | Needed for the Leadership page |
| 9 | Official email, phone, office address, hours, social accounts and enquiry routing? | Contact page and footer |
| 10 | URLs for the extra Journal, Insight, Track Record, privacy, cookies and terms pages? | Needed to finish the sitemap |
| 11 | Is dark mode, multilingual support or right-to-left needed? | Not mentioned in the material |
| 12 | Terms of Use and privacy copy: who is supplying them? | Footer links exist but copy does not |
| 13 | Which CMS, hosting and journal system will be used? | PRD leaves these open, and they limit some interactions |

---

*This brief is a design recommendation. It does not state any brand fact, client, metric, partnership or credential that SPM has not supplied or approved.*
