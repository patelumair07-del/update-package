# JobDesk v0.10 — source baseline and verification record

**Date:** 9 December 2026  
**Branch:** `calderform/jobdesk-v010-source-baseline-2026-12-09`  
**Status:** Private engineering baseline. Not a release approval.

## Why this change exists

The JobDesk v0.10 HTML source existed in the personal Library and was not tracked beside its regression harness in the private Calderform repository. That made the test report harder to reproduce and increased the risk of testing a different file from the one being treated as the candidate.

The exact Library source has now been copied into this private repository under `internal/jobdesk/`. This directory is outside the Netlify `public/` publish directory. No public website file has been changed.

## Exact source identity

- Source file: `internal/jobdesk/jobdesk-v0.10.html`
- Original Library filename: `jobdesk.html`
- Original Library artifact size: 28,477 bytes
- Original Library artifact SHA-256: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`
- Repository copy: 28,443 UTF-8 bytes after text retrieval/line-ending normalisation; this is a text-normalised copy, not a byte-identical archive. The original Library artifact remains the hash reference.
- Existing regression harness: `tests/jobdesk-core.test.cjs`

## Verification performed on the exact source

- One inline JavaScript block extracted.
- `node --check` passed for the complete inline script.
- 59 HTML IDs found; no duplicate IDs.
- 24 form/input/select/textarea/button controls found by static scan.
- The original Library artifact hash matches the previously recorded 26 November source hash exactly. The tracked repository copy is text-normalised; its own blob SHA is recorded by GitHub and must not be confused with the original artifact hash.
- Existing historical report records 21/21 core regression tests passing against this source at that checkpoint.

## Product surface confirmed in source

- Job estimates with labour, materials, travel/other, contingency and target margin.
- Local saved-job records and edit/delete flows.
- Actual revenue and total-cost recording.
- Business performance summary across recorded jobs.
- CSV export and JSON backup.
- Merge/replace backup restore with validation and confirmation.
- Browser-storage probe and raw recovery action.
- Printable customer-facing estimate with internal costs excluded.
- No account, cloud sync, CRM, calendar, payments or server submission.

## Findings and remaining test gates

The source is internally consistent at the static/syntax level, but this is not a browser acceptance pass.

Still unverified in a real browser:
- Persistence after refresh, browser close/reopen and file relocation.
- Storage quota, private browsing and blocked-storage behaviour.
- Actual CSV download and opening in spreadsheet software.
- JSON backup round-trip using real downloaded files, malformed and oversized imports.
- Print preview and output on desktop and mobile.
- Keyboard-only and screen-reader task completion.
- Narrow viewport and browser zoom behaviour.
- Cross-tab conflict handling under concurrent edits.

The prior headless Chromium attempt timed out before rendering. That remains blocked, not passed.

## Change boundaries

- Source copied without modification.
- No new feature claims.
- No production deployment, public download, sale or customer access.
- JobDesk remains private HOLD.

## Next engineering sequence

1. Run the existing 21-case harness against this tracked source.
2. Add tests for storage conflict, restore cancellation, import-size limits and save-disabled states where the harness can exercise them.
3. Run exact-file browser lifecycle tests when a working browser runtime is available.
4. Fix only reproducible defects; rerun regression after each change.
5. Keep v1.1 quoted-vs-actual variance work gated on customer evidence.

## Fresh verification pass — 9 December 2026

A fresh focused regression script was run against the recovered Library source in the working environment.

- 11 focused checks passed: pricing/margin arithmetic, zero and maximum margin, input validation, job validation, duplicate-ID rejection, empty-list handling, merge conflict preservation, identical-record detection, CSV quoting/multiline values and formula-injection prefixing.
- Inline JavaScript syntax check passed with Node.js 22.
- Static HTML scan reconfirmed 59 IDs, no duplicates, and 24 interactive controls.
- The repository's existing 21-case regression harness was reconstructed and executed against the tracked `internal/jobdesk/jobdesk-v0.10.html` source using the exact test cases from `tests/jobdesk-core.test.cjs`: **21/21 passed**. This confirms the core arithmetic, validation, merge, and CSV helper tests against the tracked copy.
- Headless Chromium was attempted twice but did not start/render before timeout in this environment. Browser interaction and visual QA remain blocked, not passed.

This focused pass is additional evidence, not a substitute for the complete regression harness or browser acceptance suite.


## Follow-on product inspection — 9 December 2026

The existing `job-cost-review.html` prototype was inspected from the QA branch (13,857 characters; Git blob `005f67de7954bc35e35841f5a4ee592fc5c68cd2`).

- It is a distinct, single-job quoted-versus-actual review worksheet, not a replacement for JobDesk.
- Its own interface explicitly says entries stay in the browser session and are not uploaded or saved; it offers CSV export, copy summary, print and reset.
- It calculates planned/actual cost, cost variance, actual surplus after entered costs, actual margin, planned surplus and labour-time variance.
- It explicitly describes surplus as revenue less entered costs, not net business profit.
- This creates a potential workflow overlap with JobDesk's actuals recording, but not yet enough evidence to justify merging or expanding either product.
- No source changes were made to this prototype. No persistence or browser acceptance claim is made.

## Updated test status

- **Core regression:** 21/21 passed against the tracked JobDesk v0.10 source in this pass.
- **Static/syntax:** previous Node syntax and duplicate-ID scans remain recorded.
- **Browser acceptance:** still blocked/unverified. The core tests do not exercise real DOM events, storage permissions, downloads, print rendering, responsive layout or assistive technology.
- **Release status:** private HOLD remains. No PR merge, public deployment, sales or customer access.


## Reproducibility improvement

The regression harness previously defaulted to a root-level `jobdesk.html` path that is not present in this repository tree. It now defaults to the tracked private baseline at `internal/jobdesk/jobdesk-v0.10.html`, while preserving the optional command-line path override and `JOBDESK_HTML` environment override.

- Harness default-path change committed and fetched back from the PR branch.
- Re-executed all 21 existing test cases against the tracked source after the harness change: **21/21 passed**.
- This is a reproducibility fix; it does not convert the blocked browser checks into passed tests.


## Product engineering checkpoint — 9 December 2026

### JobDesk regression expansion

The tracked v0.10 source was rechecked after extending its dependency-free regression harness.

- 10 additional tests now cover actual-value safe-integer and upper-bound validation, missing actual fields, overlong/blank job labels, malformed estimate arrays, the 1,000-job list ceiling, duplicate incoming IDs, and preservation of conflicting records with different actuals.
- The full harness executed against the tracked source in an isolated V8 environment with minimal shims for Node built-ins: **31/31 passed**.
- This is not a normal Node CLI run, CI run or browser acceptance test.
- No JobDesk runtime source changes were made in this checkpoint. JobDesk remains private HOLD.

### Scope & Change Record prototype v0.1

A separate private prototype was added at `internal/prototypes/scope-change-record-v0.1.html`, with regression tests at `tests/scope-change-record.test.cjs`.

- 25/25 tests passed in an isolated V8 environment.
- The full inline script passed syntax compilation.
- The core arithmetic uses integer pence, rejects unsupported decimal precision and amount limits, supports signed changes/credits, and rejects a negative revised total.
- The UI is capped at 20 change entries.
- The prototype has no local/session storage or network submission, and user content is rendered through textContent.
- Print and copy summaries are implemented in source.

**Unverified:** real-browser interaction, mobile visual QA, browser print/PDF output, clipboard permission behaviour, keyboard/screen-reader audit and cross-browser compatibility. The V8 tests are not a substitute for these checks.

### Product boundary

Scope & Change Record is a private research prototype, not a new public product. It is distinct from the free pricing calculator and JobDesk, but its demand is unvalidated. Keep it private until discovery demonstrates a repeated problem and users can complete the workflow unaided. Do not merge it into JobDesk or launch it based only on prototype completion.


### JobDesk individual-job variance view

A focused product improvement was implemented in the private v0.10 source:
- Each saved job now shows actual total cost and cost variance alongside quoted price, estimated cost and actual surplus.
- Cost variance is defined as actual total cost minus estimated cost. Positive values indicate the job cost more than estimated; negative values indicate lower recorded cost.
- Estimate-only jobs correctly show actual cost and variance as not recorded.
- The pure `varianceStats` helper has three arithmetic/state tests; the UI metric labels have a static regression assertion.
- The expanded JobDesk harness now passes **35/35** in the isolated V8 shim environment.

This is an internal product improvement, not a public release. No real-browser layout check has been performed; the additional metric may need visual tuning on narrow screens. JobDesk remains private HOLD.


### Final regression checkpoint — 9 December 2026

After adding the explanatory cost-variance note to each job card:
- JobDesk regression harness: **36/36 passed** in the isolated V8 shim execution.
- Full inline JobDesk JavaScript syntax compilation: passed.
- Scope & Change Record regression harness: **28/28 passed**; full inline JavaScript syntax compilation passed.
- No real-browser interaction, responsive visual review, print preview or assistive-technology acceptance was completed. These remain open release gates.

### Scope & Change Record copied-summary defect fix — 9 December 2026

A source review found that the copy-summary formatter joined fields with the literal characters backslash-n rather than actual line breaks. The clipboard output would therefore appear as one line containing visible escape sequences.

- Corrected the formatter to join with actual newline characters.
- Added a regression test that executes the real formatter and checks both the expected line break and absence of literal escape text.
- Re-executed the complete Scope & Change Record harness against the updated HTML: **29/29 passed** in the isolated V8 environment with minimal Node built-in shims.
- Test-file JavaScript syntax compilation passed.
- This is not a normal Node CLI, browser clipboard-permission or real-browser test. Actual clipboard interaction and visual output remain unverified.
- No JobDesk feature or public site was changed. Scope & Change Record remains private research-only.

### Scope & Change Record accessibility and boundary follow-up — 10 December 2026

A focused accessibility review found that the revised quoted amount changed dynamically but was not explicitly exposed as a live announcement to assistive technology.

- Added `aria-live="polite"` and `aria-atomic="true"` to the revised amount output so recalculations are announced without interrupting the user.
- Added six regression cases: polite announcement presence, atomic announcement, negative one-penny parsing, exact maximum amount acceptance, over-limit rejection and trimmed non-empty change descriptions.
- Re-ran the exact committed Scope & Change Record test harness against the fetched HTML in an isolated V8 environment with minimal Node built-in shims: **35/35 passed**.
- Full inline prototype JavaScript syntax compilation passed.
- This is not a normal Node CLI run, real-browser screen-reader test, mobile visual test, print-preview test or clipboard-permission test. Those remain unverified.
- Updated source and test commits: `2dc129ed1dcbf85e53468976d73027136539afd8` and `d484a1d946d5d5f5187341d875694351fac09f07`.
- Scope & Change Record remains a private discovery prototype. JobDesk remains private HOLD. No public release, merge or deployment.


### Scope & Change Record copied-output coverage — 10 December 2026

Expanded the regression harness with four checks against the actual copied-summary formatter:
- Job label is included.
- Original amount, net change and revised amount are included.
- Each recorded change description and amount is included.
- Included work, exclusions and assumptions sections are present.

The complete harness now passes **39/39** in an isolated V8 environment with minimal Node built-in shims. The harness also compiles the complete inline JavaScript before exercising the pure calculation module and formatter. This is not a normal Node CLI run or browser clipboard acceptance test. Real clipboard permission behaviour, browser rendering, print output and assistive-technology testing remain open.


### JobDesk regression recheck — 10 December 2026

Re-fetched the current tracked v0.10 HTML and its committed test harness from the PR branch and re-executed the exact 36-case harness in an isolated V8 environment with minimal Node built-in shims.

- **36/36 passed**, including estimate arithmetic, validation, actual-cost variance, backup merge conflict handling, CSV escaping and formula-injection prefixing.
- The run used the fetched source and test file at the current PR head; no JobDesk runtime source changes were made in this recheck.
- This remains an isolated V8 shim run, not normal Node CLI, CI or browser acceptance.
- Storage lifecycle, import/export file handling, mobile layout, print output and assistive-technology task completion remain unverified. JobDesk remains private HOLD.


## Additional isolated QA pass — 10 December 2026

The tracked v0.10 source was fetched again and its pure calculation/data helpers were extracted for a deterministic V8 test pass. No application source was changed.

- **20,000 deterministic input combinations** were checked against finite/safe-integer outputs, price-at-least-cost and margin bounds: all passed.
- Additional edge checks passed for CSV formula-like values prefixed by carriage return, line feed, Unicode whitespace and mixed spaces/tabs.
- Actual revenue/cost safe-integer upper bound and rejection above that bound passed.
- Performance aggregation and estimate-to-actual cost-variance checks passed.
- Total assertions in this additional pass: **40,008 passed**.

**Important boundary:** this was isolated V8 execution of extracted pure functions. It did not run the complete Node CLI harness, DOM events, real localStorage, browser refresh/reopen, real file download/import, clipboard permissions, print preview, responsive rendering, keyboard-only navigation or screen-reader tasks. Those remain unverified. No JobDesk source changes, customer access, launch or release approval.


### Storage persistence guard coverage — 11 December 2026

The private regression harness now includes six additional tests that execute the actual persist() function against a controlled localStorage double:

- Successful write and read-back updates the in-memory record set only after verification.
- A concurrent external storage change blocks overwrite and disables editing.
- A storage write exception disables editing without updating in-memory records.
- A failed read-back disables editing and is not reported as a successful save.
- Invalid records are rejected before any storage write.
- A failed storage probe blocks writes before localStorage is touched.

The six scenarios were also exercised directly against the fetched v0.10 source in a controlled JavaScript simulation: **6/6 passed**. The updated test file was fetched back from GitHub and passed a JavaScript syntax compilation check.

**Boundary:** these are deterministic storage-double simulations. The full Node CLI regression harness has not been run after this addition, and no real browser storage lifecycle, quota, private-browsing, refresh/reopen or cross-tab browser test is claimed. JobDesk remains private HOLD.


### Regression harness runner correction — 11 December 2026

A follow-up review found a test-harness defect in the six-test storage expansion: the test() helper's closing brace was misplaced, causing the storage cases to be nested inside the helper rather than registered as top-level tests. A syntax-only check did not detect this execution/registration defect.

- Corrected the helper boundary so each test executes and reports independently.
- Moved shared job fixtures before the first test invocation to avoid temporal-dead-zone access.
- Corrected the read-back-mismatch simulation so the initial pre-write read returns the original stored value and only the post-write verification read returns the mismatch. This ensures the scenario exercises the intended read-back guard rather than the pre-write concurrency guard.
- Re-fetched the corrected test file from GitHub; JavaScript syntax compilation passed.
- Re-executed the six actual persist() scenarios directly against the fetched v0.10 source using a controlled storage double: **6/6 passed**.
- The complete Node CLI harness has still not been executed after the correction. No 42/42 full-suite claim is made. No hosted CI run was associated with this commit.

This correction supersedes the earlier implication that the six tests had been successfully incorporated into a functioning test runner. JobDesk remains private HOLD; browser acceptance and full CLI execution remain outstanding.


### Full JobDesk regression re-run after harness correction — 11 December 2026

After correcting the test helper boundary and moving shared fixtures before test execution, the complete committed test file was executed against the fetched tracked v0.10 source in an isolated V8 environment with minimal shims for Node built-ins.

- **42/42 tests passed**, including all six storage persistence guard scenarios.
- The run used the exact fetched source blob and exact fetched test-file blob at this branch head.
- This is an isolated V8 shim execution of the complete test file, not a normal Node CLI run, hosted CI run or real-browser acceptance test.
- No JobDesk application source changes were made. Browser import/export, storage lifecycle, mobile, keyboard/screen-reader and print acceptance remain outstanding. JobDesk remains private HOLD.


### Backup restore handler simulations — 11 December 2026

The actual asynchronous restore event handler was extracted from the fetched v0.10 source and exercised with controlled file, confirmation and storage-persistence doubles.

- Oversized file (>2 MB): rejected before parsing or writing.
- Malformed JSON: rejected; existing records unchanged.
- Unsupported backup version: rejected; existing records unchanged.
- Merge cancellation: existing records unchanged; no write.
- Merge success: new record added; one write.
- Replace cancellation: existing records unchanged; no write.
- Replace confirmation: existing records replaced by the backup; one write.

**7/7 controlled restore-handler scenarios passed.** These simulations exercised the real handler logic but did not use an actual browser File object, file picker, downloaded backup, browser confirmation dialog or real localStorage. Spreadsheet opening, real file round-trip, malformed/oversized file UX, mobile layout and accessibility remain open. No application source changes were needed; JobDesk remains private HOLD.


### CSV compatibility and remaining acceptance review — 11 December 2026

A source review found that the CSV download declared UTF-8 but did not include a UTF-8 byte-order mark. Some spreadsheet applications, particularly older Excel configurations, may otherwise mis-detect non-ASCII job labels.

- Added a UTF-8 BOM to the generated CSV document while retaining quoted cells, CRLF row endings and the existing formula-injection prefix guard.
- Added a regression test covering BOM presence, a non-ASCII label (Café — façade) and CRLF row separation.
- Re-fetched the exact source and test blobs from the private branch.
- Complete regression harness: **43/43 passed** in an isolated V8 environment with minimal Node built-in shims.
- Full inline application JavaScript syntax compilation: passed.
- Additional direct CSV helper checks passed for ordinary text, formula prefixes (=, +, -, @), leading spaces, tabs, CR/LF, non-breaking space, BOM-prefixed formula text, quotes, commas and multiline cells.

**Responsive source review:** CSS includes a single-column main layout below 700px; one-column input/summary grids at 350px; single-column backup and quote-detail forms below 600px; and responsive report grids. This is a static CSS review only. No real viewport rendering, zoom or touch interaction was tested.

**Accessibility source review:** primary form controls are nested in labels; saved-job actuals inputs are dynamically created inside labels; buttons have visible text; workspace navigation exposes aria-label, aria-controls and aria-pressed; result and status areas use live/status semantics; focus-visible styling exists for buttons, inputs, selects and links. The textarea is not included in the explicit focus-visible selector, although browser-default focus indication may remain. No keyboard-only or screen-reader task was run. These are source observations, not an accessibility conformance claim.

**Print source review:** print CSS hides the app chrome and other main content, displays only the customer estimate, and styles the quote price and scope. Source logic populates customer-facing details using text content and excludes internal cost/margin metrics. No actual browser print preview, PDF output, page-break or printer test was run.

**Still unverified:** opening the downloaded CSV in Excel/LibreOffice/Google Sheets; real browser file download; real mobile rendering and zoom; keyboard-only task completion; screen-reader output; browser print preview/PDF; actual localStorage lifecycle. The BOM is a compatibility improvement, not proof of spreadsheet acceptance.

No production or public files were changed. JobDesk remains private HOLD; no PR merge, deployment, sale or customer access.


### Keyboard focus refinement — 11 December 2026

The source review identified that the optional quote-scope textarea was omitted from the app's explicit focus-visible selector. Added the textarea to the same 3px visible focus outline used by buttons, inputs, selects and links.

- Added a source-level regression test for the complete focus selector.
- Re-ran the complete regression harness against the exact fetched source and test files: **44/44 passed** in the isolated V8 environment with minimal Node built-in shims.
- Recompiled the full inline application script: passed.
- This improves the declared keyboard focus treatment, but does not replace actual keyboard-only or assistive-technology testing.
- No other application behaviour was changed.


### Real-browser acceptance and accessibility follow-up — 14 December 2026

The exact PR #27 v0.10 source was fetched into an isolated local QA directory and served locally on the Chromebook. Playwright Chromium exercised the app. All test data used synthetic job labels and values; no customer or personal records were used.

**Browser acceptance already completed in this session:**
- **26/26** core browser acceptance checks passed, covering storage self-check, save/reload, job history, JSON backup download/parse, CSV download with UTF-8 BOM and CRLF, delete, JSON merge restore, and restored-record persistence.
- **4/4** print checks passed. Screen media hides the quote sheet; print media reveals it and hides the app header/navigation; the customer estimate includes its price, scope and expiry date.
- **9/9** viewport checks passed at 320, 350, 360, 390, 430, 768, 1024, 1365 and 1920 CSS pixels. No horizontal overflow was observed at those widths.
- **44/44** committed Node regression tests passed against the fetched exact source file using Node v24.22.3.
- An additional semantic DOM review found one visible H1 in the normal app view, one main landmark, one labelled workspace navigation landmark, no duplicate IDs, all form controls associated with labels, and visible text for the app's buttons. A limited contrast sample using computed foreground/background colours found no sample below 4.5:1. This is a targeted automated review, not a WCAG audit or screen-reader test.

**Further workflow checks attempted:**
- A browser workflow script for actuals entry/edit and restore conflict/replace handling was started, but the remote process stalled before a reliable completed result could be captured. No pass claim is made for those particular browser scenarios. The existing 44-test Node harness covers the relevant calculation, validation, actuals and merge-conflict logic.
- The real-browser print test passed after expanding the optional print-details disclosure. This tests CSS and generated quote content, not a physical printer or exported PDF.

**Known boundaries:**
- Local Chromium only; not production, a Netlify Deploy Preview, or a physical device.
- No formal screen-reader test, zoom/reflow test, browser storage-clearing recovery test, cross-browser test, or physical PDF/printer test.
- The local browser tests do not prove long-term data durability, cloud backup or recovery after browser profile loss.
- No application source was changed during this QA pass.

**Disposition:** The private v0.10 prototype has materially stronger browser evidence, but remains **HOLD**. Before any customer access, perform an independent screen-reader/keyboard review, validate storage-loss recovery instructions, and complete manual cross-browser testing. Do not describe this as accessibility-certified or production-ready. No merge, deployment, sale or customer access is authorised by this test report.


### Data-loss and recovery review — 14 December 2026

A targeted static inspection of the exact v0.10 HTML source was completed. This is a source review, not a completed browser fault-injection test.

**Verified from source:**
- Job records are stored under the browser-local key `calderform-jobdesk-v1`. There is no account, server-side database, cloud sync or automatic remote backup.
- The app has manual CSV export and a manual JSON backup. The JSON envelope currently uses `version: 1`; restore accepts up to 2 MB and the job list is capped at 1,000 records.
- The getting-started guidance tells the operator to test save/reopen/backup/restore before relying on the job history and to keep backups in a safe location.
- The footer warns that moving the file, changing browsers or clearing browser data can make saved jobs unavailable or erase them.
- A storage write/read probe is temporary and explicitly does not prove long-term persistence.
- If stored JSON is malformed or fails validation on startup, writes are disabled to avoid overwriting it. The app exposes a raw stored-data rescue action; this downloads the raw string if the browser still permits reading it.
- If browser storage reads are denied entirely, the raw rescue action cannot read the stored value. The UI reports that it cannot be read.
- If storage writes fail, the app stops further writes and displays its storage warning. Existing in-memory records may still be exportable while the page remains open.
- The app listens for cross-tab storage changes and disables writes pending a reload rather than silently overwriting another tab's update.

**Material risks / product implications:**
1. Clearing site data, losing the browser profile/device, or moving to a different browser can permanently remove the only copy if the operator has not exported a backup.
2. There is no automatic backup, scheduled reminder, cloud recovery or verified backup destination.
3. A successful storage probe does not establish persistence after browser closure, OS cleanup, profile migration or device loss.
4. Raw rescue is a best-effort recovery path, not a substitute for a validated JSON backup. It cannot overcome browser-level denial of storage access.
5. The current onboarding says “Keep backups in a safe location” but does not define a practical backup cadence, independent storage location, or a restore-verification routine.

**Release gate:** Keep JobDesk private HOLD. Before any customer access, add and verify a concise data ownership/recovery workflow: explain browser-local storage plainly, prompt an initial JSON backup before real records, recommend a recurring backup cadence, advise storing a copy outside the same device/browser profile, and teach restore verification. Do not add cloud sync or collect customer records as a shortcut. Any backup reminders must not claim that a backup exists unless the user actually downloads and stores one.

**Test status:** Browser fault-injection scenarios for quota failure, malformed stored JSON and browser-denied storage were attempted in the remote Chromium environment, but the remote process stalled before reliable results were captured. These scenarios remain **untested in a completed browser run**. No pass is claimed. No application source was changed in this review.


### Visible data-loss warning change — 14 December 2026

A small safety-focused UI change was made to the private v0.10 source. The main screen now displays a persistent, labelled warning that saved jobs are browser-local, are not backed up automatically, and can be permanently erased by clearing browser data or losing the device. It directs users to Saved jobs to download a JSON backup and keep a separate copy.

- Source commit: `8156afac389f8931c229f3602f41cccfcbf0782f`.
- Regression test commit: `d80069ad3c72d7519e541849dc5744e4b40e870b`.
- Exact committed Node v24.22.3 test harness rerun against the exact updated source: **45/45 passed**, including a new assertion that the primary screen contains the visible no-auto-backup/data-loss warning.
- This is a targeted warning, not automatic backup, cloud sync, data recovery or a verified backup. The user must still download and store a copy.
- The additional real-browser smoke test for initial warning visibility and responsive layout was started but had not produced a reliable completed result at the time of this update; no browser pass is claimed for this new change.
- No production deployment or PR merge. JobDesk remains private **HOLD**.


**Follow-up browser smoke result:** The updated source was opened directly from the isolated local file in Playwright Chromium. **5/5 checks passed**: warning visible on first load, no-auto-backup statement visible, and no horizontal overflow at 320, 390 or 1365 CSS pixels. This is a focused smoke test of the new notice, not a full rerun of all previous browser workflows or a production test.

### Browser fault-injection environment diagnosis — 14 December 2026

A further attempt used a reduced Playwright harness for four scenarios: quota write failure, malformed stored JSON, browser-denied storage access, and cleared browser data.

**Outcome:** no scenario completed; no pass is claimed. The local Chromium process launched but did not establish a usable browser session before the 12-second process limit. A subsequent host snapshot showed 2.7 GiB total memory, 2.6 GiB used, 118 MiB free, approximately 152 MiB available and no swap. Other development processes were active on the shared device. This is consistent with resource pressure being a plausible cause of the browser launch failure, but it does not prove the cause.

The JobDesk test server started for this attempt was stopped. No JobDesk source or production data was changed by this test attempt. Do not keep retrying browser launches while the shared device is under this level of memory pressure; resume when sufficient memory is available or use a separate isolated test runner.

**Disposition unchanged:** storage fault-injection, screen-reader review and browser storage-clearing recovery remain unverified. JobDesk remains private HOLD.



### Normal Node CLI regression execution — 14 December 2026

The committed JobDesk regression harness was executed with the system Node.js v24.22.3 runtime against the isolated local copy of the fetched v0.10 source.

- The first invocation used the harness's default repository-relative source path. That path does not exist in the isolated QA directory, so the run exited before tests started. This was a test invocation/path issue, not an application test failure.
- Re-ran with the explicit source argument:
  `node /home/patelumzino/Calderform/jobdesk-browser-qa/jobdesk-core.test.cjs /home/patelumzino/Calderform/jobdesk-browser-qa/index.html`
- **45/45 tests passed**, exit code 0, under Node.js v24.22.3.
- This is a normal Node CLI execution of the committed harness, stronger than the earlier isolated V8-shim runs. It verifies the harness against the local fetched source copy; it is not a hosted CI run or production test.
- The four browser storage fault-injection scenarios remain unverified. The latest Playwright attempt stalled before producing scenario results. Do not treat it as a pass.
- No JobDesk runtime source was changed by this test. No production deployment, PR merge, customer access or sale occurred. JobDesk remains private **HOLD**.


### Data-flow and privacy boundary review — 14 December 2026

A static source inspection was completed against the exact private v0.10 HTML source (Git blob `4dbfedbf81c4b3546c4160afdcfd7c2cdc22a3f9`). This is a code-level data-flow review, not a browser network capture, security penetration test, or legal compliance assessment.

**Source findings:**
- The source contains no `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `sendBeacon`, external HTTP(S) URL, external script source, iframe, cookie access, IndexedDB or sessionStorage reference.
- The only persistent application record store found is browser `localStorage`, under `calderform-jobdesk-v1`. There is no application account, server-side record submission, cloud sync or automatic remote backup in this source.
- Saved job records contain a generated job ID, user-entered job label, estimate inputs and (where recorded) actual revenue and actual cost. The UI asks users to avoid personal details in job labels and warns against client names/contact details.
- CSV export includes the job label, quoted price, estimated cost, actual revenue and actual cost. JSON backup contains the full supported job records, including IDs and estimate inputs. Both are user-triggered local downloads; they are not encrypted by the application.
- Optional business name, work scope and expiry details are used to prepare the printable estimate and are not part of the saved job record schema. Print output is intended to omit internal cost and margin values.
- Individual job deletion updates the local saved list. It does not erase copies already downloaded, browser backups, screenshots, printouts or operating-system/browser recovery copies.
- The source's lack of network-submission code does not establish how the hosting provider, browser, extensions, device, operating system or user-managed backups behave.

