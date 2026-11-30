# Calderform Free Job Pricing Calculator — Source QA Addendum

**Date:** 30 November 2026  
**Scope:** Isolated candidate in PR #11, not production  
**Repository:** `patelumair07-del/update-package`  
**Branch:** `calderform/customer-facing-catalogue-2026-11-29`  
**Latest relevant calculator commits:**  
- Margin terminology and heading hierarchy: `a121161ac91501ee9926d49114a5e09b649b52c7`
- Print-summary correction: `c67eaa51dae1a50f4deb6992da9e9d255667ac6b`

## Executive decision

**Source-level review: PASS WITH LIMITATIONS. Release remains UNVERIFIED / HOLD.**

Two defects were found and corrected in the isolated candidate:
1. The calculator formula correctly targeted a margin on the final selling price, but some interface copy described it as a margin on entered costs.
2. The button labelled “Print summary” invoked the browser print dialog while the print stylesheet hid the summary panel and showed the wider calculator instead.

Neither correction has been deployed. No production or Payhip change was made.

## Changes made

### A. Margin terminology
The formula is `price = ceil(cost × 10000 / (10000 − marginBasisPoints))`. The input, result, quote-comparison, copied-summary and product-description wording now consistently refers to a **target margin on selling price**.

Example: £60 entered cost at 25% target margin gives an £80 selling price; £20 is 25% of £80.

The quick-start guide now includes the same worked example. The previous phrase “margin on entered costs” was checked for and is absent from the fetched-back candidate page and guide.

### B. Heading hierarchy
A decorative preview heading inside the hero illustration caused an H1-to-H3 skip. It was changed to a styled non-heading element. Fetched-back source now has a continuous heading outline with no skipped levels.

### C. Print summary
The previous print stylesheet hid `.summary-tools`, even though that section contained the summary textarea and the “Print summary” button. It therefore did not print the artefact promised by the button label.

The new print rules hide the rest of the page and make the summary section and textarea visible, with print-specific dimensions and typography. The copy/print controls and status line are hidden on paper.

**Limitation:** This is a source-level CSS correction only. The actual print preview, pagination, textarea rendering and physical/PDF output have not been verified in a real browser.

## Verification evidence

| Check | Result | Evidence class |
|---|---:|---|
| Fixed arithmetic fixtures | 4/4 pass | Independent integer-pence reference calculations |
| Randomised arithmetic properties | 50,000/50,000 pass | Property test of formula invariants |
| Price covers entered cost | Pass | Property test |
| Target margin is met after rounding | Pass | Property test |
| Ceiling result is minimal | Pass | Property test |
| Reserve is non-negative | Pass | Property test |
| Input labels | 7/7 present | Static HTML inspection |
| Button accessible names | 7/7 present | Static HTML inspection |
| In-page fragment links | 0 broken | Static HTML inspection |
| Heading hierarchy | No skipped levels | Static HTML inspection |
| One H1 and language declaration | Pass | Static HTML inspection |
| Canonical and Open Graph URL | Correct in branch | Static HTML inspection |
| Pre-launch noindex directive | Exactly one in branch | Static HTML inspection |
| Old Netlify hostname | No remaining reference in checked page | Static HTML inspection |
| Inline JavaScript syntax | Pass | JavaScript parser compilation (no execution) |
| Print stylesheet targets summary | Pass | Static CSS inspection |
| Real browser and print dialogue | Not run | Blocked/unavailable |
| Live deployment verification | Not run | Not deployed |

### Arithmetic property test details

50,000 generated valid input combinations were evaluated using integer-pence arithmetic and the same ceiling formula. Every case satisfied:
- calculated price is not below estimated cost;
- the requested margin is met or exceeded after rounding to the next penny;
- the rounded price is the minimum penny amount that meets the target margin;
- contingency reserve is never negative.

This tests the mathematical rule and invariants. It does not prove that browser input parsing, HTML constraint validation, event handling, rendering or clipboard behaviour is correct.

## Remaining functional and release tests

