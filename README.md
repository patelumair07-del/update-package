# Calderform — Public Beta 0.20

Calderform is a digital-tools business for independent UK service businesses. The free Job Pricing Calculator is the only public product. No paid products or purchases are open. Internal prototypes and research are not customer-facing offers.

## Source and publishing

- The root index.html is the canonical homepage source.
- Netlify publishes the public/ directory. Its build command runs node scripts/test-calculator.cjs and then copies the canonical root homepage into public/index.html.
- The static site uses HTML, CSS and inline vanilla JavaScript; it has no external JavaScript runtime dependencies.
- Calculator arithmetic uses BigInt integer pence and rounds required amounts up to the next penny.
- Entered calculator figures are processed in the browser and are not saved or submitted by the calculator. The feedback link opens a pre-addressed email in the visitor's email client; it does not send automatically or attach calculator data. Hosting logs and email enquiries are separate privacy considerations.

## Local verification

Run the deterministic regression suite from the repository root:

    node scripts/test-calculator.cjs

The suite now contains **60 named checks**, including 10,000 deterministic integer-pence calculations. Coverage includes semantic page landmarks, numeric input constraints, security headers, product/payment boundaries, no analytics/third-party scripts, core metadata, the pricing-method explanation and accessible help-text associations.

## Candidate and hosted CI

- The single-product responsive homepage is a draft candidate in [PR 33](https://github.com/patelumair07-del/update-package/pull/33); it is not production.
- The 60-check suite and 11-check browser acceptance were verified on candidate code commit 2c935b498e14c8e409ecc346c295b71a6fe1e136.
- Hosted GitHub Actions push run [#236](https://github.com/patelumair07-del/update-package/actions/runs/52925197500) and pull-request run [#237](https://github.com/patelumair07-del/update-package/actions/runs/52925204225) both completed successfully.
- Both logs explicitly show **60/60 deterministic checks passed**, followed by **11/11 Playwright browser checks passed** and zero browser smoke failures.
- Browser coverage includes page load; desktop overflow; tablet/mobile overflow at 1024, 768, 390, 375 and 320px; presets and recalculation; proposed-price comparison; pricing-method disclosure; keyboard skip link/focus/labels and field-help associations; clipboard copy/manual fallback; print output isolation; no browser storage/cookies; and no third-party requests or uncaught browser errors.
- Hosted publishing checks also validate the Google verification token, canonical/Open Graph URLs, robots.txt, sitemap.xml, favicon and simulated Netlify output.
- The calculator now explains its cost, contingency, margin and rounding method in an expandable disclosure. Numeric fields and the estimate-summary textarea reference their explanatory help text with aria-describedby. The explanation is hidden in print output.
- This is automated headless-browser acceptance. It does not establish manual visual review, screen-reader acceptance, production-preview acceptance or live deployment.
- Documentation-only updates through branch head 19f3cec5d7e38703e81f49801834415c3f1bcb75 also passed fresh push run [#250](https://github.com/patelumair07-del/update-package/actions/runs/52925497027) and PR run [#251](https://github.com/patelumair07-del/update-package/actions/runs/52925502860); both again show 60/60 deterministic checks and 11/11 browser checks passed.

## Release status and controls

- Production remains unchanged. PR 33 remains draft, open and unmerged.
- The public Netlify homepage still serves older product catalogue copy, an outdated privacy-contact route and incorrect canonical/Open Graph metadata.
- Legal operator name and geographical establishment details, accurate privacy information, hosting/mailbox data mapping and the ICO fee self-assessment remain unresolved.
- The conventional PR 33 deploy-preview URL previously returned HTTP 404. Authenticated Netlify deploy details are not currently accessible.
- Do not merge, deploy, alter Netlify settings, add data collection, publish legal identity/address details, or make customer-facing commitments without explicit owner approval.
- No paid sales, checkout, payment links, customer access or product purchases are open.

## Internal research and operating documents

- [Commercial Landscape Brief — 29 December 2026](internal/CALDERFORM_COMMERCIAL_LANDSCAPE_BRIEF_2026-12-29.md) — competitor scan, positioning boundaries and zero-spend priorities. Desk research only; it does not establish demand or willingness to pay.
- [Legal and Privacy Evidence Register — 29 December 2026](internal/CALDERFORM_LEGAL_AND_PRIVACY_EVIDENCE_REGISTER_2026-12-29.md) — verified source findings and unresolved release blockers.
- [Address Options — 29 December 2026](internal/CALDERFORM_ADDRESS_OPTIONS_2026-12-29.md) — local provider shortlist and written-confirmation criteria. No provider contacted or selected.
- [Browser QA harness correction — 30 December 2026](internal/CALDERFORM_BROWSER_QA_HARNESS_UPDATE_2026-12-29.md) — replacement Playwright suite and hosted acceptance evidence.
- [Operating Playbook — 31 December 2026](internal/CALDERFORM_OPERATING_PLAYBOOK_2026-12-31.md) — solo operating cycle, evidence standards, support handling, change control and release gates.
- [Calculator Quality Matrix — 31 December 2026](internal/CALDERFORM_CALCULATOR_QUALITY_MATRIX_2026-12-31.md) — formula, input boundaries, deterministic coverage, browser acceptance and manual test limits.

## Safe update procedure

1. Inspect the current source and preserve the existing production state.
2. Make changes on an isolated candidate branch.
3. Run the full regression suite and verify the exact candidate hashes.
4. Review crawler outputs and metadata.
5. Run the Playwright suite in the hosted CI environment and record the exact tested commit.
6. Confirm production deploy provenance and obtain explicit release approval before merging or deploying.
