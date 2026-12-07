# Calderform technical privacy and site-behaviour audit

**Status: INTERNAL SOURCE-CODE REVIEW — NOT A LIVE HOSTING OR LEGAL AUDIT.**

Reviewed: 7 December 2026  
Source reviewed: `main` root `index.html`, `public/index.html` and `netlify.toml`.

## 1. Source integrity

- Root `index.html` and `public/index.html` are identical in the reviewed main revision (same Git blob SHA).
- Netlify publishes `public/` and runs `cp index.html public/index.html` before publishing.
- The public directory currently contains only `index.html` on `main`.
- No `robots.txt` or `sitemap.xml` is currently present in the main public directory. Draft SEO files have been added separately to PR #25 and are not live.

## 2. Calculator data flow found in source

- The page contains one HTML form, `#calc`, used to collect the calculator's five input values.
- Its submit handler calls `preventDefault()` and runs the calculation in page JavaScript.
- The calculation uses JavaScript `BigInt` values representing pence and ceiling division for currency calculations.
- The page does not call `fetch`, `XMLHttpRequest`, `sendBeacon`, or another network-submission API in the reviewed source.
- No `localStorage`, `sessionStorage`, IndexedDB or `document.cookie` access was found in the public homepage source.
- No external script, iframe, image or analytics integration was found in the reviewed HTML.
- Calculator values are held in the page's JavaScript memory and form controls while the page is open. The page does not implement a Calderform account or server-side job record.
- Copying an estimate uses the browser Clipboard API only after the visitor presses the copy button. Printing uses the browser print interface only after the visitor presses the print button.
- A footer `mailto:` link opens the visitor's email client if selected; it does not silently submit an email.

## 3. Hosting and browser limitations

This review only describes the repository source. It does **not** establish:
- whether the deployed Netlify response sets cookies or other browser storage;
- what request, security or diagnostic logs Netlify generates, retains or makes available;
- whether Netlify or other infrastructure performs additional processing outside the page source;
- whether browser extensions, autofill, browser history, clipboard managers or the visitor's own device retain information;
- whether the production deployment currently matches the reviewed Git revision.

Do not publish an absolute claim such as “the website collects no data” or “the website uses no cookies” based on this source review alone.

## 4. Security headers currently configured

The reviewed `netlify.toml` configures:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`

These are configuration declarations, not proof that the live response currently sends them. Verify the deployed response before making public security claims.

## 5. Independent static and calculation checks completed

- Confirmed root and public homepage source are the same Git blob in the reviewed main revision.
- Searched public homepage source for storage, cookie, network submission and third-party embed patterns listed above.
- Reviewed the calculator submit, copy and print handlers.
- Reviewed Netlify publish and build configuration.
- Confirmed main's public directory currently has no crawler files.
- Independently cross-checked the calculator's BigInt/ceiling-division formula against seven cases: default inputs, all three presets, zero-cost boundary, one-penny rounding and the 90% margin boundary. All seven expected arithmetic outputs matched. A dependency-free Node regression harness with nine interaction tests has also been added to draft PR #25, covering presets, calculation, stale-result handling, reset and invalid input. The harness has not yet been executed by GitHub Actions because the job fails before runner allocation; do not count those nine tests as passed until a runner executes them.

## 6. Required follow-up before privacy notice publication

1. Inspect the live production domain in a clean browser profile.
2. Record response headers, cookies, local/session storage, IndexedDB and all network requests before and after using the calculator.
3. Test the calculator's calculate, reset, preset, copy and print flows without submitting any data to a server.
4. Confirm the production deployment corresponds to the intended Git revision.
5. Inspect Netlify account settings, applicable data-processing terms, subprocessors, log access and retention.
6. Update the privacy notice only from the verified live behaviour and confirmed provider terms.

## 7. Release boundary

This document is internal only. It does not change public HTML, calculator behaviour, Netlify configuration, customer data collection or deployment. The Google verification, canonical URL, Open Graph URL, `robots.txt` and `sitemap.xml` changes remain in draft PR #25 and are not live.
