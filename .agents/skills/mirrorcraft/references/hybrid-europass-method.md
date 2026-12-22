# Case Study: The Hybrid Europass Method (`Europass → OpenPass CV`)

This document captures the exact reverse-engineering and reconstruction pipeline used to clone Europass's 4 official CV templates and full 18-section editor into an open-source, 100% offline web app (**OpenPass CV**).

---

## 1. Why Pure Screenshot Cloning Fails for Web Apps

A web application like Europass is **not** a static landing page:
- Forms use Angular validation, dynamic arrays, and rich-text inputs.
- Templates (`cv-formal`, `cv-semi-formal`, `cv-3`, `cv-4`) are rendered dynamically on the server from a structured JSON schema and combined with multi-file CSS cascades (`base.css`, `colors.css`, `fonts.css`, `fonts-size.css`, `template.css`, `logo-all-page.css`).
- PDF generation runs server-side via headless HTML-to-PDF rendering using `Open Sans` at a `13.3px` (`10pt @ 96/72 DPI`) root scale.

Using `hybrid` mode solves this cleanly:
1. **Forensic CSS, Font & Schema Extraction** from the live app.
2. **Maintainable Client-Side Reconstruction** (Vanilla HTML/CSS/JS + IndexedDB + Client-side A4 Paginator + `html2canvas`/`jsPDF`).

---

## 2. Exact Extraction Steps

### Step A — Walk the Real Flow & Sniff Network APIs
Using Playwright:
1. Start at `Create your CV → Start from scratch → Standard CV builder`.
2. Intercept all JSON network responses (`page.on('response')`):
   - `GET api/eprofile/cv/names?isCompact=false` → reveals exact template IDs: `["cv-formal", "cv-semi-formal", "cv-3", "cv-4"]`.
   - `POST / PUT api/eprofile/cv` → reveals the exact canonical JSON schema (`personalInformation`, `workExperiences.solidWorkExperiences`, `educationTrainings`, `languageSkills`, `profileSkills`, `drivingLicence`, 11 additional standard sections, `customSections`, `preference.profileStructure`, and `template`).
3. Visit every one of the 17+ optional sections to verify required fields, character limits (`99`, `250`, `500`, `4000`, `10000`), and dropdown enums (`EQF level 1–8`, `learningMode`, CEFR `A1–C2`).

### Step B — Harvest Complete Template CSS & Fonts
1. Extract `<link rel="stylesheet">` URLs from the preview iframe for every template (`cv-formal`, `cv-semi-formal`, `cv-3`, `cv-4`).
2. Download all CSS layers in exact load order + `OpenSans-*.ttf` fonts + template preview thumbnails (`tpl-*.png`).
3. Capture Small / Medium / Large HTML renders to extract exact CSS custom properties:
   - Small: `0.8 / 0.9 / 1.0 / 1.4 rem`
   - Medium: `0.9 / 1.0 / 1.1 / 1.6 rem`
   - Large: `1.0 / 1.1 / 1.3 / 1.8 rem`
4. Extract exact color palette tokens (`none`, `dark-blue #004B80`, `light-blue #DCECF6`, `dark-green #3B9E80`, `light-green #CFF0E6`, `dark-purple #5F3772`, `light-purple #E9DAF0`).

### Step C — Diagnose & Fix Common Template & Pagination Bugs
During visual comparison against `tpl-*.png` originals:
1. **Header integration in `cv-formal`:** `About me` and piped `Contact details` belong *inside* the top tinted header band, not in separate white sections below.
2. **Sidebar column allocation in `cv-semi-formal`:** Never render the 6-column CEFR table inside the narrow `66.5mm` left sidebar (it clips!). Keep Personal + Contact in the sidebar and render Work/Education (with vertical accent timeline + dots) and horizontal 5-column Language rows in the main `143.5mm` column.
3. **Corner bracket framing in `cv-3`:** Use `.cv-page__decoration::before` and `::after` with `5.5mm` left/right/top/bottom borders (`height: 22mm`) so brackets wrap cleanly around page corners without shifting text flow.
4. **Two-column editorial alignment in `cv-4`:** Use a clean CSS Grid (`44mm` right-aligned left column for section titles and `[ date range ]` + `1fr` right column for entries) — never a full-height vertical rule slicing through the header.
5. **Eliminating Bottom Whitespace Gaps:** When an entry doesn't fit whole on the current A4 page, check if its header + subtitle + first split unit fits in the remaining space (`canSplitInCurrentRegion`). If so, split cleanly across pages by paragraph, list item, or metadata line instead of pushing the entire block and leaving a 6–10cm blank void!

---

## 3. Verification Matrix

Run automated Playwright checks across:
- `4 templates × 3 languages (EN/ES/PT)` = 12 combinations (`scrollHeight <= clientHeight + 1`, zero clipped regions).
- Full 18-section editor CRUD + reorder + photo upload + reload persistence.
- `html2canvas` + `jsPDF` binary export + `@media print` vector iframe.
- XSS injection & `javascript:` URL sanitization.
- `file://` startup + offline Service Worker reload + `0` external requests.
