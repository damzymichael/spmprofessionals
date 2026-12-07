# SPM Professionals Website — Build Progress

## Current Phase: Phase 1 — Foundation (Starting)

### Completed Phases
- **Phase 0 — Recon & Plan:**
  - Read all specification documents in `/docs` (`ANTIGRAVITY_BUILD_PROMPT.md`, `SPM_Professionals_Website_Upgrade_PRD.md`, `SPM_Professionals_Full_Website_Content.md`, `SPM_Professionals_Page_Content_Map.md`, `SPM Professionals – Website Design Brief.md`, `color-palette.md`, `SPM_Website_Remaining_Work_Checklist.md`, `SPM_Website_Admin_Guide.md`).
  - Audited `/prototype` (20 HTML templates + video asset) and existing Next.js 16 + Payload 3.94.2 (`@payloadcms/db-mongodb`) codebase.
  - Created `docs/BUILD_PLAN.md`, `docs/ASSUMPTIONS.md`, `docs/CHECKLIST_TRACKER.md`, and `docs/BUILD_PROGRESS.md`.

### Pending Phases
- Phase 1: Foundation (tokens/theme, fonts, layout shell, `link` field, `media` + Cloudinary, `users` roles & RBAC, shared hooks & `audit-log`)
- Phase 2: Globals & Navigation
- Phase 3: Block Library, Pages & Homepage
- Phase 4: Services, People & About
- Phase 5: Research & Economic Intelligence
- Phase 6: Insights & Newsletter
- Phase 7: Track Record
- Phase 8: Knowledge & Engagement
- Phase 9: Contact, Forms, Search, SEO, Analytics, Redirects & Privacy
- Phase 10: Seed Script (`seed:spm`)
- Phase 11: QA & Hardening
- Phase 12: Documentation & Handover

### Known Issues / Environment Notes
- `task-54` baseline TypeScript check running.
- `npm.cmd` / `npx.cmd` used on Windows PowerShell due to execution policy on `.ps1` wrappers.
