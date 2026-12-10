# JobDesk v0.10 — CSV variance export verification

**Date:** 10 December 2026  
**Branch:** `calderform/jobdesk-export-variance-2026-12-10`  
**Status:** Private engineering change. Not a release approval.

## Change

The CSV export now includes:
- Cost variance (actual total cost minus estimated cost).
- Actual surplus (actual revenue minus actual recorded cost).
- Blank actual/variance/surplus cells for estimate-only jobs.

Currency values are exported with two decimal places. Numeric negative values remain numeric CSV cells so a negative cost variance can be analysed in spreadsheet software. Formula-like user-entered text remains neutralised with a leading apostrophe before CSV quoting.

## Verification

- Full JobDesk regression harness: **40/40 passed** in an isolated JavaScript V8 execution using small shims for Node's `fs`, `vm` and `assert` modules.
- The four additional cases cover negative numeric values, negative formula-like text, cost-variance/surplus columns, and blank actual fields for estimate-only jobs.
- Full inline JavaScript syntax compilation: passed.
- Static HTML ID scan: **59 IDs, zero duplicates**.
- Source and test file were fetched back from the committed branch before verification.

## Limitations

This execution is not a normal Node CLI run, GitHub Actions hosted run, Netlify build, real-browser interaction, mobile visual review, download/open-in-spreadsheet test, print-preview test or accessibility acceptance test. Those remain outstanding.

## Release and privacy boundary

- Source remains under `internal/jobdesk/`, outside the Netlify public publish directory.
- No public website or production deployment changed.
- No customer records were accessed.
- JobDesk remains private HOLD; no pilot, public release, sale or customer-data access is authorised by this change.
