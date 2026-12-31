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

The suite now contains **58 named checks**, including 10,000 deterministic integer-pence calculations. The six latest additions check semantic page landmarks, all five numeric input constraints, security headers, absence of payment/account infrastructure, absence of analytics/third-party scripts and core metadata.

## Candidate and hosted CI

- The single-product responsive homepage is a draft candidate in [PR 33](https://github.com/patelumair07-del/update-package/pull/33); it is not production.
- The 58-check suite and browser acceptance were verified on candidate code commit 20fc8415d246320f6631b4d953f208de648a4088.
- Hosted GitHub Actions push run [#195](https://github.com/patelumair07-del/update-package/actions/runs/52924600998) and pull-request run [#196](https://github.com/patelumair07-del/update-package/actions/runs/52924606674) both completed successfully.
- Both logs explicitly show **58/58 deterministic checks passed**, followed by **10/10 Playwright browser checks passed** and zero browser smoke failures.
- Browser coverage includes page load; desktop overflow; tablet/mobile overflow at 1024, 768, 390, 375 and 320px; presets and recalculation; proposed-price comparison; keyboard skip link/focus/labels; clipboard copy/manual fallback; print output isolation; no browser storage/cookies; and no third-party requests or uncaught browser errors.
- Hosted publishing checks also validate the Google verification token, canonical/Open Graph URLs, robots.txt, sitemap.xml, favicon and simulated Netlify output.
- This is automated headless-browser acceptance. It does not establish manual visual review, screen-reader acceptance, production-preview acceptance or live deployment.
- Subsequent documentation-only commits add the operating playbook and quality matrix. Their exact latest head must receive a fresh CI run before its own checks are described as passed.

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
