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
| Inline JavaScript syntax | Pass | JavaScript parser compilation (no execution) |\n| Print stylesheet targets summary | Pass | Static CSS inspection |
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
