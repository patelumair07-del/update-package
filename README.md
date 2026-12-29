# Calderform — Public Beta 0.20

Calderform is a digital-tools business for independent UK service businesses. The free Job Pricing Calculator is the only public product. No paid products or purchases are open. Internal prototypes and research are not customer-facing offers.

## Source and publishing

- The root `index.html` is the canonical homepage source.
- Netlify publishes the `public/` directory. Its build command runs the calculator regression suite and then copies the canonical root homepage into `public/index.html`.
- The regression suite checks root/public parity, crawler files, favicon, canonical and Open Graph metadata, product availability, contact links, local-only calculator behaviour and arithmetic.
- The site is static HTML, CSS and vanilla JavaScript. It has no external JavaScript runtime dependencies.
- The calculator uses BigInt integer-pence arithmetic and rounds required amounts up to the next penny.
- Entered calculator figures are processed in the browser and are not saved or submitted by the calculator. The feedback link opens a pre-addressed email in the visitor email client; it does not send automatically or attach calculator data.

## Local verification

Run the regression suite from the repository root:

    node scripts/test-calculator.cjs

The suite currently contains 52 named checks, including 10,000 deterministic arithmetic cases. The current PR 33 head `ed9d93fac6aa282fa7022d816e8c6f98afdc88d1` passed GitHub Actions run [52485074224](https://github.com/patelumair07-del/update-package/actions/runs/52485074224) on 29 December 2026. Its single job completed successfully, including the regression suite and SEO/crawler/Netlify-output checks. This does not establish a Netlify deployment, real-browser acceptance or production provenance.

## Release status and controls

- The single-product responsive homepage is a draft candidate in [PR 33](https://github.com/patelumair07-del/update-package/pull/33) and is not production.
- The public Netlify homepage was freshly checked on 29 December 2026 and still serves older product catalogue copy, an outdated personal privacy-contact mailto and incorrect canonical/Open Graph metadata.
- A fresh source trace found that the live authored homepage matches `origin/main:index.html` exactly, apart from Netlify-injected markup. This strongly suggests the production page uses current `main` content, but the exact deployed commit and Netlify production-branch setting remain unverified. See [Production Source Trace](internal/CALDERFORM_PRODUCTION_SOURCE_TRACE_2026-12-29.md).
- No paid sales, checkout, payment links, customer access or product purchases are open.
- Do not merge, deploy, alter Netlify settings, add data collection or make customer-facing commitments without explicit owner approval.
- Public legal readiness remains incomplete: legal operator/public establishment details, privacy notice, terms/complaints route and ICO fee assessment need resolution before release.
- Internal plans and release evidence belong in `internal/` and must not be presented as public product claims.

## Internal research

- [Commercial Landscape Brief — 29 December 2026](internal/CALDERFORM_COMMERCIAL_LANDSCAPE_BRIEF_2026-12-29.md) — competitor scan, positioning boundaries and zero-spend priorities. Desk research only; it does not establish demand or willingness to pay.
- [Legal and Privacy Evidence Register — 29 December 2026](internal/CALDERFORM_LEGAL_AND_PRIVACY_EVIDENCE_REGISTER_2026-12-29.md) — verified source findings and unresolved release blockers.
- [Address Options — 29 December 2026](internal/CALDERFORM_ADDRESS_OPTIONS_2026-12-29.md) — local provider shortlist and written-confirmation criteria. No provider contacted or selected.

## Safe update procedure

1. Inspect the current source and preserve the existing production state.
2. Make changes on an isolated candidate branch.
3. Run the full regression suite and verify the exact candidate hashes.
4. Review crawler outputs and metadata.
5. Perform real browser/mobile/keyboard acceptance when a supported browser is available.
6. Confirm production deploy provenance and obtain explicit release approval before merging or deploying.
