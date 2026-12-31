# JobDesk v0.10 — source and data-flow audit

**Review date:** 31 December 2026  
**Source:** archived conversation attachment `jobdesk.html` (not a file tracked in the Calderform website repository)  
**File size:** 28,444 bytes  
**SHA-256:** `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`  
**Inline JavaScript SHA-256:** `72301bdfdd476a372f65c2dc0d11e069cae85c418ced2a512c43d0928fad06db`  
**Release state:** private/HOLD; audit only, no changes to the application source.

## 1. Source identity and syntax

- One HTML document, one inline JavaScript block.
- No external script tags found.
- Inline script extracted and checked with `node --check`: passed.
- 28 core function/arrow-function declarations identified.
- No application code was modified by this audit.

The source is an archived attachment. Its hash identifies this exact reviewed copy only. It does not prove that this is the newest or authoritative JobDesk build. The Calderform public website repository tree inspected during this review contains the calculator and a multipage website, but no tracked `jobdesk.html` file. JobDesk therefore needs a deliberate source-of-truth decision before future changes.

## 2. Data flow

### Persistent data

- Storage key: `calderform-jobdesk-v1`.
- Browser storage API: `localStorage`.
- Initial load reads the key, parses JSON, validates the complete record list and normalises supported fields.
- Invalid or unreadable stored data sets the application to read-only rather than silently replacing the record.
- Writes first compare the current stored string with the last-read raw string. If another tab changed it, writes stop.
- A successful write stores JSON and reads it back before updating the in-memory snapshot.
- Storage exceptions or failed read-back stop writes and display recovery messaging.
- A temporary storage probe writes, reads and removes a separate probe key. It does not prove persistence after browser restart.

### Record schema observed in source

Each job has:
- String ID matching a restricted alphanumeric/hyphen pattern, maximum 80 characters.
- Non-empty label, maximum 80 characters.
- Six numeric estimate inputs.
- Either null actuals or actual revenue and cost as bounded non-negative safe integers (pence).

The complete list is limited to 1,000 records. Imported JSON is restricted to schema version 1 and supported fields are copied into a canonical record shape.

### Exports and recovery

- JSON backup includes schema version 1 and the jobs array.
- CSV export includes job label, estimate inputs and actual values.
- CSV cell escaping prefixes formula-leading characters and quotes/escapes CSV content.
- Raw stored data rescue downloads the current storage string as plain text.
- Merge adds new IDs, skips identical records and retains current conflicting IDs.
- Replace explicitly removes the current in-memory list after confirmation.
- Imports larger than 2 MB are rejected.
- Merge is refused if the resulting list exceeds 1,000 jobs.

### Network and browser APIs

Static source scan found:
- No `fetch()`.
- No `XMLHttpRequest`.
- No `sendBeacon()`.
- No external URL references in the HTML source.
- No `sessionStorage`.
- No `innerHTML`, `outerHTML` or `insertAdjacentHTML`.
- No cookies API or service worker registration.
- Uses browser localStorage, Blob/object URLs, DOM element creation, download anchors, `window.print()`, and confirmation dialogs.

This is a source-level finding only. It does not prove the behaviour of a future hosted wrapper, browser extensions, operating-system backups, hosting access logs or the user's wider device.

## 3. Security and data-safety observations

### Positive controls observed

1. User-entered text is assigned through `textContent` or text nodes; no HTML-string insertion API was found in the inline script.
2. Imported records are validated before they are accepted.
3. Unknown job fields are stripped when records are normalised.
4. CSV export includes formula-injection handling.
5. Customer-facing print output is constructed separately from internal job records and does not include the estimate's labour/cost/margin metrics.
6. Storage write conflicts and failures cause writes to stop rather than intentionally overwrite unknown data.
7. The interface warns users not to enter client names or contact details.

### Remaining risks / unknowns

1. **No cryptographic protection at rest.** LocalStorage is not encrypted by this application. Anyone with access to the same browser profile/device may be able to inspect its contents.
2. **No authentication or user separation.** This is a single-browser local utility, not a multi-user system.
3. **No automatic backup.** Clearing site/browser data, profile loss, device failure or storage corruption can remove records.
4. **Origin and file-delivery behaviour not established.** Local file origins and localStorage persistence can vary by browser and delivery method. The exact supported distribution method must be fixed and tested.
5. **No cross-device synchronisation.** The source contains no network transport or cloud-sync implementation.
6. **No automated data-retention control.** Users must manage their own stored jobs and backups.
7. **Print output needs real inspection.** Source-level separation is promising but does not replace actual print-preview/PDF verification.
8. **Manual accessibility review remains outstanding.** Source structure alone cannot establish screen-reader quality.

## 4. Calculation model review

The estimator converts inputs into integer pence and uses BigInt for the core arithmetic. The observed calculation:
- Converts hours to quarter-hour units.
- Converts hourly rate and cost values to integer pence.
- Rounds labour to nearest penny using half-up integer arithmetic.
- Adds material and other costs.
- Calculates contingency using integer arithmetic.
- Calculates price from the target gross margin using ceiling division.
- Reports surplus as price minus estimated cost.

The UI labels labour as the value of the user's time and explicitly says this is not an accounting or tax calculation. This audit did not independently re-prove every numeric boundary or business assumption; the historical test report covers some arithmetic and input cases, and a separate controlled calculation test is still required.

## 5. Priority findings

| Priority | Finding | Required action |
|---|---|---|
| Critical release gate | Exact authoritative source and delivery origin are unknown | Identify the canonical source/build and freeze a release candidate |
| High | LocalStorage is not an automatic backup or encrypted database | Keep warnings explicit; complete recovery tests; do not imply cloud safety |
| High | File movement/browser profile behaviour is unverified | Test exact intended delivery method across supported browsers |
| High | Real print privacy/format has not been visually accepted | Inspect actual print preview and saved PDFs |
| Medium | No real screen-reader evidence | Complete keyboard and screen-reader acceptance |
| Medium | Local data can be inspected by someone with browser-profile access | Document shared-device risk and minimise personal data |
| Medium | No cloud sync or multi-user workflow | Keep this limitation explicit; do not add sync without separate approval |

## 6. Evidence status

| Check | Result |
|---|---|
| Exact archived file SHA-256 calculated | PASS |
| Inline JavaScript extracted | PASS |
| `node --check` | PASS |
| No external script tags in archived file | PASS |
| No network request APIs found in inline source | PASS |
| No HTML-string insertion APIs found in inline source | PASS |
| localStorage read/write path identified | PASS |
| Import/export and conflict handling identified | PASS |
| Real file/browser persistence | NOT TESTED |
| Physical-device layout | NOT TESTED |
| Real PDF/print inspection | NOT TESTED |
| Screen-reader acceptance | NOT TESTED |
| Current authoritative source confirmed | NOT ESTABLISHED |

## 7. Decision

The inspected v0.10 source is a substantial local-first prototype with thoughtful data validation, backup/restore and failure-handling mechanisms. It is not release-ready on the evidence available.

**Keep JobDesk private/HOLD.** Do not alter the source or advertise it as a secure cloud product. The immediate task is to locate and confirm the authoritative source, then run the real-browser acceptance plan against that exact build.
