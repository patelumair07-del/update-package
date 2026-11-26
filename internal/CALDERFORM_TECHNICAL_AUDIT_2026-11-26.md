# Calderform Technical Audit — 26 November 2026
**Scope:** JobDesk v0.10 source and Calderform public-site source  
**Repository:** `patelumair07-del/update-package`  
**Audit type:** Static source review plus review of the existing QA report. No production changes made.

## Executive result

**JobDesk v0.10 source is promising, but the paid release is not yet independently release-certified.**

The source file `jobdesk.html` was retrieved from the user's Library (28,477 bytes; Library file ID `file_00000000072c82108cd8805a3102d871`). The embedded JavaScript was extracted and passed `node --check` with no syntax diagnostics.

The existing `TEST_REPORT.txt` records 41 passing assertions:
- 31 baseline checks, including quote calculation, save, actuals, CSV, JSON backup, merge/replace restore, conflict handling, malformed backup rejection, print, mobile overflow, stale-write protection and no JS errors.
- 10 additional checks, including reproducing the v0.9 compatibility failures, disabling `replaceChildren`/`replaceAll`, CSV formula protection, storage failure warning and retained committed records.

Important limits in that report:
- It used Chromium 144 with selected APIs disabled, not an actual Chromium 83 installation.
- File navigation was blocked in the test environment.
- Local storage was simulated.
- No physical-device testing was performed.

A further attempt to launch local headless Chromium in this environment timed out. It is not counted as a pass or fail for JobDesk behaviour.

At the time of the initial audit, the exact ZIP had not been located. It was subsequently recovered from the Library on 26 November 2026 and verified; see the dated addendum below. Interactive browser testing remains blocked in this environment.

## JobDesk source review

### Verified positive design choices

1. **Calculation uses integer-cent arithmetic.** The calculation uses BigInt for intermediate values, rounds labour and contingency to the nearest penny, and rounds the final quote up to a penny. This avoids common binary floating-point money errors.
2. **Margin is calculated as a share of price.** The formula uses price = cost / (1 - target margin), rather than treating margin as markup.
3. **Financial labels are mostly cautious.** The app calls results estimated cost, estimated surplus, actual revenue and actual total cost. It warns that tax, VAT and general overhead are excluded unless manually included.
4. **No customer contact data is required.** Job labels are limited and the footer advises against entering customer names/contact details.
5. **Local storage failures fail closed.** Invalid or inaccessible saved data disables writing rather than silently replacing it.
6. **Stale-write protection exists.** Before saving, the app compares current storage with the last-read raw value and blocks writes if another tab changed it.
7. **Restore has sensible safeguards.** JSON schema/version is checked, records are normalised, merge avoids overwriting conflicting IDs, replace requires confirmation, and import size/job-count limits exist.
8. **CSV output quotes fields and prefixes formula-like text.** The export includes estimates and actual totals.
9. **The quote print view hides internal cost/margin data.** The customer-facing print sheet only displays the proposed price and optional scope/business details.
10. **Accessibility foundations exist.** Native labels, visible focus styles, status regions, responsive layout and semantic controls are present.

### Remaining product limitations (not all are defects)

| Area | Current behaviour | Consequence |
|---|---|---|
| Actual-cost detail | Records only total actual revenue and total actual cost | Cannot explain whether labour, materials or travel caused an overrun |
| Dates | Job record schema has no created/completed date | No date-based filtering, trend analysis or dated CSV history |
| Customer/job identity | One short free-text job label; no customer record | Not a CRM; repeated customers/jobs cannot be reliably linked |
| Cost completeness | User enters total actual cost manually | Actual surplus is only as complete as the operator's input |
| Storage | Browser localStorage, not cloud sync | Data can be lost if browser/site data is cleared; migration needs backup/restore |
| Capacity | 1,000 saved jobs | Adequate for a small offline tool, but an explicit ceiling |
| Reporting | Aggregate performance across recorded actuals | No per-cost-category variance or date trends |
| Tax/VAT | Excluded from calculations | Must not be marketed as an accounting or tax solution |

### Priority follow-up checks

**P0 — before commercial release**
- Obtain the exact release ZIP and compare its extracted HTML byte-for-byte with the approved source.
- Record ZIP SHA-256 and file inventory; ensure no unexpected files or secrets.
- Run the full suite against the ZIP, not only the loose HTML.
- Run an actual supported older Chromium build (the minimum supported version must be named) and a current Chrome/Chromium build.
- Test on a real Chromebook and at least one mobile device if mobile compatibility is to be claimed.
- Verify persistence with actual browser restarts and same-file reopen; simulated localStorage is insufficient.
- Verify CSV opens in Excel/LibreOffice and print output in a real print preview/PDF flow.
- Test backup recovery from another browser profile and a different file path.
- Record all tests with build hash, browser version, OS, date and evidence.

