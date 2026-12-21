# Design Studio 16 — Redesign Handover & Verification Report

## 1. Repository & Branch State

- **Active Development Branch:** `rebuild/clean-slate`
- **Archival Branch (Original Site):** `archive/pre-redesign-2026-12-22` (commit `d38a26908d4dcb1044cf6393817c283d975a922d`)
- **Production Branch (`main`):** Untouched at `d38a26908d4dcb1044cf6393817c283d975a922d`
- **Media Library Integrity:** All 395 preserved media files (`380` images + `15` videos, `839,216,036` bytes) remain in their original paths under `assets/` and match their original SHA-256 checksums in `PROJECT_ASSET_INDEX.json`.

---

## 2. Technical Architecture

- **Framework:** Next.js `16.5.3` (App Router), React `19.2.5`, TypeScript `6.0.3`, Tailwind CSS `4.2.2`.
- **Routes Implemented:**
  - `/` — 10-section conversion-led homepage
  - `/studio` — Studio philosophy, Principal Architect (`ARCHITECT - ABHIJIT MADHAO GAULKAR`), working process
  - `/services` — 6 verified services with scope lists and project category links
  - `/projects` — Interactive category-filtered portfolio explorer (`39` `ds16` folders + `33` preserved legacy archive folders)
  - `/projects/[slug]` — 72 statically generated project detail pages with complete uncropped image & video galleries
  - `/ongoing-projects` — Verified active commissions (`Under Construction`, `Under Sanction`, `Under Designing`)
  - `/contact` — Enquiry form, verified Nagpur office details, WhatsApp, CRM Client Portal (`https://crm.designstudio16.co.in`), and embedded map
  - `/api/enquiry` — Server-side validated enquiry endpoint with honeypot spam check, rate limiting, persistent `.enquiries/enquiries.ndjson` log, and optional `ENQUIRY_WEBHOOK_URL` forwarding
  - `/assets/[...path]` — Streams original media files directly from `assets/` with HTTP `Range` support for video and immutable cache headers
  - `/sitemap.xml` & `/robots.txt` — Dynamic SEO discovery across all routes and 72 project pages

---

## 3. Content Gap & Verification Report

Per project accuracy rules, no unverified statistics, testimonials, descriptions, or project mappings were fabricated. The following items require owner confirmation before publication:

1. **Studio Metrics & Testimonials:** Removed legacy unverified counts (`50+`, `100+`, `10+`) and placeholder testimonials. Supply verified project counts, client testimonials, and team member profiles/photos if desired.
2. **Studio Interior / Team Photography:** Only `assets/images/team/abhijit-gaulkar.png` is present in `assets/images/team/`. Additional studio workspace and team photographs are not yet in the repository.
3. **Ambiguous `ds16` Project Identifiers:**
   - `2.2` (`cover-2.2-babasaheb-ambedkar-bhavan.jpg`) shares identical SHA-256 with `project-tiles/1.3-babasaheb-ambedkar-bhavan.jpg`.
   - `11.3` exists as a folder in `ds16/11.3/`, while legacy metadata assigned `11.3` to `Dr. Atul Borkar Residence` (`11.2`).
   - `12.1` had duplicate entries in legacy JS (`Nimbhorkar Interior` and `Vibour Gujarati`) with mismatched cover paths.
   - `12.8` (`cover-12.8-kriims-hospital.jpg`) shares identical SHA-256 with `project-tiles/7.1-kriims-hospital.jpg`.
4. **Missing `ds16` Sequence IDs:** Category `10` (Layout Development) has no local folder; sub-IDs `9.3`, `11.11`, `12.3`, `12.5`, `12.6`, `12.9` have no local image folders.
5. **Legacy Project Folders:** `33` folders directly under `assets/images/projects/` (outside `ds16/`) are preserved as independent archive collections under `/projects/legacy-<folder-id>` pending 1:1 mapping confirmation.
6. **Enquiry Webhook / Email Delivery:** Configure `ENQUIRY_WEBHOOK_URL` in production environment variables to forward `/api/enquiry` submissions to your CRM/email relay (submissions are also logged locally in `.enquiries/enquiries.ndjson`).

---

## 4. Evidence-Based Design Decisions

| Decision | Reference | Date / Standard | Application |
|---|---|---|---|
| Native scrolling, no scroll-jacking, predictable sticky header | Nielsen Norman Group (Scrolling & Navigation) | Ongoing usability guidance | Sticky 76px header, native browser scroll, clear active-route indicator |
| Zero-cropping uncropped `<img>` with intrinsic `width`/`height` | MDN (`<img>`, `object-fit: contain`) & Google `web.dev` (CLS) | Current Web Standards / Core Web Vitals | `.ds16-media-img { width: 100%; height: auto; object-fit: contain; }` with intrinsic dimensions from `PROJECT_ASSET_INDEX.json` |
| High-contrast light palette, keyboard focus rings, `prefers-reduced-motion` | W3C WCAG 2.2 AA | W3C Recommendation | `#0B0B0D` on `#F4F1EB`/`#FFFFFF`, visible `#DF6A34` focus outlines, skip-to-content link, reduced-motion media query |

---

## 5. Deployment Instructions (When Owner-Authorized)

1. Set environment variable `ENQUIRY_WEBHOOK_URL` (optional) on the target Node.js host.
2. Install dependencies and build:
   ```bash
   npm ci
   npm run build
   ```
3. Start the production server:
   ```bash
   npm run start
   ```
4. Serve behind Nginx/reverse proxy with HTTPS. Do not merge `rebuild/clean-slate` into `main` or deploy without explicit owner approval.