The following still require an allowed real browser:
- Load the exact candidate page through an actual browser navigation.
- Confirm initial calculation and all three presets.
- Test zero values, maximum values, empty fields, invalid values, decimal boundaries and out-of-range values.
- Confirm changing any input invalidates stale results and disables copy/print until recalculation.
- Test quote comparison below cost, equal to cost, between cost and target, equal to target, above target, and zero.
- Test keyboard-only navigation and focus order.
- Test clipboard success and fallback behaviour.
- Open print preview and verify only the estimate summary appears, with complete text and sensible pagination.
- Test desktop and mobile widths, zoom and screen-reader announcements.
- Confirm no unexpected network requests and no storage of entered calculator values.

## Operational guardrails

- This work is confined to the PR #11 branch.
- PR #11 remains a draft and unmerged.
- No CI checks or workflow runs were reported for the latest source commit at the last inspection.
- The production website was not changed.
- No customer outreach, participant recruitment, analytics activation, paid services, Netlify billing changes or Payhip changes were made.
- Keep the public beta and release status accurate; do not describe the calculator as browser-tested or fully release-certified.

## Next gate

**Do not merge or deploy on the basis of this addendum.** First obtain real-browser evidence for the functional, clipboard, print, keyboard, responsive and accessibility checks. Re-run the checks against the exact commit intended for release and record the deployed commit separately.


## Additional accessibility contrast review — 30 November 2026

A cross-PR review found that PR #11's current one-page catalogue did not contain the contrast improvements already prepared in open PR #8. The earlier styles used muted text colours that fell below the 4.5:1 normal-text WCAG AA contrast threshold in several contexts. The relevant fixes were ported selectively into PR #11; PR #8's older print stylesheet was deliberately not copied because PR #11 has a separate summary-only print implementation.

### Source-level colour contrast measurements

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| `#52685a` eyebrow | `#f5f5ef` paper | 5.50:1 | Pass |
| `#5c6c61` field help | `#f1f4eb` examples | 5.00:1 | Pass |
| `#5c6c61` field help | `#fffefa` panel | 5.52:1 | Pass |
| `#657562` product availability | `#fffefa` card | 4.87:1 | Pass |
| `#d8f27b` dark-section eyebrow/focus | `#122c26` dark background | 11.96:1 | Pass |
| `#122c26` final CTA eyebrow/focus | `#d8f27b` lime background | 11.96:1 | Pass |

The previous `#78877d` field-help colour measured 3.40:1 on the examples panel and 3.74:1 on the white calculator panel. The previous `#627a68` eyebrow colour measured 4.26:1 on the paper background. The previous `#71806f` availability colour measured 4.15:1 on white. Those styles were replaced.

### Focus visibility corrections

- Added `textarea:focus-visible` to the global focus selector.
- Replaced the low-contrast orange focus outline with the dark ink colour on light backgrounds.
- Added a lime focus-outline override for links within dark hero, principles and footer regions, so the global dark outline does not disappear against dark surfaces.
- Kept the calculator input focus outline dark and clearly offset.

### Fetched-back source verification

The exact updated branch file was fetched after both CSS commits. It contains:
- one inline script and zero external script imports;
- exactly one `noindex,nofollow` directive;
- canonical and Open Graph URL set to `https://calderform.netlify.app/`;
- zero legacy `update-package.netlify.app` references;
- no `replaceChildren()` or `.replaceAll()` calls;
- updated field-help, eyebrow, availability and focus selectors.

**Evidence limit:** Contrast ratios are deterministic calculations on the specified source colours. The fixes have not been checked in a rendered browser, at zoom, with forced-colours mode, or with keyboard and screen-reader testing. Do not mark the accessibility release gate complete.


## Consolidated candidate regression rerun — 30 November 2026

Exact candidate `index.html` fetched from PR #11 after the zero-cost correction:
- Git blob SHA: `9f7a54da9b0959eccde1ffcc95b7c3b0fc3701f8`
- Commit containing correction: `c6546da7f1f16514464c82006d9ee663df0e575d`

### Defect found and corrected
- Simulated-DOM regression test exposed a zero-cost edge case: when all entered costs were zero, suggested price was £0.00 and the margin display divided by zero, producing `NaN%`.
- Updated the display to say “Target margin on suggested selling price: not applicable” when suggested price is zero. Non-zero calculations retain the existing margin calculation.
- The pricing formula itself was not changed.

