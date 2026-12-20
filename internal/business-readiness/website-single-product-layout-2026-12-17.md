# Website candidate UX and verification note — 17 December 2026

Internal release record. Candidate only; not a production approval.

## Change made

The website candidate exposed one public product, the free Job Pricing Calculator, but the products section used a fixed two-column grid. This left a single card occupying only one half of the available row.

PR #33 changes the grid to an auto-fit layout with a 340px minimum card width and a 760px maximum section width. It keeps the layout responsive and allows a second card to fit naturally if a future product is approved. It does not create or announce another product.

- Branch: `calderform/single-product-layout-2026-12-17`
- PR: https://github.com/patelumair07-del/update-package/pull/33
- Head commit: `e2bb687b685d71261d3035d2c69b282d1e0010b9`
- Files changed: `index.html`, `public/index.html`, `scripts/test-calculator.cjs`
- Root and published homepage files are byte-identical.

## Verification

- Node v24.22.3 native regression harness: **41/41 passed**.
- Build sequence completed: run regression harness, copy `index.html` to `public/index.html`, compare with `cmp`; exit code 0.
- Additional source-level assertions: 5/5 passed.
- The new tests cover the balanced single-product responsive grid and future auto-fit behaviour.

## Hosted CI status

GitHub Actions push run #160 (run ID `50038605120`) failed on retry. The job record contains no steps, no downloadable job logs, and no usable runner diagnostic in the connector response. Do not infer a source-code failure or a billing cause from this evidence. Native execution passed independently.

## Visual acceptance status

The connected Penguin environment has no Chromium, Chrome, Firefox, Playwright, Puppeteer or jsdom executable/package available. Therefore:
- desktop browser rendering has not been visually accepted;
- mobile rendering has not been visually accepted;
- keyboard and screen-reader acceptance has not been performed in a real browser;
- protected Netlify deploy preview remains inaccessible without authorised access.

Static source checks are not substitutes for browser acceptance.

## Release status

PR #33 remains draft and unmerged. No production files, deployment settings or live site have been changed. The live production artifact mismatch and deploy provenance remain unresolved. Do not deploy until the actual Netlify source/commit and preview acceptance are established.
