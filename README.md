# FolioCV

**Your experience, beautifully presented.**

FolioCV is a private, multilingual curriculum vitae editor that runs entirely in the browser. It takes inspiration from widely used European CV conventions and turns them into an original, focused writing experience with a clear visual identity of its own.

No account. No tracking. No server-side document processing. Your CV stays on your device.

## Highlights

- **Complete CV editor** — personal details, work experience, education, language proficiency, skills, certifications, projects, publications, awards, memberships, volunteering, recommendations, and custom sections.
- **English, Spanish, and Portuguese** — the interface and every CV template switch language dynamically, including section headings, date ranges, proficiency tables, page numbering, and closing statements.
- **Four original document designs** — Classic, Sidebar, Modern, and Timeline, with seven colour options and three text sizes.
- **Real-time A4 preview** — every editing and design change is reflected immediately in the document.
- **Flexible finishing options** — optional FolioCV branding on the first page or every page, page numbers, photograph, closing statement, and signature.
- **Local document library** — create, open, rename, duplicate, search, import, export, and delete CVs.
- **Offline PDF export** — download a high-resolution PDF or use the browser's print dialog for a vector/text-selectable alternative.
- **Private by design** — documents are stored locally with IndexedDB, with a localStorage fallback. There are no runtime API calls, analytics, cookies, or remote fonts.
- **Responsive and accessible** — keyboard-friendly controls, semantic forms, visible focus states, and layouts for desktop, tablet, and mobile.

## Technology

FolioCV is intentionally build-free and easy to host:

- Semantic **HTML5**
- Original **CSS3** application and document themes
- **Vanilla JavaScript** using classic scripts, compatible with `file://`
- **IndexedDB** and **localStorage** for persistence
- **html2canvas** and **jsPDF**, vendored locally, for direct PDF generation
- **Service Worker** for offline reuse when hosted over HTTPS
- **GitHub Actions** for GitHub Pages deployment

The application does not require Node.js, npm, a framework, a database server, or a compilation step.

## Use locally

### Option 1 — Open the file

Open `index.html` in a modern browser. All scripts, styles, icons, and PDF libraries are local, so FolioCV also works from `file://`.

### Option 2 — Serve the folder

From the directory containing `index.html`, run either:

```bash
python -m http.server 8080
```

or:

```bash
npx serve .
```

Then open `http://localhost:8080`.

> A local server or GitHub Pages enables the Service Worker. Direct PDF export, local persistence, editing, and printing do not depend on it.

## Create a CV

1. Select **New CV**, or choose **Load sample** to explore the editor with fictional content.
2. Complete the sections in **Edit**. Add, remove, and reorder entries as needed.
3. Open **Design** to select a language, template, colour, text size, branding, page numbers, and closing statement.
4. Review the A4 preview in real time.
5. Choose **Download PDF**, or **Print / vector PDF** for a text-selectable document.
6. Use **Export JSON** to create a portable backup. It can be imported later from the Library.

Changes are saved automatically on the current device. Export JSON backups if you plan to clear browser storage or move to another device.

## Deploy to GitHub Pages

This folder is ready to be the root of [AugustoAscencio/FolioCV](https://github.com/AugustoAscencio/FolioCV).

1. Copy the **contents** of this folder—including `.github/` and `.nojekyll`—into the root of that repository.
2. Push to the default branch.
3. In **Settings → Pages**, choose **GitHub Actions** as the source.
4. The included workflow, `.github/workflows/deploy.yml`, publishes the static application on every push to `main`.

All asset and script paths are relative, so the site works both at a custom domain and at:

```text
https://augustoascencio.github.io/FolioCV/
```

## Project structure

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── assets/                       # Original FolioCV identity and icons
├── js/
│   ├── vendor/                   # Locally vendored PDF libraries and licences
│   ├── app.js                    # Routing, Library, Design, and application state
│   ├── cv-renderer.js            # A4 templates, localisation, and pagination
│   ├── editor.js                 # Section forms and editing interactions
│   ├── i18n.js                   # English, Spanish, and Portuguese dictionaries
│   ├── model.js                  # CV schema, sample data, and validation
│   ├── pdf.js                    # Offline PDF and print export
│   └── store.js                  # IndexedDB/localStorage persistence
├── styles/
│   ├── app.css                   # Responsive application interface
│   └── cv-templates.css          # Original document themes and print rules
├── .nojekyll
├── index.html
├── manifest.webmanifest
├── sw.js
└── README.md
```

## Privacy and data

FolioCV has no backend and does not transmit CV content. Imported files, photographs, and signatures are processed locally. Browser storage is origin-specific: a `file://` document, a localhost server, and a GitHub Pages deployment each have their own separate library.

## Acknowledgements

FolioCV is an independent project with its own name, visual identity, icons, and document themes. Its layouts are original interpretations of familiar European curriculum vitae conventions.

html2canvas and jsPDF are distributed under their respective open-source licences, included in `js/vendor/`.
