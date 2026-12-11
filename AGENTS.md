# AGENTS.md

## Repository type

Documentation site for InfraMind. The implementation lives in the sibling repo `../inframind-core`; this repo documents its design and build status for the research supervisor. Build tooling: Vite + React 18 (`npm run dev`, `npm run build` → `dist/`), multi-page: `index.html` (landing page at `/`) and `system-design/index.html` (docs at `/system-design/`, the landing page's "Docs" tab). No tests.

## What's here

- **`src/landing/`** — product landing page laid out after infisical.com (hero with fanned card stack, product blocks, security request-path animation, integrations, open source, quickstart, roadmap, FAQ, CTA; `Landing.jsx` sections, `parts.jsx` shared pieces incl. the linked-nodes logo, `landing.css` tokens with light/dark). White page, hairline rules, mono section labels, square corners, neon-yellow highlights, grainy gradient panels; every product window is labelled example data. Shares the `theme` localStorage key with the docs.
- **Deploy** — GitHub Pages via `.github/workflows/deploy.yml` (on push to `main`: `npm ci`, `npm run build`, publish `dist/`). `public/CNAME` holds the custom domain `inframind.asf.run`; `public/docs/index.html` redirects `/docs/` → `/system-design/` (`public/_redirects` does the same on Netlify only)
- **`src/`** (outside `landing/`) — React docs site:
  - `App.jsx` — layout: top bar, sticky left sidebar + one reading column, scroll-tracked active link
  - `components/Navbar.jsx` — `TopBar` (linked-nodes logo, Home, GitHub, Light/Dark icon toggle that sets `data-theme` on `<html>`, saved in localStorage; `index.html` applies the saved theme before first paint) and the default sidebar (section links with status squares, colour key; a scrolling strip under 900px)
  - `index.css` — styled like the landing page (white page, hairline rules, mono labels, square corners, yellow highlights): colour tokens on `:root` with dark-mode overrides, soft status colours (built / changed / blocked / planned / third-party), all breakpoints
  - `components/ui.jsx` — shared primitives: `Section` (mono label with green tick, title, summary), `Hl` (yellow highlight), `Pill`, `PlanBuilt` table, `Table`, `Details` (folded), `Flow` (status-coloured, animated SVG box diagram: draw-in on scroll, packets on live edges, hover focus; `'todo'` as an edge's third element marks a built-but-unwired link), `OriginalFigure`, `Bullets`
  - `components/` — one file per section: Hero (overview), Decide (needs supervisor decision), Architecture, Testbed, Ingestion, Detection, Correlation, RCA, Alerting (explainer + alerting + storage), Evaluation, Packaging, Decisions, TechStack, Glossary, Navbar
- **`public/assets/`** — original design PNGs (copied from `docs/assets/`), shown inside "Details" as "Original design"; referenced with absolute `/assets/...` paths so they resolve under `/system-design/`
- **`docs/`** — original PRD v1.1 PDF and the old pre-development static site (`index.html`), kept for reference
- **`.puku/`** — Cline project knowledge store. Do not modify (git-ignored)

## Writing rules

- Every section follows the same pattern: one-line summary with status pills → `Flow` diagram → `PlanBuilt` table → `Details` for depth. Keep the main view short.
- Write in plain, simple language: one short sentence per summary, plain diagram labels, one short line per `PlanBuilt` row, no file paths in the main view, 2–4 bullets in `Details`.
- The "Plan" column is PRD v1.1 unless labelled otherwise; note where the July 2026 proposal or a decision in `infraMind/docs/decision-tree.md` changed it.
- Only state facts that are in the `infraMind` repo. Final results exist (scored once, 7 Dec 2026) in `inframind-core/evaluation/results/final/`: label them "final test"; label dev-split numbers "tuning scenarios". Never round or restate a number that is not in that folder.
- Use the status vocabulary consistently: `built`, `changed`, `partial`, `blocked`, `planned`, `external`.
- Colours only through CSS tokens so dark mode keeps working.
- Diagram motion is CSS only and must stay off under `prefers-reduced-motion`.
