# Job Cost Review Sheet — prototype verification

**Date:** 10 December 2026  
**Branch:** `calderform/job-cost-review-regression-2026-12-10`  
**Status:** Private prototype verification only.

## Scope

The existing `job-cost-review.html` worksheet was tested without changing its runtime source. The worksheet compares planned and actual labour, materials, travel, overhead allocation and other costs, and calculates cost variance, surplus after entered costs, margin and labour-time variance.

## Verification

- **15/15 regression tests passed** in an isolated JavaScript V8 execution with a minimal DOM/input-validation shim.
- Inline JavaScript syntax compilation passed.
- Tests cover default arithmetic, surplus/margin, positive and negative cost variance, five-category breakdown, zero revenue, negative surplus, blank/negative/out-of-range inputs, decimal precision, local-only data handling, formula-injection protection and the presence of print/copy/CSV actions.
- Exact tracked prototype source was fetched from the branch before running the harness.

## Limitations

The shim is not a real browser. Clipboard permissions, actual CSV download and spreadsheet opening, print/PDF rendering, mobile visual behaviour, keyboard/screen-reader use and cross-browser compatibility remain unverified.

## Data and release boundary

- The inspected prototype contains no localStorage/sessionStorage or network submission code.
- User-entered reference/date/figures remain in the page session and are not saved by the prototype.
- This remains a private preview, not a public product or commercial release.
- No merge, production deployment, customer access or sale is authorised by this verification.