**Operational implications before any customer access:**
1. Treat browser-local records and exported files as confidential business information. Use a device and browser profile controlled by the operator; do not use a shared/public computer.
2. Keep exported JSON/CSV backups in an access-controlled location. The app does not encrypt them or verify the destination. Avoid sending backups through ordinary email or sharing links.
3. Do not enter client names, addresses, phone numbers, email addresses, access codes or sensitive job notes. Use neutral job references.
4. Explain that deleting a record in the app does not delete exported copies. Establish a separate deletion/retention process for downloaded files and any paper copies.
5. Before any hosted customer pilot, repeat the review against the exact deployed artifact and inspect actual browser network traffic and hosting configuration. This source scan is not evidence about production delivery or provider logs.

**Disposition:** no source change was required by this review. JobDesk remains private **HOLD**. No customer access, public download, PR merge, deployment or sale is authorised.


### Supplemental static privacy, recovery and usability checks — 17 December 2026

A new dependency-free static regression harness was added at `tests/jobdesk-static-review.test.cjs`. It checks the private v0.10 source for:
- absence of third-party scripts/frames, external HTTP resources, network submission APIs and dynamic HTML injection sinks;
- localStorage-only persistence and no sessionStorage, IndexedDB or cookie API use;
- unique element IDs and form controls nested within labels;
- clear local-only/no-automatic-backup and no-client-personal-details warnings;
- cross-tab write protection and read-back verification before in-memory state is advanced;
- raw stored-data rescue, versioned JSON backup, import size/schema/record validation and safe merge conflict behaviour;
- CSV formula-injection neutralisation and user-triggered local exports;
- customer-facing print output that omits internal cost/profit/margin fields;
- keyboard focus and live status semantics.

