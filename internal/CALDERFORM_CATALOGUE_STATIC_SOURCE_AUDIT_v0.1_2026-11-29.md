# Calderform Customer-Facing Catalogue — Static Source Audit v0.1

**Date:** 29 November 2026  
**Branch:** `calderform/customer-facing-catalogue-2026-11-29`  
**Source:** `index.html`  
**Source blob SHA:** `4c31d01d797c0fa0a99e3361dfd8bc503128bf35`  
**Status:** Static source inspection only. Not a browser, deployment, accessibility or release approval.

## Exact checks performed

The current branch's `index.html` was fetched from GitHub and inspected. Results:

| Check | Result |
|---|---|
| Product cards | 7 found |
| Calculator form anchor `id="calc"` | Present |
| Calculator price output anchor `id="price"` | Present |
| FAQ states no paid products currently open for purchase | Present |
| Footer states only free calculator is available | Present |
| JavaScript script blocks | 1 |
| External JavaScript script references | 0 |
| Legacy `replaceChildren()` calls | 0 |
| Legacy `.replaceAll()` calls | 0 |
| Canonical URL points to `https://update-package.netlify.app/` | Present |
| Public page exposes privacy contact email | Present |

The seven product cards include the free calculator, JobDesk, TaxDesk, ParcelDesk and three discovery-stage tools. Job Reality Review is described elsewhere as a potential JobDesk workflow rather than an eighth separate product.

## What this proves

- The fetched source at the stated branch and blob SHA contains the expected calculator anchors and catalogue status copy.
- The source includes one inline JavaScript block and no external JavaScript file references.
- The specific Chromium-incompatible `replaceChildren()` and `replaceAll()` calls previously found in JobDesk v0.9 are not present in this website source.

## What this does not prove

- That the source is deployed to Netlify production or any preview URL.
- That the deployed commit matches this blob.
- That the page renders or behaves correctly in Chrome, Chromium, Firefox, Safari or a mobile browser.
- That calculations, validation, presets, quote comparison, clipboard fallback or print work at runtime.
- That keyboard navigation, screen-reader announcements, focus handling, contrast, zoom or responsive layouts pass.
- That the live privacy notice, legal details, cookie behaviour or analytics configuration are complete.
- That the website is ready for public release or that any paid product can be sold.

## Required next tests

1. Inspect Netlify production and PR preview deployment metadata; record exact deployed commit SHA and build logs.
2. Open the verified deployment in a permitted real browser at desktop and mobile widths.
3. Execute the calculator's full boundary and interaction test matrix against the deployed source.
4. Test keyboard-only operation, focus visibility, labels, error announcements, zoom and screen-reader output.
5. Test clipboard and print behaviour in the actual browser; record browser/OS and outcomes.
6. Compare the deployed HTML hash or commit to the reviewed branch source.

## Release decision

**HOLD for live/browser verification.** This audit is intentionally narrow and must not be represented as end-to-end QA.
