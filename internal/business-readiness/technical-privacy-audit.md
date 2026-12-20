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

## 3. Unpublished multipage prototypes

The repository also contains files under `multipage/`, including a separate calculator and cleaning-job review worksheet. They are not part of the current Netlify publish directory, and the current homepage contains no links to them.

The multipage calculator has materially different behaviour from the live single-page calculator:
- it includes an optional “Save setup” feature using browser `localStorage`;
- its page copy discloses that saved setup names and pricing figures remain in that browser profile;
- it listens for browser storage events to reflect changes across tabs;
- it references `assets/site.css`, but no `multipage/assets/` directory is present in the reviewed repository tree, so the prototype's supporting stylesheet path is not currently supplied.

These prototype files must not be treated as part of the current public site's data flow. They also must not be published or linked from the live homepage until their functionality, storage disclosures, supporting assets, accessibility and privacy wording have been reviewed together. The main site's “not saved” statement applies to the current single-page calculator, not to this separate prototype.

## 4. Hosting and browser limitations

This review only describes the repository source. It does **not** establish:
- whether the deployed Netlify response sets cookies or other browser storage;
- what request, security or diagnostic logs Netlify generates, retains or makes available;
- whether Netlify or other infrastructure performs additional processing outside the page source;
- whether browser extensions, autofill, browser history, clipboard managers or the visitor's own device retain information;
- whether the production deployment currently matches the reviewed Git revision.

Do not publish an absolute claim such as “the website collects no data” or “the website uses no cookies” based on this source review alone.

## 5. Security headers currently configured

The reviewed `netlify.toml` configures:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`

These are configuration declarations, not proof that the live response currently sends them. Verify the deployed response before making public security claims.

## 6. Independent static and calculation checks completed

- Confirmed root and public homepage source are the same Git blob in the reviewed main revision.
- Searched public homepage source for storage, cookie, network submission and third-party embed patterns listed above.
- Reviewed the calculator submit, copy and print handlers.
- Reviewed Netlify publish and build configuration.
- Confirmed main's public directory currently has no crawler files.
- Inspected the separate `multipage/` prototypes and confirmed that the calculator uses `localStorage`; it is not linked from the current homepage and is outside the Netlify publish directory.
- Independently cross-checked the calculator's BigInt/ceiling-division formula against seven cases: default inputs, all three presets, zero-cost boundary, one-penny rounding and the 90% margin boundary. All seven expected arithmetic outputs matched. A dependency-free Node regression harness with twelve interaction tests has also been added to draft PR #25, covering presets, calculation, proposed-price comparison, stale-result handling, reset and invalid input. The latest GitHub Actions job terminated with no workflow steps recorded. The harness has not yet been executed by CI; do not count those twelve tests as passed until a runner executes them.

## 7. Required follow-up before privacy notice publication

1. Inspect the live production domain in a clean browser profile.
2. Record response headers, cookies, local/session storage, IndexedDB and all network requests before and after using the calculator.
3. Test the calculator's calculate, reset, preset, copy and print flows without submitting any data to a server.
4. Confirm the production deployment corresponds to the intended Git revision.
5. Inspect Netlify account settings, applicable data-processing terms, subprocessors, log access and retention.
6. Update the privacy notice only from the verified live behaviour and confirmed provider terms.

## 8. Release boundary

This document is internal only. It does not change public HTML, calculator behaviour, Netlify configuration, customer data collection or deployment. The Google verification, canonical URL, Open Graph URL, `robots.txt` and `sitemap.xml` changes remain in draft PR #25 and are not live.

## 9. PR #25 candidate source recheck — 14 December 2026

**Candidate reviewed:** branch `calderform/google-search-console-verification-2026-12-07`, homepage blob SHA `1fc52c0366432bd3412f0882160e4d6004d36997`. Root `index.html` and `public/index.html` resolve to the same blob. This is an unmerged candidate, not the current production site.

Observed in the candidate homepage source:
- Calculator inputs remain in the page form and JavaScript calculation flow. No `fetch`, `XMLHttpRequest`, `sendBeacon`, `localStorage`, `sessionStorage`, IndexedDB or `document.cookie` usage was found in the reviewed homepage source.
- No external script include, iframe, analytics tag or advertising tag was found in the reviewed homepage source. This is a source-level observation only.
- The feedback and general-contact routes are `mailto:` links. The feedback link does not attach or automatically send the calculation; the page explicitly says the visitor's calculation is not attached or sent automatically.
- The homepage says only the free calculator is available. Other product ideas are described as research/private testing and unavailable to buy. No JobDesk customer-access or paid-product availability claim was found in the reviewed snippets.
- The candidate's FAQ provides the confirmed Gmail address for general enquiries, support, feedback, privacy questions and complaints, and says no response time is guaranteed.
- The candidate includes the existing estimate disclosure that the estimated surplus is not take-home pay or guaranteed profit and is before tax and unlisted costs.

Candidate source checks are consistent with the narrow privacy statement that calculator figures are not intentionally transmitted to or persisted by Calderform's homepage code. They do not establish the behaviour of Netlify's delivery/logging layer, Google/Gmail processing, browser extensions or the actual deployed site.

**Publication gap:** the reviewed candidate has no linked privacy notice or website terms page. The internal drafts are not approved for publication and contain unresolved operator identity/address, provider configuration, retention and legal-review items. The candidate also has not been verified in a genuine Netlify Deploy Preview or fresh live browser/network audit.

**Verification boundary:** this recheck is source inspection only. It does not certify legal compliance, security, live cookie behaviour, hosting retention or production equivalence. Keep the public site unchanged and the PR draft/unmerged until the existing release gates are satisfied.

## PR #25 candidate source recheck — 17 December 2026

A fresh read-only inspection was performed against `public/index.html` on branch `calderform/google-search-console-verification-2026-12-07`. Retrieved Git blob SHA: `1fc52c0366432bd3412f0882160e4d6004d36997`.

### Observed source facts

- One HTML form exists: `<form id="calc">`. It has no configured server submission action in the opening tag.
- One inline script block; no external script source.
- No iframe found.
- No source references found for `fetch()`, `XMLHttpRequest`, `sendBeacon`, `localStorage`, `sessionStorage`, IndexedDB or `document.cookie`.
- No matches found for common analytics/advertising integrations checked: Google Analytics/gtag/Tag Manager, Meta Pixel, Hotjar or Microsoft Clarity.
- Three `mailto:` links use `calderform.digital@gmail.com`: calculator feedback and two general contact links. The feedback template asks users not to include customer records or sensitive information.
- No privacy-notice or terms link found in the candidate homepage source.
- Candidate source contains the business mailbox, not the older personal Gmail address.

### Interpretation and limits

This supports only a narrow statement about the inspected HTML source: the calculator is client-side in this candidate and no obvious analytics or calculator-data network submission integration was found in the scanned source. It does not prove that the deployed site is identical, that the hosting provider processes no technical data, that email-provider processing is absent, or that browser extensions/network infrastructure do not process information. It is not a live browser/network/cookie audit, penetration test, legal compliance assessment or deploy-preview check.

The email feedback path is visitor-initiated and opens the visitor's email client. Do not describe it as a monitored support service or promise a response time until an owner-controlled checking routine is agreed.

### Release consequence

The source privacy scan does not clear the publication gate. The candidate still lacks linked privacy and terms pages, and the public release output still does not contain those internal drafts. The operator identity/geographical address, hosting and email processing/retention, ICO fee self-assessment and hosted/browser verification remain unresolved. Keep PR #25 draft/unmerged and do not deploy.
