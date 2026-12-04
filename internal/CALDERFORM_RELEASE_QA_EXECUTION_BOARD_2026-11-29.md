# Calderform — Release QA Execution Board

**Updated:** 29 November 2026  
**Purpose:** Live internal execution queue for the two current customer-facing candidates. This board records actual evidence state; it is not a release approval.

## 1. Current environment

| Environment | Status | Consequence |
|---|---|---|
| Managed Chromium on Chromebook | Navigation blocked by managed policy (URLBlocklist: ["*"]); printing disabled | Do not alter or bypass policy; real browser/print tests blocked |
| Desktop Commander device penguin | Offline at latest check | No local browser or file tests can be run through that device |
| Browser automation service | Previously refused start because its separate usage wallet was negative | No top-up or charge authorised |
| Static source/Node checks | Available in prior evidence | Useful but cannot replace browser QA |

## 2. JobDesk v0.10 exact candidate

**Archive:** JobDesk_v0.10_Private_RC.zip  
**Archive SHA-256:** aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455  
**HTML SHA-256:** 952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0  
**Archive identity:** CRC/integrity PASS; exact two-member inventory PASS; bundled manifest/verifier PASS; HTML member byte-identical to standalone HTML PASS; node --check PASS; legacy replaceChildren/replaceAll scan PASS (zero references).  
**Release decision:** HOLD. Static/source evidence does not close real-browser tests.

| ID | Test | Expected acceptance evidence | State |
|---|---|---|---|
| JD-01 | Open exact extracted HTML by file navigation in supported browser | Browser/version, successful file navigation, no console errors | BLOCKED |
| JD-02 | First-run storage availability and save | Real localStorage read/write result and visible app confirmation | NOT RUN |
| JD-03 | Create a fictional job and save | Saved record and expected fields visible | NOT RUN |
| JD-04 | Edit and delete saved job | Correct updated list; delete confirmation and expected removal | NOT RUN |
| JD-05 | Close browser fully and reopen same file/profile | Record survives genuine restart | BLOCKED |
| JD-06 | Saved-job rendering after reload | Correct records, totals and labels; no rendering errors | BLOCKED |
| JD-07 | CSV export | Actual downloaded file, filename, encoding, headers, rows and formula-safety inspection | BLOCKED |
| JD-08 | JSON backup | Actual downloaded JSON parses and contains expected schema/data | BLOCKED |
| JD-09 | Merge restore | New records merge; existing records remain; duplicates handled as specified | BLOCKED |
| JD-10 | Replace restore | Clear warning/confirmation; exact replacement; prior backup retained externally | BLOCKED |
| JD-11 | Malformed/truncated/wrong-version restore | Rejected safely; existing saved data unchanged | NOT RUN |
| JD-12 | Failed restore interruption | No partial/corrupt state; recoverable error shown | NOT RUN |
| JD-13 | Multi-tab concurrent edits | Stale-write/conflict handling prevents silent overwrite | NOT RUN |
| JD-14 | Storage disabled/quota failure | Clear error; no false saved-success state | NOT RUN |
| JD-15 | Print preview/output | Correct print layout, no clipped content, private fields reviewed | BLOCKED |
| JD-16 | Keyboard-only core workflow | All controls reachable, visible focus, logical order and usable errors | NOT RUN |
| JD-17 | Mobile physical device | Open, save, reopen, responsive layout, export/share behaviour | NOT RUN |
| JD-18 | Older supported browser compatibility | Named browser/version and full critical-path evidence | NOT RUN |
| JD-19 | Customer data/privacy copy | Storage location, clearing-data risk, backup duty and client-data warning accurate | SOURCE REVIEW ONLY |
| JD-20 | Exact-package regression | All accepted tests rerun against the final package hash | NOT RUN |

Prior 8/8 pricing-function and 9/9 validation/merge-function tests remain unit/source-level evidence only. The prior 41-check simulated report remains simulated; it does not change the states above.

