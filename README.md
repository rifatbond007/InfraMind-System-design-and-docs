# InfraMind — System Design & Documentation

[![Netlify Status](https://api.netlify.com/api/v1/badges/ded5410f-f87e-43db-91e1-5a3c32134354/deploy-status)](https://app.netlify.com/projects/inframind-agent/deploys)

Design and build-status documentation for **InfraMind**, a Kubernetes-based multi-signal incident detection and graph-guided root cause analysis system (BSc capstone, BAIUST CSE).

The site shows, for every part of the system, **what was planned, what is built, and where they differ**. The implementation lives in the separate `infraMind` repository (`inframind-core`).

## Status (16 Nov 2026)

| Phase | State |
|---|---|
| P0–P4b: tooling, testbed, signal schema + Redis bus, ingestion, detection, correlation | Built, tested and verified live |
| P5 RCA, P5b LLM explainer, P6 alerting + storage + API, P8 Helm packaging | Built, tested and wired end to end; seen live on the testbed (1016 tests pass) |
| P7 evaluation | Live recording works; 2 of 13 runnable scenarios recorded (5 runs each); first scores are dev-split only, no final results |
| P9 paper | Not started |

Since 16 Nov Chaos Mesh runs with the containerd runtime (D2-Chaos-runtime), so container kills work as well as pod kills; stress and network faults are still to be checked live. The recorder confirms each fault really happened before recording it, waits 10 quiet minutes between runs, and records each of the 5 runs separately. The D7 baselines were rebuilt to use real evidence. New: pod-kill detection (D29) and, proposed, blaming the service a failing call was sent to (D30). Dev-split scores so far: cartservice pod kill, InfraMind top-1 5/5 (best baseline 4/5); shippingservice container kill, top-1 2/4. Open items: record the other 11 scenarios, a fault-free run, the LLM-only baseline, supervisor review of D28–D30 and D2-Chaos.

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
