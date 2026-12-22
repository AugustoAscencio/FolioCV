---
name: mirrorcraft
description: >
  Universal forensic, hybrid, and component-based website cloning skill for AI agents.
  Combines pixel-faithful DOM/CSS/font/asset extraction (including authenticated SPAs,
  Framer/GSAP motion, and A4 print/PDF templates) with maintainable offline logic
  reconstruction and automated Playwright visual QA. Use when cloning, replicating,
  reverse-engineering, or building an offline open-source equivalent of any website.
user-invocable: true
---

# MirrorCraft — Universal Web Cloning & Reverse-Engineering Skill

> **Battle-tested on complex web applications** (including multi-template SPAs like Europass → [OpenPass CV](https://github.com/AugustoAscencio/FolioCV)).

MirrorCraft extracts **live browser truth** (hydrated DOM, full CSS cascade, `@font-face` fonts, SVG sprites, network API schemas, motion configs, and visual screenshots) before writing a single line of target code, then verifies the clone with automated Playwright bounding-box, responsive, security, and offline audits.

---

## Phase 0: Contract & Mode Selection

Choose **one explicit cloning contract** before extraction:

| Mode | Best For | What Is Preserved | What Is Rebuilt |
|------|----------|-------------------|-----------------|
| `forensic` | Exact 1:1 visual clones, landing pages, Framer/Webflow sites | Original DOM hierarchy, class names, CSS cascade, `@font-face`, assets | URLs rewritten locally; trackers/cookies removed; minimal replay shim |
| `hybrid` | **Complex interactive web apps** (e.g., Europass, editors, generators, SaaS tools) | Exact CSS design tokens, typography, print/A4 rules, template layouts, JSON data schemas | Clean maintainable client-side JS/UI, IndexedDB offline persistence, PDF/print export, open-source branding |
| `rebuild` | Clean framework ports (Next.js, Vue, Svelte, Tailwind) | Design tokens, layout geometry, interaction triggers, content JSON | Semantic components (`Hero`, `Pricing`, etc.) with props and clean stylesheets |

**Rule:** Never mix `forensic` CSS cascade stripping with `rebuild` class renaming if the user asked for pixel-identical templates. For web apps with server-rendered templates (like Europass), **`hybrid` is the gold standard**.

---

## Phase 1: Live Browser Recon & Deep Extraction (DOM + Network First)

> **Core rule:** Extract live DOM, CSS stylesheets, and network payloads FIRST; use screenshots for visual grounding and QA.

### 1.1 Automated Extraction Run
Run `scripts/extract-site.mjs` (Playwright) against the target URL(s) to capture:
1. `docs/source/raw.html` and `docs/source/hydrated-dom.html` (after network idle + animation settle).
2. `docs/source/styles.css` — every accessible `CSSRule` from `document.styleSheets` in exact cascade order (`@font-face`, `@media`, `@page`, `@keyframes`, CSS variables, pseudo-elements), plus downloaded cross-origin stylesheets.
3. `docs/source/assets.json` & local `public/` downloads — `<img>` (`currentSrc`), computed `background-image: url(...)`, `<video>`, `<svg>` sprites, favicons, and actual font binaries (`.woff2`, `.ttf`).
4. `docs/source/network-api.json` — intercepted `fetch`/XHR JSON endpoints, request payloads, and response schemas (critical for SPAs like Angular/React/Next.js).
5. `docs/design-references/` — full-page and section screenshots at `1440×900` (desktop), `768×1024` (tablet), and `390×844` (mobile), plus interactive states (hover, open menus, tabs, modals, scrolled states).

### 1.2 Dynamic / Authenticated / Multi-Template Flows
When the target has multi-step builders, templates, or login walls:
- Walk every category/tab/template in a real Playwright browser session while recording network JSONs and DOM mutations.
- If the site serves template stylesheets dynamically (e.g., `/static/cv/cv-formal/css/main.css`), download **every template's full CSS directory** (`base/`, `layout/`, `colors.css`, `fonts-size.css`) and reference PDF/HTML outputs at Small/Medium/Large sizes.
- **Privacy rule:** Never commit personal account data or real user documents. Replace all sample records with fictional dummy data.

---

## Phase 2: CSS Cascade, Fonts & Asset Forensics

1. **Preserve stylesheet order:** Keep `:root` tokens, base typography (`1rem` root DPI ratio, e.g., `13.3px` for 72→96 DPI A4 print fidelity), layout rules, and theme modifiers (`.color-*`, `.font-size-*`) in exact specificity order.
2. **Bundle local fonts:** Download actual `.woff2` / `.ttf` files locally with `@font-face` (`font-display: swap`). Never substitute Arial/Segoe UI when the source uses `Open Sans` or `Inter`, because line wrapping and page breaks will drift.
3. **Replace icon fonts safely:** If the source relies on proprietary icon fonts (`FontAwesome` / `Glyphter`) that fail offline or inside `html2canvas` PDF rasterization, extract their exact glyphs as crisp inline `<svg>` paths inheriting `currentColor`.
4. **Fix common template traps:**
   - **Sidebar overflow:** Never force wide 6-column tables inside narrow `<70mm` sidebars; place them in the main column or use responsive row grids matching the source template.
   - **Corner/frame borders:** Reproduce L-shaped page brackets or bottom bars using dedicated `.cv-page__decoration` pseudo-elements so content flow never collides with frames.
   - **Whitespace & pagination gaps:** Never set blind `break-inside: avoid` on huge multi-paragraph entries; allow smart splitting by paragraph/list-item while keeping headings with their first line (`break-after: avoid`).

---

## Phase 3: Reconstruction & Maintainable Architecture

### For `forensic` mode:
- Keep original DOM hierarchy, class names, `data-*` attributes, and ARIA attributes.
- Rewrite asset URLs to local paths, strip analytics/cookie banners, and replay JS-toggled classes via a minimal `forensic-runtime.js`.

### For `hybrid` mode (Offline Web Apps):
- **Shared DOM for Preview & Export:** Render the exact same DOM structure for live preview, `html2canvas`+`jsPDF` offline PDF export, and `@media print` vector PDF.
- **Local Persistence:** Map captured server REST endpoints (`POST /cv`, `PUT /cv/{id}`, `GET /library`) to IndexedDB with automatic `localStorage` and in-memory fallback (so `file://` and incognito mode never crash).
- **Security & Sanitization:** Escape all text nodes and sanitize any rich-text HTML (`<script>`, `<iframe>`, `javascript:` URLs, external `<img>` trackers stripped).
- **Zero-dependency / Offline Ready:** Bundle all vendor scripts and fonts locally; add a `Service Worker` + `manifest.webmanifest` for offline PWA usage.

### For `rebuild` mode:
- Extract spacing/color/typography tokens into `theme.css` / `theme.ts`.
- Separate content into typed `content.json` props; build modular components per `docs/research/components/*.spec.md`.

---

## Phase 4: Automated Playwright Visual, Functional & Offline QA

Before calling any clone complete, run `scripts/visual-qa.mjs` (and app-specific tests) and verify **all** gates pass:

1. **Zero Clipping & Zero Overflow:** Every A4/section container passes `scrollHeight <= clientHeight + 1` and `document.documentElement.scrollWidth <= window.innerWidth + 1` at `1440px`, `768px`, and `390px`.
2. **Multi-State & Multi-Language Sweep:** Verify every template × theme × language combination renders cleanly with no untranslated keys.
3. **Visual Screenshot Inspection:** Visually compare rendered screenshots side-by-side against `docs/design-references/` originals (layout geometry, header bands, margins, whitespace balance, font weights, colors).
4. **Sanitization & Security:** Inject XSS payloads (`<img src=x onerror=...>`, `javascript:...`) into test inputs and assert `0` executed scripts or unsafe links.
5. **Offline & `file://` Audit:** Assert `0` external runtime HTTP requests and `0` console/page errors when loaded via `http://`, `file://`, and offline Service Worker mode.

---

## Included References & Scripts

- `references/inspection-guide.md` — Browser console & Playwright extraction recipes (CSS, assets, motion, breakpoints).
- `references/hybrid-europass-method.md` — Step-by-step case study of cloning Europass into OpenPass CV.
- `references/visual-qa-and-pagination.md` — Automated visual diff, A4 pagination rules, and offline QA checklist.
- `scripts/extract-site.mjs` — Universal Playwright extractor (HTML, CSS cascade, assets, network JSON, screenshots).
- `scripts/visual-qa.mjs` — Universal Playwright visual/overflow/network/console QA verifier.
