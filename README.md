# OpenPass CV

**Free, Open-Source, Offline-First Europass-Compatible CV Studio**

[![License: MIT](https://img.shields.io/badge/License-MIT-0e47cb.svg)](LICENSE)
[![Offline Ready](https://img.shields.io/badge/Offline-100%25%20Client--Side-0f766e.svg)](#privacy-and-architecture)
[![Cloned With](https://img.shields.io/badge/Built%20With-MirrorCraft%20Skill-6c3088.svg)](https://github.com/AugustoAscencio/Skill-Cloner-webs-)

> **OpenPass CV** (formerly *FolioCV*) is an independent open-source curriculum vitae studio inspired by the official **Europass** visual identity and palette. It gives anyone a **faster, simpler, account-free** way to create Europass-faithful A4 CVs—running **100% locally in your browser** with zero tracking, zero login walls, and zero server uploads.

---

## Visual Showcase

### Studio Library & Quick-Start Templates
![OpenPass CV Library Studio](docs/images/library-studio.png)

### Real-Time Split-Pane Editor & Formatting Toolbar
![OpenPass CV Editor Workspace](docs/images/editor-workspace.png)

### Design Customisation Studio
![OpenPass CV Design Studio](docs/images/design-studio.png)

### All 4 Official Europass Layouts (Pixel-Faithful A4)
![OpenPass CV 4 Europass Templates Showcase](docs/images/templates-showcase.png)

---

## Why OpenPass CV?

| Feature | Official Europass Online | **OpenPass CV (Open Source)** |
|---|---|---|
| **Account / EU Login** | Required for library & saving | **None** — instant start, zero registration |
| **Privacy & Storage** | Cloud / server-processed | **100% on-device** (`IndexedDB` + `localStorage` fallback) |
| **4 Official Templates** | `cv-formal`, `cv-semi-formal`, `cv-3`, `cv-4` | **Identical 4 layouts**, 7 color palettes, 3 font sizes |
| **Smart A4 Pagination** | Server-side | **Shared live DOM + PDF + Print**, splits paragraphs cleanly with zero giant bottom gaps |
| **Offline & `file://`** | Online only | **Works offline** (Service Worker + local fonts + vendored PDF libs) |
| **JSON Compatibility** | Proprietary / Europass JSON | **Import & export portable JSON** (including Europass schema compatibility) |
| **Languages** | Multilingual UI | **English, Español, Português** (UI + CV headings, CEFR tables, dates) |

---

## Included Templates & Customisation

1. **Formal (`cv-formal`)** — Classic tinted top header band with inline contact details and *About me*, bulleted section headings, piped employer metadata, and striped CEFR language table.
2. **Sidebar (`cv-semi-formal`)** — Left profile & vector-icon contact sidebar paired with a main timeline column (vertical accent line + dots) and overflow-safe 5-column language grids.
3. **Modern (`cv-3`)** — Signature corner-bracket page frame, clean icon contact header, bold italic subtitles, and two-column language skill cards.
4. **Editorial (`cv-4`)** — Clean two-column grid with right-aligned section headings and bracketed `[ date ranges ]` alongside crisp hairline dividers.

**Customisation options:**
- **7 Colour Themes:** Default Gray, Dark Blue (`#004B80`), Light Blue (`#DCECF6`), Dark Green (`#3B9E80`), Light Green (`#CFF0E6`), Dark Purple (`#5F3772`), Light Purple (`#E9DAF0`)
- **3 Typography Sizes:** Small, Medium, Large (powered by locally bundled **Open Sans** & **Inter** fonts)
- **Finishing Controls:** Profile photograph, footer badge (`First page`, `Every page`, `None`), page numbers (`Page 1 / N`), closing statement, and handwritten signature upload
- **Dual PDF Export:** Direct offline high-res **Download PDF** (`html2canvas` + `jsPDF`) and **Print / Vector PDF** (text-selectable browser print)
- **JSON / AI Studio (Mass CV Production):**
  - **Download JSON format (`openpass-cv-format-{lang}.json`):** Clean schema + valid template/color/enum guide with zero base64 bloat, ready to feed to any AI agent to generate tailored CV variations.
  - **Export JSON without images:** Strip `profilePicture` & `signature` for lightweight AI prompts, or export full backups with images.
  - **Keep Photo on Import:** Save a master profile photo and toggle **"Keep / apply saved photo on JSON import (regardless of JSON image)"** so batch-imported JSONs (with or without images) automatically preserve your photo.

---

## How It Was Built — MirrorCraft Web-Cloning Method

The Europass templates, CSS design tokens, typography scales, and JSON data schema were reverse-engineered and reconstructed using our custom open-source agent skill:

👉 **[MirrorCraft — Universal Forensic & Hybrid Web-Cloning Skill](https://github.com/AugustoAscencio/Skill-Cloner-webs-)**

This repository also ships a ready-to-use copy of the skill directly in [`.agents/skills/mirrorcraft/`](.agents/skills/mirrorcraft/SKILL.md) alongside its [Hybrid Europass Method](.agents/skills/mirrorcraft/references/hybrid-europass-method.md), so AI coding agents can replicate this exact workflow on any website.

---

## Quick Start

### Option 1 — Live Web / GitHub Pages
Open the deployed GitHub Pages site (`https://augustoascencio.github.io/OpenPass-CV/`).

### Option 2 — Local Server
```bash
git clone https://github.com/AugustoAscencio/OpenPass-CV.git
cd OpenPass-CV
python -m http.server 8080
```
Open `http://localhost:8080`.

### Option 3 — Zero-Server (`file://`)
Simply open `index.html` in Chrome, Edge, or Firefox. All fonts (`Inter`, `Open Sans`), SVG icons, and PDF vendor libraries (`html2canvas`, `jsPDF`) are bundled locally.

---

## Project Structure

```text
.
├── .agents/skills/mirrorcraft/    # Embedded MirrorCraft web-cloner skill & references
├── .github/workflows/deploy.yml   # GitHub Pages automated static deployment
├── assets/
│   ├── fonts/                     # Locally bundled InterVariable & OpenSans fonts
│   ├── openpass-mark.svg          # OpenPass CV vector emblem
│   └── openpass-logo.svg          # OpenPass CV wordmark
├── docs/images/                   # README showcase screenshots
├── js/
│   ├── vendor/                    # Vendored html2canvas & jsPDF + MIT licenses
│   ├── app.js                     # Studio controller, Library, Design panel, routing
│   ├── cv-renderer.js             # 4 Europass A4 templates & smart paginator
│   ├── editor.js                  # 18-section editor + rich-text toolbar + validation
│   ├── i18n.js                    # EN / ES / PT translations & date formatters
│   ├── model.js                   # Europass-compatible schema, sample CV & normalizer
│   ├── pdf.js                     # Offline raster & vector print PDF exporter
│   └── store.js                   # IndexedDB + localStorage + memory fallback
├── styles/
│   ├── app.css                    # Europass-inspired open-source studio UI
│   └── cv-templates.css           # Pixel-faithful A4 Europass template stylesheets
├── index.html
├── manifest.webmanifest
├── sw.js                          # Offline Service Worker cache
├── LICENSE                        # MIT License
└── THIRD_PARTY_NOTICES.md
```

---

## Privacy & Open-Source Notice

OpenPass CV is an **independent, open-source (MIT) project** and is not affiliated with or endorsed by the European Union or official Europass portal. All data—CV entries, photos, signatures, and backups—stays strictly on your device.