## 3. Free Job Pricing Calculator candidate

**Repository source blob:** 2e42d035006bccf1a21856263d2cf1f4187233d9  
**Source identity:** root and public/index.html were recorded with the same blob SHA. Live Netlify equivalence remains unverified.

| ID | Test | Expected acceptance evidence | State |
|---|---|---|---|
| CALC-01 | C01–C08 independent reference arithmetic | Actual source outputs match independently derived expected pence values | FIXTURE MATH PASS; IMPLEMENTATION NOT RUN |
| CALC-02 | V01–V20 boundary/interaction vectors | Actual browser outcomes and recorded expected/actual values | NOT RUN |
| CALC-03 | Zero, blank, negative, decimal and very large inputs | Correct validation and no overflow/NaN/false result | NOT RUN |
| CALC-04 | Margin versus markup comprehension | New tester explains the distinction correctly without coaching | NOT RUN |
| CALC-05 | Labour, materials, travel, other cost and contingency | Correct inclusion and transparent result breakdown | NOT RUN |
| CALC-06 | Presets and reset | Correct values, no stale result, predictable reset | NOT RUN |
| CALC-07 | Proposed quote comparison | Correct comparison and clear interpretation | NOT RUN |
| CALC-08 | Input edit after calculation | Old result invalidated; copy/print unavailable until recalculation | SOURCE REVIEW ONLY |
| CALC-09 | Clipboard copy | Actual clipboard content matches displayed result; fallback works where required | NOT RUN |
| CALC-10 | Print preview | Complete readable output, no clipping or hidden required values | BLOCKED |
| CALC-11 | Keyboard and screen-reader semantics | Labels, focus, announcements and complete keyboard path | NOT RUN |
| CALC-12 | Phone/tablet responsive test | No clipped inputs, unusable controls or horizontal overflow | NOT RUN |
| CALC-13 | Exact source vs production Netlify | Live HTML/version/hash and headers match intended release source | BLOCKED / LIVE UNVERIFIED |
| CALC-14 | Performance and failure paths | Responsive interaction and safe behaviour on malformed input | NOT RUN |

The 8/8 arithmetic fixture result validates expected fixture calculations only. It does not prove the embedded calculator implementation is correct.

## 4. Evidence capture format

For each executed test, append:

    Test ID:
    Product/version:
    Exact artifact/hash:
    Date/time:
    Device + OS:
    Browser + version:
    Preconditions:
    Fictional test data:
    Steps:
    Expected:
    Actual:
    Result: PASS / FAIL / BLOCKED / NOT RUN
    Evidence reference:
    Defect ID/severity:
    Fix/build identity:
    Retest result:

## 5. Release rules and next action

- Do not upload JobDesk v0.10 to Payhip while any critical browser/storage/export/restore/print gate is blocked or not run.
- Do not describe the calculator as fully tested until implementation-level desktop/mobile, keyboard and copy/print tests pass.
- Do not change managed browser policy, install software, pay for automation usage, deploy production or change Payhip settings to clear this board.
- Recheck the approved browser route when penguin reconnects or another authorised real-browser environment is available.
- Once access is available, execute in order: JD-01 to JD-06, JD-07 to JD-12, JD-13 to JD-20; then run calculator CALC-02 to CALC-14. Log each result immediately and repeat regression after fixes.

**Current commercial state:** JobDesk HOLD; calculator live deployment and full runtime QA UNVERIFIED.


## 6. Additional exact-source JobDesk audit — 30 November 2026

**Artifact inspected:** Library `jobdesk.html`, version 1, 28,477 bytes.  
**SHA-256 independently recomputed in the working runtime:** `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`.  
**Scope:** Static HTML/JavaScript inspection and direct execution of the extracted calculation function. This is not a real-browser test and does not replace exact ZIP re-verification.

