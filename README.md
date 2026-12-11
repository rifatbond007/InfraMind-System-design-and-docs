# InfraMind — System Design & Documentation

[![Netlify Status](https://api.netlify.com/api/v1/badges/ded5410f-f87e-43db-91e1-5a3c32134354/deploy-status)](https://app.netlify.com/projects/inframind-agent/deploys)

Design and build-status documentation for **InfraMind**, a Kubernetes-based multi-signal incident detection and graph-guided root cause analysis system (BSc capstone, BAIUST CSE).

The site shows, for every part of the system, **what was planned, what is built, and where they differ**. The implementation lives in the separate `infraMind` repository (`inframind-core`).

## Status (11 Dec 2026)

| Phase | State |
|---|---|
| P0–P6, P8: tooling, testbed, ingestion, detection, correlation, RCA, LLM explainer, alerting, storage, API, Helm packaging | Built, tested (1115 tests) and running end to end; public image on GHCR |
| P7 evaluation | Done. 13 scenarios × 5 runs + a 45 min fault-free run. Final test (6 scenarios, 27 faults): every fault detected, median 15 s; faulty service ranked first in 92.6% (best other method 51.9%), top three in 100%; 1.33 false alarms per hour |
| P9 paper | Results section drafted |

Since 7 Dec: the final results are in, D22 (change tracking), D30 and D31 (Codespace testbed) are approved, and the landing page presents InfraMind as a product teams can install on their own clusters. Open items: CPU, memory and network faults, the LLM-only baseline, measuring alert reduction, and the rest of the paper.

## Reading the site

The site has two pages: a product landing page at `/` and the system design docs at `/system-design/` (the **Docs** tab; `/docs` redirects there on Netlify).


- Each section opens with a one-line summary and status tags, then an animated, status-coloured diagram (moving packets show links that carry data today; hover a box to highlight its links), then a **Plan vs Built** table. Longer explanations and the original design figures are folded under **Details**.
- Colour key: **green** = built, **yellow** = changed from the plan or needs attention, **dashed** = planned, not built yet (a dashed arrow between built boxes = code exists but is not wired), **red** = blocked, **grey** = third-party tool.
- **Needs your decision** lists the changes from the proposal that wait on supervisor approval.
- The **Light / Dark** toggle in the side nav switches the theme. The choice is remembered in your browser; the first visit follows your system setting.

## Contents

- `index.html` + `src/landing/` — the product landing page.
- `system-design/index.html` + `src/App.jsx`, `src/components/` — the system design docs.
- `docs/InfraMind_PRD_v1.1.pdf` — the original Product Requirements Document (the "Plan" column).
- `docs/index.html` — the original pre-development static site, kept for reference.
- `docs/assets/`, `public/assets/` — original design figures, shown on the site as "Original design".

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

Deployed on Netlify: build command `npm run build`, publish directory `dist/`.