**P1 — customer validation before feature work**
- Ask owners whether they need a breakdown of actual labour/material/travel or only a total.
- Ask whether dated job history and repeat-job comparisons matter.
- Confirm whether users can reliably capture actual costs at the end of a job.
- Observe at least two owners completing the workflow without coaching.

**P2 — candidate next feature only if validated**
- Preserve the original estimate snapshot.
- Add separate actual labour/time and cost categories only where users can provide reliable inputs.
- Show quoted-vs-actual variance with explicit missing-data handling.
- Add dates and date-based reports only if they are part of the demonstrated workflow.
- Never label incomplete figures as full net profit.

## Calderform public website review

The source retrieved from the private repository is the public beta 0.11 `index.html`. The live Netlify URL could not be retrieved through the available web reader, so this is a source review, not a live browser visual audit.

### What is working

- The page has a clear top-level promise and a free calculator CTA.
- The product is clearly marked as private testing and not accepting payments.
- The £9.99 price is described as proposed, not a confirmed offer.
- The page explains that the full product is not yet available.
- The demo explains margin versus markup and uses fictional examples.
- The principles section explicitly avoids claiming independent Sharia certification.
- The FAQ is candid about local storage, browser support, tax limitations and pre-launch support/refund details.

### Issues to address before commercial activation

**P0 — trust and legal readiness**
1. There is no published contact route. The footer says contact details will be added before activation.
2. There is no dedicated privacy notice linked in the navigation/footer. The FAQ only gives a short explanation of demo inputs and hosting technical data.
3. Trader/controller identity and required business disclosures remain unresolved.
4. Refund, delivery and support terms are explicitly deferred until before sales. That is acceptable for a pre-launch page, but blocks paid activation.
5. Do not enable non-essential analytics/tracking until the privacy notice and lawful basis/consent requirements are resolved.

**P1 — positioning and conversion**
1. The target audience is broad: cleaners, mobile detailers and other service businesses. Pick a primary audience for the launch page once interviews identify it.
2. The page has seven navigation links for a single-product pre-launch page. Consider reducing to Product, Demo, Guide and FAQ, with secondary content lower down.
3. The URL is a generic Netlify subdomain rather than a branded Calderform domain. A custom domain would improve trust, but only pursue it when affordable and when legal/contact details are ready.
4. The feedback section asks questions but provides no way to submit answers. It correctly says feedback is not sent or stored; make the next action explicit (e.g. a permission-based interview invitation) only when an approved contact route is ready.
5. Clarify that the free demo's inputs differ slightly from the downloadable toolkit's fields; the demo groups expenses as "Other costs", while the toolkit separates materials and travel/other.

**P2 — later polish**
- Add a short visual workflow (estimate → save job → record actuals → export/backup).
- Add a concise "what JobDesk does not do" panel to pre-empt confusion with CRM/accounting software.
- Add a clear version/compatibility panel once supported browsers are verified.
- Replace generic repeated marketing language with segment-specific examples after the first customer interviews.

## Recommended next execution sequence

1. Secure and hash the exact v0.10 ZIP; if unavailable, obtain it from the user rather than reconstructing a release.
2. Re-run regression checks against the ZIP.
3. Fix only proven defects; do not expand features yet.
4. Produce a website copy/layout revision as a separate draft, not a live deployment.
5. Resolve contact, privacy, trader identity, support, delivery and refund readiness.
6. Revisit product roadmap after five owner interviews.

## Release decision

**Status: HOLD — private testing only.**

The current evidence supports continuing QA and customer discovery. It does not support opening paid sales or claiming full cross-browser/physical-device compatibility.

Last updated: 26 November 2026.


## Addendum — recovered v0.10 archive verification (26 November 2026)

The exact original Library artifact `JobDesk_v0.10_Private_RC.zip` was recovered; no replacement archive was created.

- Archive size: 11,801 bytes.
- ZIP integrity: `unzip -t` passed; no corrupt members reported.
- SHA-256: `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`.
- Inventory: `jobdesk.html` (28,477 bytes) and `START_HERE.txt` (3,733 bytes); two files only.
- Extracted `jobdesk.html` compared byte-for-byte equal to the separately stored reviewed source.
- Extracted HTML SHA-256: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`.
- One inline JavaScript block extracted; `node --check` passed.
- Static scan found zero `replaceChildren(` and zero `replaceAll(` occurrences.
- The included `START_HERE.txt` correctly labels the package a pre-sale test candidate and documents local-storage, backup, restore and compatibility limitations.

A fresh attempt to run the local headless Chromium binary against the extracted file timed out after 25 seconds without producing a DOM dump. This is an environment/browser-launch failure, not a JobDesk pass or a demonstrated application defect. Do not count it as a functional test.

### Updated release gate

**Archive identity/integrity: PASS. Static source checks: PASS. Interactive browser and real-storage tests: NOT RUN / BLOCKED. Commercial release: HOLD.**

Next action is to obtain a functioning browser test environment or perform the documented manual test on the user's Chromebook. Do not modify the v0.10 source or upload it to Payhip until that test is complete. No production files or public website were changed by this addendum.