### Static checks executed against the exact Library HTML
- Exactly one inline script block.
- `node --check` passed for the extracted complete JavaScript.
- No occurrences of `replaceChildren`, `replaceAll`, `innerHTML`, `outerHTML`, `eval(` or `new Function`.
- HTML parser scan found no duplicate IDs, no broken `label for` targets, no controls without an accessible name by the simple label/id scan, and no broken internal fragment links.
- The saved-job rendering path uses DOM node creation and `textContent`, not raw HTML string insertion.
- Existing source protections remain: CSV formula-prefix mitigation, job schema validation, bounded job count, local-storage read-back, storage-change guard, invalid restore rejection and explicit confirmation for destructive Replace restore.

### New direct calculation regression
- Extracted the exact `calc(v)` function from the HTML without rewriting it.
- Executed 50,000 deterministic randomized valid input vectors against an independently written integer-pence reference calculation.
- Compared labour, contingency, total cost, selling price and surplus for every vector.
- Checked invariants that price is never below estimated cost and surplus equals price minus cost.
- Result: **50,000/50,000 comparisons passed**.
- Seed: `20261130`.
- This remains a pure-function test. It does not exercise DOM, storage, downloads, file picker, print preview, multi-tab or assistive technology.

### Copy and customer-comprehension issues to review before release
- The app's introductory sentence says users can "see what you earned". The actuals view is user-entered revenue minus user-entered cost; it is not a complete measure of take-home earnings or net profit. Prefer "compare recorded job revenue and costs" or similar wording.
- The performance panel uses "Actual margin" and explicitly notes that cost includes labour only if recorded. Ensure the first-run guide explains that overheads, tax, drawings and omitted costs remain outside the measure.
- The quote sheet is deliberately a customer-facing estimate and excludes internal cost/margin details. Keep that separation in regression testing.
- The first-run storage check correctly describes a temporary write/read test, not proof of long-term persistence. Do not weaken this caveat.

### Status change
- JobDesk calculation-function confidence increased through a further 50,000 exact-source comparisons.
- Static accessibility/name/ID checks provide preliminary evidence only; they do not constitute WCAG conformance or a screen-reader audit.
- The exact archive hash is recorded in the earlier inventory, but the original ZIP bytes were not materialised in this run. The archive-to-HTML byte-identity evidence therefore remains prior evidence, not a newly repeated check.
- Real-browser release gates remain BLOCKED / NOT RUN. **JobDesk remains HOLD.**


### Additional source defect identified — restore-mode snapshot timing (JD-21)
**Severity:** P2 — user-interface state mismatch with potential destructive restore confusion.  
**Location:** `$('restore').onchange` handler in the exact v0.10 HTML hash recorded above.

The handler captures `const mode=$('restoreMode').value` before awaiting `file.text()`. The restore-mode selector remains enabled while the asynchronous file read is pending. If the user changes Merge/Replace during that interval, the UI can show one mode while the handler continues using the earlier captured mode. The confirmation dialog does state the actual action, which reduces risk, but the selector/operation mismatch is avoidable.

**Required fix before release:** Either disable the restore-mode selector from file selection until the import finishes, restoring its enabled state in `finally`, or read and validate the current selector value after the file read and immediately before presenting the confirmation. Prefer disabling the selector during the pending import so the selected operation remains visible and stable. Ensure cancellation/error paths always re-enable it. Add a regression test that deliberately delays `file.text()`, changes the selector, and verifies that the action cannot diverge from the visible mode.

**Current state:** Source finding only; no source change made. Do not patch the standalone Library HTML without reconciling the exact ZIP and maintaining a new package hash. Add JD-21 to the next exact-package regression run.


## 30 November 2026 — exact PR #11 Calculator candidate revalidation

