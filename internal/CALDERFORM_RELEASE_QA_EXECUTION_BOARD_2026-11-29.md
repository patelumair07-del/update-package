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
