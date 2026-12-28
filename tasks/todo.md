# Website Redesign (Editorial) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the React/Vite site with a single static, Karpathy-structured "Editorial" page (header → work timeline → light side-projects list) served by Vercel.

**Architecture:** Hand-written `public/index.html` + `public/style.css` + a tiny `public/main.js` (scroll fade, footer year). Vercel serves `public/` as-is with no build step. Content tests read the HTML and CSS as strings with Node's built-in test runner. Visual checks use Playwright screenshots at 1280px and 375px.

**Tech Stack:** HTML, CSS, vanilla JS, Google Fonts (Fraunces, Instrument Sans), `node --test` (Node 26, no npm dependencies), Vercel static hosting.

**Spec:** `docs/superpowers/specs/2026-12-28-website-redesign-design.md`. Exact copy for every section is in its "Content" part; use it verbatim.

## Global Constraints

- Colours (CSS custom properties in `:root`): `--paper: #f6f1e9`, `--ink: #1a1714` (headings), `--text: #2a2622` (body), `--accent: #b4441f`, `--rule: #d8cfc3`, `--muted`: the darkest-needed tone of `#8a8077` that reaches ≥ 4.5:1 contrast on `--paper`.
- Fonts: headings `'Fraunces', Georgia, serif`; body `'Instrument Sans', system-ui, sans-serif`.
- Headline, verbatim: `I grow e-commerce businesses people trust, and build small AI tools on weekends.`
- Header links, in order: LinkedIn `https://www.linkedin.com/in/raunaq-kapoor/` · GitHub `https://github.com/raunaq-kapoor` · Instagram `https://www.instagram.com/raunaqkapoor_/` · Newsletter `https://raunaq-newsletter.beehiiv.com/` · Résumé `/RaunaqKapoor_resume.pdf` (accent colour).
- Canonical site URL (for og tags): `https://raunaqkapoor.vercel.app/`
- No `href="#"` anywhere. No GSAP, 21st.dev, Phosphor, React, Tailwind or npm runtime dependencies.
- Copy must not read as AI-written: no "bridge the gap", "passionate", "leveraging", em-dash chains.

## Review Focus

1. **Phone width (375px):** the header stacks and centres, and there's no horizontal scroll. Pinned by the Playwright check in Task 5.
2. **JS fails or is blocked:** all content is still visible. The hide-before-fade rule applies only under `.js`, a class `main.js` adds. Pinned by a test in Task 5.
3. **The user prefers reduced motion:** no fade or transform happens. Pinned by a test in Task 5.
4. **Web fonts fail to load:** the page falls back to Georgia and the system sans font, not Times or Arial. Pinned by a test in Task 5.
5. **A LinkedIn share or recruiter click:** the og tags use absolute URLs, the résumé file exists at the linked path, and external links open in a new tab with `rel="noopener"`. Pinned by tests in Tasks 2 and 6.

---

### Task 1: Preserve the May work and branch

**Files:** none created. Git state only.

- [ ] **Step 1:** On `main`, create and switch to `wip/may-2026`. Commit all current uncommitted changes (`package-lock.json`, `public/RaunaqKapoor_resume.pdf`, `src/App.css`, `src/App.tsx`) with message `wip: May 2026 edits (Instagram, projects, new résumé)`.
- [ ] **Step 2:** Switch back to `main` and create `redesign` from it. Bring over the new résumé: `git checkout wip/may-2026 -- public/RaunaqKapoor_resume.pdf`.
- [ ] **Step 3:** Commit the résumé, `docs/superpowers/specs/2026-12-28-website-redesign-design.md` and `tasks/todo.md` with message `docs: redesign spec and plan; update résumé`.
- [ ] **Step 4: Verify.** Run `git log --oneline -2 wip/may-2026 redesign` and `git status`.
  Expected: both branches show the new commits, and the tree is clean.

### Task 2: Static skeleton, test harness and header

