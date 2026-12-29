# Browser QA harness correction — 29 December 2026

Status: internal QA tooling update. No product or production behaviour changed.

## Problem found

The existing `scripts/browser-smoke.mjs` was still a test runner for an older 14-page multipage prototype. It expected routes such as `products.html`, `privacy.html`, `terms.html` and `cleaning-quote-checklist.html`, and tested local-storage-based worksheet functionality. The current PR 33 candidate is a single-page homepage at `index.html`; its public calculator intentionally does not save entered figures. The old runner therefore no longer represented the release candidate and could produce misleading failures or test the wrong product if someone later installed Playwright.

## Correction made

Replaced the obsolete multipage smoke runner with a Playwright suite aimed at the current root `index.html`. The new suite covers:

- Homepage HTTP load, page title and calculator presence.
- Desktop layout and horizontal overflow at 1440px.
- Tablet/mobile overflow at 1024, 768, 390, 375 and 320px; one-column hero at mobile widths.
- Default calculation, cleaning preset, stale-result behaviour and recalculation.
- Proposed quote comparison and stale estimate messaging.
- Keyboard skip link, visible focus and associated labels.
- Clipboard copy or the documented manual-selection fallback.
- Print stylesheet visibility of the estimate and suppression of non-estimate content.
- Empty local/session storage and cookies after loading the page.
- No third-party requests or uncaught browser JavaScript errors.

The suite is deliberately optional and is not added to the Netlify build: Playwright and Chromium are not dependencies of this static production site.

## Verification and limits

- `node --check scripts/browser-smoke.mjs`: PASS.
- `node scripts/test-calculator.cjs`: PASS, 52/52 checks (run separately on the same candidate source).
- Netlify build sequence: PASS; root homepage copied to `public/index.html` and byte parity confirmed.
- Static publish HTTP smoke: PASS; homepage, robots, sitemap and favicon returned HTTP 200; unknown path returned HTTP 404.
- `git diff --check`: PASS.
- Playwright package resolution: unavailable.
- Chromium, Chrome and Firefox binaries: unavailable.
- The new browser suite was not executed. No browser, visual, mobile-interaction, keyboard, clipboard, print or screen-reader acceptance is claimed from this tooling update.

## Release impact

This fixes a QA-maintenance defect: future browser testing now targets the actual single-page candidate instead of a retired multipage prototype. It does not close the browser-acceptance release gate. An authorised inspectable candidate preview and a working browser runtime are still required. PR 33 remains draft/unmerged; production remains unchanged. No deployment, merge, payment, customer access or public commitment occurred.
