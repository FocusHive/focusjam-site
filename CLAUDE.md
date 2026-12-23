# FocusJam site
_Last verified: 2026-12-06._

Public marketing site for FocusJam, FocusHive's sovereign AI meeting platform. Static HTML, CSS and JS at the repo root; GitHub Pages serves it at focusjam.com (`CNAME`).
Owner: FocusHive (team `focushive`). Fleet standards: ~/.claude/CLAUDE.md

## Commands (from package.json and .gitlab-ci.yml)
- Install: `npm ci`. The only dev dependency is `@playwright/test`, pinned to an exact version in `package.json`. There is no build step.
- Serve locally: `npm run serve` (python3 http.server on port 4173).
- E2E: `npm run test:e2e` (chromium and mobile-chrome projects; the Playwright config starts its own server). `npm run test:e2e:ui` opens UI mode.

## Pipeline and deploy
- `.gitlab-ci.yml` includes DroidOpsInc/launch-sequence `jobs/preflight.yml`. Stages: lint, then test.
- lint: HTMLHint (fatal) and Stylelint (non-fatal).
- test: `e2e` (required); `linkcheck` and `a11y` (pa11y-ci, 6 pages) are `allow_failure`, so read their logs.
- The test jobs run on merge requests, `renovate/*` branches and the default branch. The lint job's rules come from the included `.preflight:lint` template.
- CI builds and deploys nothing. A push mirror copies main to GitHub Pages. There is no Argo CD application, no namespace and no cluster (orbital.yaml: `lifecycle: static`, `delivery.live: none`).

## Layout
- `*.html` at the root are the pages. `join/` holds `index.html`. `assets/` holds css, js, img, fonts and vendor.
- `partials.html` is a copy-source reference, not a deployable page.
- `tests/*.spec.ts` has one spec per concern (nav, pages, pricing, branding, links, contrast, a11y, mobile-nav, legal, jammers, public-surface, deps).

## Traps
- Everything at the repo root is published: README.md, philosophy.md and partials.html return 200 on focusjam.com. Keep internal detail out of root files.
- `tests/public-surface.spec.ts` fails on application hostnames or stack names in markup or visible copy. Describe benefits, not internals. Calls to action go to `contact.html`.
- `tests/deps.spec.ts` fails on floating versions ("latest", "*"). Pin exact versions so Renovate can raise MRs.
- The CI image is Playwright 1.58.2 and the package pins a newer version. The e2e job runs `npx playwright install chromium` with a `PLAYWRIGHT_BROWSERS_PATH` override. Keep both.
- Never commit the purchased template zip (see `.gitignore`).

## Decisions and policy
- ADRs: none in this repo. orbital.yaml binds launch-sequence ADR 0016 (orbital schema).
- Renovate uses the `FocusApiary/dot-github` preset; Dependency Dashboard is FocusHive/focusjam-site#1.
- The `protection` block in orbital.yaml is set only by the storage steward (currently empty).
- New code is TypeScript or JavaScript only; Python is the dev server only (orbital.yaml).
- Escalation: FocusHive/Overview#1.
