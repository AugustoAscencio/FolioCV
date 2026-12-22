# Visual QA, Pagination & Offline Verification Guide

## 1. Visual Fidelity Thresholds
| Mode | Diff / Inspection Standard | Action |
|------|---------------------------|--------|
| `forensic` | `≤ 0.5%` pixel diff or exact layout parity | Fix missing fonts, CSS cascade order, or asset crops first |
| `hybrid` | Zero clipping, matching geometry/palette/typography | Compare rendered templates side-by-side with source captures |
| `rebuild` | `≤ 3%` structural/visual drift | Refine mismatched spacing, font weights, or responsive breaks |

## 2. Smart A4 / Print Pagination Rules
To prevent large blank spaces at the bottom of pages:
1. **Never keep giant entries atomic:** Only mark `break-after: avoid` on section titles and entry headers (`h2`, `h3`, `.entry__header`).
2. **Split by sub-units:** Mark `.rich-text`, `.meta-list`, and `.link-list` as splittable containers (`data-cv-split`).
3. **Probe before breaking:** Before pushing an entire entry to Page N+1, test if `header + subtitle + first split unit` fits in the remaining height of Page N. If it fits, split gracefully across pages; if not, move the entry cleanly so no orphan header remains at the bottom of Page N.
4. **Shared DOM:** Render preview, `html2canvas` PDF, and `@media print` iframe from the exact same DOM generator to eliminate preview-vs-PDF discrepancies.

## 3. Automated QA Checklist (`scripts/visual-qa.mjs`)
- [ ] **Zero horizontal overflow:** `document.documentElement.scrollWidth <= window.innerWidth + 1` at `1440px`, `768px`, `390px`.
- [ ] **Zero region clipping:** Every `[data-cv-region]` child's `getBoundingClientRect().bottom <= region.bottom + 1`.
- [ ] **Zero runtime errors:** `pageerror` and `console.error` arrays are empty.
- [ ] **Zero unauthorized network calls:** No requests to third-party CDNs, Google Fonts, or analytics at runtime.
- [ ] **Local & Offline startup:** App loads and persists data under both `file://` and offline Service Worker mode.
