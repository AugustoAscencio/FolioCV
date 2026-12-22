# Universal Website Inspection & Extraction Guide

Use this checklist before writing code for any target website.

## 1. Visual & Viewport Audit
Capture screenshots across:
- Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`)
- Initial fold, mid-scroll, bottom-scroll (triggers lazy images and scroll reveals)
- Interactive states: open dropdowns/menus, active tabs, accordions, hover states, modals, empty/error states

## 2. Design Tokens to Extract
- **Palette:** page background, surface, elevated surface, primary/secondary text, muted text, borders, brand primary/accent, focus rings, semantic states.
- **Typography:** font families (`document.fonts`), weights actually loaded, root `font-size`, heading/body scale, line-height, letter-spacing.
- **Layout & Geometry:** `max-width` containers, CSS Grid/Flexbox columns, sticky/fixed header heights and `z-index`, border radii, box shadows.
- **Media & Vectors:** `<img>` (`currentSrc`), CSS `background-image`, inline `<svg>` (`viewBox` + defs), `<video>` posters/sources, Lottie JSONs.

## 3. In-Page Browser Diagnostic Snippet
Run inside Playwright `page.evaluate(...)` to inspect stack, fonts, and CSS variables:

```javascript
(() => {
  const rootCS = getComputedStyle(document.documentElement);
  const bodyCS = getComputedStyle(document.body);
  const cssVars = {};
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (rule.selectorText === ':root' && rule.style) {
          for (const prop of rule.style) {
            if (prop.startsWith('--')) cssVars[prop] = rule.style.getPropertyValue(prop).trim();
          }
        }
      }
    } catch {}
  }
  return {
    framework: {
      next: !!window.__NEXT_DATA__,
      nuxt: !!window.__NUXT__,
      angular: !!document.querySelector('[ng-version]'),
      framer: document.querySelectorAll('[data-framer-name]').length > 0,
      gsap: typeof window.gsap !== 'undefined'
    },
    typography: {
      rootFontSize: rootCS.fontSize,
      bodyFontFamily: bodyCS.fontFamily,
      bodyFontSize: bodyCS.fontSize,
      fontsLoaded: [...document.fonts].map(f => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }))
    },
    cssVars
  };
})();
```

## 4. Handling Cross-Origin Stylesheets & Assets
If `sheet.cssRules` throws `SecurityError` due to CORS:
1. Collect all `<link rel="stylesheet">` `href` URLs.
2. Fetch them via Playwright `context.request.get(href)` or Node `fetch()` with the same `User-Agent`/`Referer`.
3. Parse `@font-face` `src: url(...)` and `background-image: url(...)` relative to the stylesheet's URL, download those binaries locally, and rewrite the CSS URLs to relative paths (`../fonts/...`, `../images/...`).