- Retrieved `index.html` from the current PR #11 head `2f154807fcdd91611711d94f6c695ab98c5ae2a9`. Its Git blob SHA is `794c821bb113275465dd9c8f384cb1cc026f418a`, matching the exact file tested in the Chromebook QA folder.
- PR #11 head comparison against `main`: 34 commits ahead, 0 behind. PR remains open, draft and unmerged.
- Static HTML checks: one inline JavaScript block; JavaScript syntax passed; no duplicate IDs; no label targets missing; no direct `innerHTML`, `eval` or `new Function`; pre-release noindex and canonical hostname safeguards present; stale margin wording and legacy hostname absent.
- Adapted the local interaction harness to execute the exact PR #11 Calculator inline script under a simulated DOM. 20/20 interaction and boundary tests passed, including the seven added boundary cases.
- Added 50,000 deterministic random valid input vectors to the exact PR #11 harness and compared displayed labour, other costs, reserve and price against an independent BigInt integer-pence reference. 50,000/50,000 vectors passed.
- The Chromebook worktree's older 28 Nov candidate also passed its full local QA runner; its Calculator suite is now 20/20. This is separate evidence and is not treated as a PR #11 test.
- No PR #11 product source was changed during this QA run. No merge, deployment, Payhip change, customer outreach or spend occurred.
- Limitations: simulated DOM, not real Chrome; no physical mobile, keyboard-only, screen-reader, actual clipboard permission, print-dialog, storage persistence or download/restore testing. GitHub reports no workflow runs for the tested commit. PR #11 remains draft and is not release-approved.


### Additional maximum-input regression — 30 Nov 2026
- Added a maximum-boundary case to the exact PR #11 simulated-DOM harness: maximum hours, hourly allowance, other costs, 90% margin, 100% contingency and maximum proposed quote.
- Confirmed the maximum-input result (£20,020,000,000.00), labour (£1,000,000,000.00), reserve (£1,001,000,000.00) and maximum-quote comparison.
- Final exact PR #11 harness result: **22/22 interaction/boundary checks passed**, plus **50,000/50,000** deterministic BigInt reference comparisons.
- This is still simulated DOM evidence; no real-browser or accessibility claim is made.


## Netlify and production comparison — 30 Nov 2026
- Direct GET of `https://calderform.netlify.app/` returned HTTP 200 (46,083 bytes). The live response currently has canonical `https://calderform.netlify.app/` and `noindex,nofollow`; the earlier checkpoint's claim that the live page still pointed to the legacy hostname is no longer current.
- Extracted visible text from live production and compared it to the exact PR #11 `index.html`. The main page structure and copy are substantially the same. The production page has the longer field label “Target profit margin on selling price (%)”; PR #11 shortens it to “Target margin on selling price (%)”. Product-card description also differs slightly (“on the selling price” vs “on selling price”).
- Found one small candidate-only presentation defect: the static initial result label used lowercase “margin”. Corrected to “Margin” in commit `e03d2bdb9fc20603451f01aa3c29f2dd4dabd4c0`. The runtime-calculated label was already title case.
- The exact current PR #11 `index.html` is the tested file; the updated local SHA-256 is `82c9b048234e7e4c5e35aa7b50fd0e1c74faccd977c6ec17598417111314600a`.
- After the capitalization correction, the 22/22 simulated-DOM Calculator checks and 50,000/50,000 deterministic BigInt comparisons passed again.
- Local preview server is running on the Chromebook Linux container at `http://localhost:8767/`; GET returned HTTP 200 and served bytes matched the local candidate exactly.
- Expected Netlify PR preview `https://deploy-preview-11--calderform.netlify.app/` returns HTTP 401 Login Redirect. The older PR #10 preview returns the same 401. This confirms the preview hostname is protected from this unauthenticated request; it does not establish that a build failed.
- No Netlify CLI or `NETLIFY_AUTH_TOKEN` / `NETLIFY_SITE_ID` environment variables are available in the terminal. No Netlify deploy, site setting, access-control, or production change was attempted.
- PR #11 remains draft and unmerged; GitHub combined status has no checks. This preview work does not grant release approval.