**Files:**
- Delete: `src/`, `index.html` (root), `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `package-lock.json`, `public/vite.svg`, `README.md` (the Vite template text)
- Create: `public/index.html`, `public/style.css` (empty `:root` tokens only, for now), `tests/helpers.mjs`, `tests/header.test.mjs`
- Modify: `package.json` (replace with name, `"private": true`, `"type": "module"`, and scripts `test: node --test tests/` and `dev: python3 -m http.server 8000 -d public`; no dependencies), `vercel.json` (`{"framework": null, "buildCommand": "", "outputDirectory": "public"}`), `.gitignore` (add `.superpowers/`)

**Interfaces:**
- Produces: `tests/helpers.mjs` exports `html(): string` (contents of `public/index.html`), `css(): string` (contents of `public/style.css`), `links(): Array<{href: string, text: string, attrs: string}>` (every `<a>` in the HTML, parsed with a regex). Sections in the HTML use the ids `#top` (header), `#work`, `#built`, and a `<footer>`.

- [ ] **Step 1: Write `tests/header.test.mjs`.** It should check that:
  - `<title>` is `Raunaq Kapoor`
  - the `h1` is `Raunaq Kapoor`
  - the headline from Global Constraints appears verbatim
  - all five header links exist, with the exact hrefs, in the stated order
  - `img[src="profile.jpg"]` has a non-empty `alt`
  - `public/RaunaqKapoor_resume.pdf` and `public/profile.jpg` exist (`fs.existsSync`)
  - no link has `href="#"`
  - every link whose href starts with `http` has `target="_blank"` and `rel` containing `noopener`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL, because `public/index.html` doesn't exist.
- [ ] **Step 3:** Do the deletions and modifications listed above. Write `public/index.html` with the head (charset, viewport, title, Google Fonts `<link>` for Fraunces opsz 400/600 + italic 400 and Instrument Sans 400/500/600, `style.css`, `main.js` with `defer`) and the `#top` header only, following spec "Look → Header".
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: static skeleton and header`.

### Task 3: Work timeline

**Files:**
- Modify: `public/index.html` (add `<section id="work">`)
- Create: `tests/work.test.mjs`

**Interfaces:**
- Produces: each entry is `<article class="entry">` with children `.when`, `.mark` (initial), `h3` (organisation · role), `p` (sentence), and an optional `ul.outcomes > li`. Task 5 styles these class names.

- [ ] **Step 1: Write `tests/work.test.mjs`.** It should check that:
  - there are exactly 5 `class="entry"` elements, in the order eBay, University of Notre Dame, Amazon, Mu Sigma, Manipal Institute of Technology
  - the date strings `2023 – now`, `2021 – 2023`, `2018 – 2021`, `2015 – 2018`, `2011 – 2015` are present
  - every outcome line from spec "Content" is present verbatim, without its leading `→ ` (7 strings: 3 eBay, 2 Amazon, 2 Mu Sigma)
  - the eBay sentence contains `$2B+ luxury, fashion and collectibles`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL on the entry count.
- [ ] **Step 3:** Add the `#work` section, with the heading `Work` and the five entries using the spec copy verbatim. Draw the `→` with CSS (`li::before`), not in the text.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: work timeline`.

### Task 4: Side projects and footer

**Files:**
- Modify: `public/index.html` (add `<section id="built">` and `<footer>`)
- Create: `tests/built.test.mjs`

**Interfaces:**
- Produces: `ul.projects > li` rows, each with `h3`, `p`, and either an `a.go` (with `↗`) or `span.status` (`In progress`). The footer contains `<span id="year">2026</span>`, which `main.js` updates (Task 5).

- [ ] **Step 1: Write `tests/built.test.mjs`.** It should check that:
  - the heading is `Things I've built`
  - there are exactly 3 project rows: Nail the Ale (`https://raunaq-kapoor.github.io/nail-the-ale/`), FPL Brief (`https://raunaq-kapoor.github.io/fpl-brief/`), and Equity AI, which has `In progress` and no link
  - there's no `<img>` inside `#built`
  - the footer has `id="year"` plus links to the Newsletter and the résumé
  - neither `Privacy` nor `Built with` appears anywhere in the HTML
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Add the section and footer using the spec copy.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: side projects list and footer`.

### Task 5: Editorial styles, responsive layout and motion

**Files:**
- Modify: `public/style.css`
- Create: `public/main.js`, `tests/style.test.mjs`

**Interfaces:**
- Consumes: the class names and ids from Tasks 2–4.
- Produces: `main.js` adds the class `js` to `<html>`, uses an `IntersectionObserver` to add `.in` to `.reveal` elements (the header block, each `.entry` and each project row; add the `reveal` class in the HTML), and sets `#year` to the current year.