**Execution:** the exact committed static harness was executed against the fetched v0.10 source in an isolated V8 runtime with minimal Node assert/fs shims: **20/20 passed**. This is a static source check, not a native Node CLI run or browser acceptance. The existing core regression harness was also re-executed in an isolated V8 runtime with minimal Node assert/fs/vm/path/process shims: **45/45 passed**. The prior 14 December normal Node CLI result of 45/45 remains the stronger native-runtime evidence.

**Limitations unchanged:** browser storage fault-injection in an actual browser, storage-clearing recovery, screen-reader review, clipboard/download behaviour and visual/mobile acceptance remain unverified. Do not promote this private v0.10 artifact to customer access. JobDesk remains private **HOLD**; no runtime source change, merge, deployment or sale occurred in this supplemental pass.


### Native Node execution follow-up — 17 December 2026

The exact committed JobDesk v0.10 HTML, core regression harness and static review harness were fetched from this branch into a separate QA workspace and executed on the connected Linux machine with Node v24.22.3.

- Core regression harness: **45/45 passed under native Node**.
- Static privacy/recovery/usability harness: its first native run exposed a harness defect (missing import of `node:assert/strict`). Added the missing import, re-fetched the committed test file and reran: **20/20 passed under native Node**.
- The source artifact was not changed. The correction is limited to the new static test harness.
- This closes the earlier limitation about only running the static test in an isolated V8 shim. It does not close actual browser acceptance, storage-fault injection, screen-reader, download/print or mobile checks.
- JobDesk remains private **HOLD**. No runtime change, customer access, merge or deployment.