### Tests on the updated exact source
- JavaScript syntax compilation: PASS.
- One inline script; no duplicate IDs; no missing label targets; no missing `aria-describedby` targets: PASS.
- Build-copy command: PASS; root `index.html` copied to `public/index.html`; files byte-identical.
- Simulated-DOM interaction and boundary tests: **18/18 PASS**, including initial preset state, all three presets, stale-result invalidation, quote comparison, reset selected-state restoration, quote clearing, invalid form rejection, print action stub, zero-cost margin, zero target margin, 90% target margin, 100% contingency and sub-penny rounding.
- Deterministic arithmetic property tests: **50,000/50,000** input vectors matched an independent BigInt reference for labour, other costs, reserve, estimated total cost and suggested selling price.

### Evidence limitations
This is a simulated DOM and source-level test, not a real Chrome browser test. The terminal has no Chromium/Chrome/Firefox executable and no Playwright, Puppeteer, jsdom or happy-dom package. Real keyboard, screen-reader, physical mobile, clipboard permissions and print preview remain unverified. Netlify deployment and production state remain unchanged.


### Follow-up source integrity rerun — 30 November 2026

The candidate-specific harness was rerun from the staged Chromebook copy after synchronising root and `public/index.html`:
- Simulated-DOM checks: **18/18 PASS**.
- Deterministic arithmetic vectors: **50,000/50,000 PASS** against the independent BigInt reference.
- Root and `public/index.html`: byte-identical.
- Internal anchor audit: 17 internal links, zero missing targets.
- Duplicate IDs: none.
- External JavaScript imports: none; stylesheet links: none (CSS and JS are embedded in the document).
- Canonical URL and noindex directive remain correct.

This improves source integrity confidence but does not replace a real browser, keyboard, screen-reader, zoom, forced-colours or physical mobile test. The public production deployment remains unchanged and behind the candidate.


### Forced-colours accessibility source improvement — 30 November 2026

- Added a `@media (forced-colors: active)` rule to provide a visible system-colour focus outline (`Highlight`) and explicit `CanvasText` boundaries around key controls, cards and calculator regions.
- Kept reduced-motion support intact.
- Updated root and `public/index.html` to the same exact Git blob: `e081d0db93c03630e0aa1d5dc3096de63469532c`.
- Static check confirms both forced-colours and reduced-motion rules are present; inline JavaScript syntax, IDs, labels and ARIA references pass.
- Candidate-specific simulated-DOM checks remain 18/18 PASS; arithmetic property vectors remain 50,000/50,000 PASS.
- The forced-colours change has not been rendered or tested in Windows High Contrast / browser forced-colours mode. Treat it as an unverified accessibility improvement, not a completed accessibility certification.


### JobDesk scope and customer-copy clarity update — 30 November 2026

The public catalogue description previously called JobDesk a “profit-tracking toolkit”, which could imply complete business net-profit calculation. That was too broad for a local job-record tool whose tracked surplus is limited to recorded job revenue/costs.

- Replaced “profit-tracking” with “estimate-to-actual cost tracking”.
- Clarified that JobDesk does not calculate complete business profit or provide cloud accounting.
- Updated the FAQ to explain that JobDesk records estimates and actual costs for individual jobs, but does not calculate complete net business profit after all overheads and tax.
- Corrected FAQ wording from “each product page” to “this page”, because the catalogue is currently a single page.
- Root and `public/index.html` synchronised to exact Git blob `84a5ad8e31fbd31eea36dea59202092b1ec0c697`.

Validation after this copy-only update:
- Candidate simulated-DOM harness: **18/18 PASS**.
- Deterministic BigInt arithmetic reference vectors: **50,000/50,000 PASS**.
- JavaScript syntax, duplicate IDs, labels, ARIA references, forced-colours and reduced-motion source checks: PASS.
- Local HTTP preview: HTTP 200; served content SHA-256 equals both staged root and public files.
- No change to calculation logic.

No real-browser visual/accessibility test, Netlify deployment or production change was made.