- [ ] **Step 1: Write `tests/style.test.mjs`.** It should check that:
  - all six `:root` tokens exist with the Global Constraints values (`--muted` is exempt from an exact value)
  - a WCAG contrast function (relative luminance, sRGB) gives ≥ 4.5 for both `--muted` on `--paper` and `--accent` on `--paper`
  - the font stacks contain `'Fraunces', Georgia, serif` and `'Instrument Sans', system-ui, sans-serif`
  - every rule that sets `opacity: 0` on `.reveal` is prefixed with `.js` (regex on the selector)
  - a `@media (prefers-reduced-motion: reduce)` block exists and sets the `.reveal` transition to none and opacity to 1
  - a `@media (max-width: 700px)` block exists
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Write the styles, matching mockup A and spec "Look". Page max-width is about 780px. The header is a 2-column grid (168px round photo + text). The timeline row is `110px 28px 1fr`, with the line and dot drawn as pseudo-elements. The fade is opacity 0 → 1 plus translateY 8px → 0 over 500ms. Under 700px the header stacks and centres, and the timeline row becomes `70px 24px 1fr`. Write `main.js` per the Interfaces block.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5: Visual check.** Run `npm run dev`. With Playwright, open `http://localhost:8000` at 1280×800 and at 375×812. Scroll to the bottom and take full-page screenshots. Evaluate `document.documentElement.scrollWidth <= innerWidth` at 375px. Expected: `true`, the layout matches mockup A, and everything is visible after scrolling. Show both screenshots to Raunaq.
- [ ] **Step 6:** Commit: `feat: editorial styles, responsive layout, scroll fade`.

### Task 6: Meta, favicon and social preview

**Files:**
- Modify: `public/index.html` (head)
- Create: `public/favicon.svg`, `public/og.png` (1200×630), `tests/meta.test.mjs`

- [ ] **Step 1: Write `tests/meta.test.mjs`.** It should check that:
  - `meta name="description"` is present and under 160 characters
  - `og:title`, `og:description`, `og:url` (`https://raunaqkapoor.vercel.app/`) and `og:image` (`https://raunaqkapoor.vercel.app/og.png`) are present and absolute
  - `twitter:card` is `summary_large_image`
  - `link rel="icon"` points to `favicon.svg`, and `favicon.svg` and `og.png` both exist
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Make `favicon.svg`: the letters "RK" in `--ink` on `--paper`, using `font-family="Georgia, serif"` (SVG favicons can't load web fonts). Make `og.png` by screenshotting a throwaway 1200×630 HTML card with Playwright: paper background, name in Fraunces and the headline in italic. Don't commit the throwaway HTML. Description: `Raunaq Kapoor: product leader growing e-commerce businesses people trust. Work at eBay, Amazon and Mu Sigma, plus small AI tools.`
- [ ] **Step 4:** Run `npm test`. Expected: PASS (all test files).
- [ ] **Step 5:** Commit: `feat: meta tags, favicon, social preview image`.

### Task 7: Preview deploy

- [ ] **Step 1:** **Ask Raunaq before pushing** (this publishes the branch to GitHub). Then `git push -u origin redesign`.
- [ ] **Step 2:** Wait for the Vercel preview deployment on the branch. Get its URL with `gh api repos/raunaq-kapoor/raunaqkapoor-website/deployments`. Open it at 375px and 1280px and confirm it matches the local screenshots. Run `curl -sI <preview>/RaunaqKapoor_resume.pdf`; expect `200`.
- [ ] **Step 3:** Send Raunaq the preview URL. Merging to `main` (which goes live) happens only on Raunaq's say-so.

## Review

_(filled in after execution)_
