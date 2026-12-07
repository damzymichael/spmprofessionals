# Content & Decisions Still Needed From SPM Professionals

> Generated from `SPM_Website_Remaining_Work_Checklist.md` §15. Until SPM supplies and approves each item below, the website either hides the empty module or displays an editable `Status Notice`.

| # | Item Needed from SPM | Admin Panel Location | Current Public Site Behaviour |
|---|---|---|---|
| 1 | Official email, telephone, office address, business hours, map embed URL & brand logos | **Site → Site Settings** | Empty contact fields are hidden; default logo fallback used |
| 2 | Verified Leadership profiles (names, titles, bios, credentials, photos, written consent) | **People → People** (`Consent to Publish`) | Empty grid hidden; neutral notice shown on `/about/leadership` |
| 3 | Approved Partner/Client/Funder names, logos, relationship types & written permissions | **Track Record → Partners** (`Permission Confirmed`) | Partner strip auto-hides when 0 consented partners exist |
| 4 | Verified Project records & Case Studies (dates, roles, outputs, outcomes, confidentiality level) | **Track Record → Projects / Case Studies** | Project/Case Study feeds auto-hide when empty |
| 5 | Full names, constructs, methodologies, indicators & releases for **EMI, ESI, IAI, FSI** | **Research → Indices / Index Releases** | Indices remain Draft (`fullName` required to publish); `/research/indices/*` shows Forthcoming notice |
| 6 | **SPM-JARD** operational status, official title, ISSN/eISSN (if assigned), Editorial Board & OJS URLs | **Knowledge & Engagement → Journal Settings / Editorial Board** | `Status = Forthcoming` displays Forthcoming notice instead of live submit/archive links |
| 7 | **Paul Alaje Colloquium** purpose, editions, dates, venues, speakers, registration & permissions | **Pages → Paul Alaje Colloquium** & **Knowledge & Engagement → Colloquium Editions** | Displays editable `Status Notice` ("Information for this section will be published soon."); empty editions list hidden |
| 8 | **SPM-Academy** mandate, programmes, trainers, delivery modes, fees & certificate wording | **Pages → SPM-Academy** & **Knowledge & Engagement → Academy Programmes** | Displays editable `Status Notice` ("Information for this section will be published soon."); empty programmes list hidden |
| 9 | Approved Testimonials (exact quote, attribution, consent date, review-by date) | **Track Record → Testimonials** (`Consent Confirmed`) | Testimonials strip auto-hides when 0 consented testimonials exist |
| 10 | Verified Impact Indicators (definitions, periods, sources, methods, limitations) | **Track Record → Impact Indicators** (`Verified`) | Stats strip auto-hides when 0 verified indicators exist |
| 11 | Enquiry Routing recipient mailboxes per enquiry type | **Site → Enquiry Routing** | Falls back to `defaultRecipients` / `SMTP_FROM` |
| 12 | Legal-reviewed Privacy Policy, Cookie Notice & Terms of Use copy | **Pages → Privacy Notice / Cookie Notice / Terms of Use** | Displays editable `Status Notice` awaiting legal review |
| 13 | Selected Newsletter platform (`mailchimp`/`brevo`) & Analytics ID (`GA4`/`Plausible`) | Hosting environment variables (`.env`) | Store-only newsletter DB storage; analytics inactive until env vars set |
