# Calderform — Public Beta 0.20

Calderform is a digital-tools business for independent UK service businesses. The free Job Pricing Calculator is the only public product. No paid products or purchases are open. Internal prototypes and research are not customer-facing offers.

## Source and publishing

- The root `index.html` is the canonical homepage source.
- Netlify publishes the `public/` directory. Its build command runs `node scripts/test-calculator.cjs` and then copies the canonical root homepage into `public/index.html`.
- The static site uses HTML, CSS and inline vanilla JavaScript; it has no external JavaScript runtime dependencies.
- Calculator arithmetic uses `BigInt` integer pence and rounds required amounts up to the next penny.
- Entered calculator figures are processed in the browser and are not saved or submitted by the calculator. The feedback link opens a pre-addressed email in the visitor's email client; it does not send automatically or attach calculator data. Hosting logs and email enquiries are separate privacy considerations.

## Local verification

Run the deterministic regression suite from the repository root:

    node scripts/test-calculator.cjs

The suite currently contains 52 named checks, including 10,000 deterministic integer-pence calculations. On 29 December 2026, Node.js v24.22.3 completed **52/52 checks**. The Netlify build sequence (test, copy, byte-parity check) passed. Local static HTTP smoke returned 200 for `/`, `/robots.txt`, `/sitemap.xml` and `/favicon.svg`, and 404 for an unknown path. `git diff --check` passed.

## Candidate and hosted CI

- The single-product responsive homepage is a draft candidate in [PR 33](https://github.com/patelumair07-del/update-package/pull/33); it is not production.
- Latest verified candidate head before this documentation refresh: `7045686e6c34458db65020bbe41878dd74c91a48`.
- Hosted GitHub Actions push run [#185](https://github.com/patelumair07-del/update-package/actions/runs/52710145879) and pull-request run [#186](https://github.com/patelumair07-del/update-package/actions/runs/52710150546) both completed successfully on that head.
- Both hosted runs passed calculator regression, SEO/crawler/Netlify-output checks, Playwright installation, Chromium installation and the real-browser suite.
- The browser suite completed **10/10 checks**: page load; desktop overflow; tablet/mobile overflow at 1024, 768, 390, 375 and 320px; presets and recalculation; proposed-price comparison and stale-result messaging; skip link, keyboard focus and labels; clipboard copy/manual fallback; print output isolation; no browser storage/cookies; and no third-party requests or uncaught browser errors.
- This is automated headless-browser acceptance. It does not establish manual visual review, screen-reader acceptance, production-preview acceptance or live deployment.
- The subsequent documentation refresh commit `f5a623caa7a7e9d0253096113437e0297fe54b1d` was also verified by push run [#189](https://github.com/patelumair07-del/update-package/actions/runs/52712946242) and pull-request run [#190](https://github.com/patelumair07-del/update-package/actions/runs/52712955555); both completed successfully, including the browser suite. No application code changed in that documentation refresh.
- Hosted CI does not establish a Netlify deployment or production provenance.
- A fresh production source trace found that the live authored homepage matches `origin/main:index.html` line-for-line, apart from Netlify-injected markup. This strongly suggests production uses current `main` content, but the exact deployed commit and Netlify production-branch setting remain unverified. See [Production Source Trace](internal/CALDERFORM_PRODUCTION_SOURCE_TRACE_2026-12-29.md).
- The conventional PR 33 deploy-preview URL returned HTTP 404. Authenticated Netlify deploy details are not currently accessible.

## Release status and controls

- Production remains unchanged. PR 33 remains draft, open and unmerged.
- The public Netlify homepage still serves older product catalogue copy, an outdated privacy-contact route and incorrect canonical/Open Graph metadata.
- Legal operator name and geographical establishment details, accurate privacy information, terms/complaints handling, hosting/mailbox data mapping and the ICO fee self-assessment remain unresolved.
- Do not merge, deploy, alter Netlify settings, add data collection, publish legal identity/address details, or make customer-facing commitments without explicit owner approval.
- No paid sales, checkout, payment links, customer access or product purchases are open.

## Internal research

- [Commercial Landscape Brief — 29 December 2026](internal/CALDERFORM_COMMERCIAL_LANDSCAPE_BRIEF_2026-12-29.md) — competitor scan, positioning boundaries and zero-spend priorities. Desk research only; it does not establish demand or willingness to pay.
- [Legal and Privacy Evidence Register — 29 December 2026](internal/CALDERFORM_LEGAL_AND_PRIVACY_EVIDENCE_REGISTER_2026-12-29.md) — verified source findings and unresolved release blockers.
- [Address Options — 29 December 2026](internal/CALDERFORM_ADDRESS_OPTIONS_2026-12-29.md) — local provider shortlist and written-confirmation criteria. No provider contacted or selected.
- [Browser QA harness correction — 30 December 2026](internal/CALDERFORM_BROWSER_QA_HARNESS_UPDATE_2026-12-29.md) — records the replacement Playwright suite and hosted acceptance evidence.

## Safe update procedure

1. Inspect the current source and preserve the existing production state.
2. Make changes on an isolated candidate branch.
3. Run the full regression suite and verify the exact candidate hashes.
4. Review crawler outputs and metadata.
5. Run the Playwright suite in the hosted CI environment and record the exact tested commit.
6. Confirm production deploy provenance and obtain explicit release approval before merging or deploying.
