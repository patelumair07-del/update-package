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
- The 21-test historical harness has not yet been rerun against the tracked repository copy.
- Headless Chromium was attempted twice but did not start/render before timeout in this environment. Browser interaction and visual QA remain blocked, not passed.

This focused pass is additional evidence, not a substitute for the complete regression harness or browser acceptance suite.
