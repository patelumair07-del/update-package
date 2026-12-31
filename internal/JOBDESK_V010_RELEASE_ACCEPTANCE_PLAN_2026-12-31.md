# JobDesk v0.10 — release acceptance plan

**Prepared:** 31 December 2026  
**Status:** Internal test plan only — JobDesk remains private/HOLD  
**Baseline inspected:** archived `jobdesk.html` v0.10 and `TEST_REPORT.txt` from 26 November 2026  
**Purpose:** Close the gap between simulated browser checks and reliable use on an actual supported browser/device.

## Baseline evidence

The archived HTML is 28,477 bytes and contains one inline JavaScript block (15,930 bytes), with no external script references. A Node.js syntax check of the extracted inline script passed during this review.

The archived test report records 41 checks (31 primary plus 10 compatibility/fault-injection checks). It used Chromium 144, simulated localStorage, captured downloads and a print stub. It explicitly says real file navigation was blocked and no physical-device testing was performed.

A fresh attempt in this review to navigate Chromium to the materialised local file and to a temporary localhost test server was blocked by the execution environment with `ERR_BLOCKED_BY_ADMINISTRATOR`. No live browser acceptance result is claimed from that attempt. The Node syntax check is not a substitute for browser testing.

## Test environment to use when authorised

- Supported desktop: current stable Chromium/Chrome and Firefox.
- Supported operating systems: record exact OS and browser versions used.
- File delivery method: test the exact intended user delivery method, not only a developer preview.
- Clean profile: new browser profile with no pre-existing JobDesk storage.
- Existing-data profile: a separate profile containing a known test dataset.
- Downloads: inspect actual JSON and CSV files on disk.
- Printing: inspect actual print preview and saved PDF, not only whether `window.print()` was invoked.
- Device widths: 1280, 1024, 768, 390, 375 and 320 CSS pixels; at least one real mobile device if mobile is claimed as supported.

Do not add real customer data to test. Use synthetic records only.

## Acceptance matrix

| ID | Area | Procedure | Pass condition |
|---|---|---|---|
| JD-01 | Clean launch | Open the exact packaged build in a clean profile | No uncaught errors; correct product/version shown; estimate screen usable |
| JD-02 | Calculation | Use a fixed set of known input values and independently calculate expected pence values | Displayed price, cost, contingency and surplus match expected rounding |
| JD-03 | Input boundaries | Test minimum, maximum, invalid, blank, fractional and step-mismatch values for all six numeric inputs | Invalid values cannot be saved or printed; valid boundary values behave predictably |
| JD-04 | Storage probe | Run the browser storage check | Clear success/failure message; probe leaves no permanent test key |
| JD-05 | Save and reopen | Save a synthetic job, close the browser completely, reopen the same delivered build/profile | Job is still present and unchanged |
| JD-06 | File movement | Back up, move/extract the build to a different folder and reopen | Product clearly explains whether the old records remain available; no silent assumption of portability |
| JD-07 | Browser/profile change | Open in a second browser and a clean profile | No claim that local records synchronise; backup/import route is understandable |
| JD-08 | Actuals | Record actual revenue and total cost for a saved job | Job status, actual surplus and performance summaries update correctly |
| JD-09 | Search/filter | Search labels and filter estimate-only vs actuals-recorded jobs | Correct records appear; totals remain clearly described as all-record totals |
| JD-10 | Edit/reuse | Edit a job and reuse an estimate | Edit changes only the intended job; reuse does not silently overwrite the source |
| JD-11 | Delete | Delete a synthetic job and reload | Deleted record stays deleted; confirmation is clear |
| JD-12 | JSON backup | Download a backup and inspect the file | Valid JSON, correct schema/version, all supported fields present |
| JD-13 | JSON merge | Import backup with new, identical and conflicting IDs | New jobs are added; identical jobs skipped; conflicts keep current records; no silent overwrite |
| JD-14 | JSON replace | Import into a disposable profile using Replace | Explicit warning; only confirmed replace changes the data |
| JD-15 | Invalid imports | Test malformed JSON, wrong schema, duplicate IDs, invalid values and files over the size limit | Import rejected; existing records unchanged |
| JD-16 | CSV export | Export records containing commas, quotes, newlines, Unicode and formula-like labels | CSV opens correctly; quoting/encoding preserved; formula-like cells are neutralised |
| JD-17 | Print privacy | Print a customer estimate with internal costs and margin populated | Customer output contains price/scope only; internal labour value, cost, contingency and margin are absent |
| JD-18 | Print accuracy | Inspect print preview and saved PDF | No clipped text, missing fields, blank pages or hidden content |
| JD-19 | XSS/text safety | Use HTML-like text in job labels and scope fields | Text is displayed literally; no injected elements or script execution |
| JD-20 | Storage failure | Simulate quota/read/write failure and stale-tab updates | Writes pause safely; existing data remains recoverable; warnings are visible |
| JD-21 | Large dataset | Import/export 1,000 valid jobs | No crash; output is complete; user receives clear limit feedback |
| JD-22 | Responsive layout | Inspect all target widths and a real mobile device | No horizontal overflow or inaccessible controls at any claimed supported size |
| JD-23 | Keyboard | Complete core estimate/save/record/export workflow without a mouse | Logical focus order; visible focus; controls reachable and operable |
| JD-24 | Screen reader | Inspect headings, labels, errors, status messages, dialogs and dynamic job cards | Names/roles/states and important updates are announced correctly |
| JD-25 | Network/privacy | Inspect requests, browser storage, cookies and permissions in the intended delivery mode | Actual behaviour documented; no unapproved transmission or tracking |
| JD-26 | Recovery instructions | Ask a tester to follow the backup/restore instructions without coaching | They can create and restore a backup without losing the original data |

## High-risk release blockers

1. **Local-only data loss:** records are stored in browser localStorage and can be lost if browser data is cleared. There is no cloud sync or automatic backup.
2. **File/origin dependency:** the UI warns that records may not carry over when the file is moved or the browser changes. The exact delivery model must be fixed before users are told how to rely on saved jobs.
3. **Recovery complexity:** Merge is safer than Replace, but users can still misunderstand import modes. The backup must be kept outside the browser storage location.
4. **Customer-facing print output:** internal cost and margin must never leak into a customer estimate.
5. **No real-device evidence:** the historical report did not establish physical-device behaviour or assistive-technology acceptance.
6. **Scope boundaries:** no tax/VAT calculation, general overhead allocation, invoicing, customer CRM or cloud backup should be implied.

## Evidence capture template

For every test, record:

- Test ID and date/time.
- Exact product file/version and SHA-256.
- OS, device, browser and version.
- Starting profile state (clean/existing).
- Synthetic input dataset identifier.
- Expected result and actual result.
- Pass/fail/blocked.
- Screenshot or exported test artefact where useful.
- Defect reference and retest outcome.

## Exit criteria

JobDesk can only be reconsidered for a release decision when:

- All critical data integrity, backup/restore, print privacy and calculation tests pass.
- The supported delivery method is fixed and its storage behaviour is understood.
- Real browser testing is complete on the declared supported platforms.
- Manual keyboard and screen-reader checks have been completed.
- All known limitations are written in plain language.
- Privacy/security and support implications are reviewed.
- The owner explicitly changes the current HOLD decision.

A passing automated suite alone does not satisfy these criteria. No public release or paid offer is authorised by this plan.
