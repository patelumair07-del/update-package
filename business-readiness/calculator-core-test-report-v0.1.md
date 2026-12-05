# Calculator core automated test report v0.1

**Date:** 5 December 2026  
**Branch:** `calderform/calculator-core-tests-2026-12-05`  
**Calculator implementation:** `calculator-core.js`  
**Test command:** `node --test` (also exposed as `npm test`)  
**Runtime used for local run:** Node.js v22.16.0

## Result

**12 tests passed, 0 failed.** The suite also checks 1,920 deterministic input combinations against pricing invariants.

The suite exercises the same shared calculation module loaded by the homepage calculator. It no longer tests a separately reimplemented formula.

Coverage:
- Cleaning, detailing and freelance preset arithmetic
- Zero-input handling
- Fractional-penny upward rounding
- Reserve calculation and the 90% margin boundary
- Zero target margin
- Wrong argument count
- Non-numeric and non-finite values
- Values outside each configured input limit
- Pricing invariants across a deterministic 1,920-case input grid
- Maximum configured inputs without numeric overflow

## Implementation notes

The arithmetic was extracted from the inline page script into a small dependency-free module. The homepage calls that module for calculations; the Node test suite imports the same module. The browser still owns form validity, display formatting, comparison messaging, summary generation and print/copy interactions.

The input bounds in the core mirror the HTML controls:
- Hours: 0–10,000
- Hourly value: £0–£100,000
- Other costs: £0–£1,000,000
- Target margin: 0–90%
- Reserve: 0–100%

A GitHub Actions workflow is configured to run `npm test` for relevant pull requests and pushes. Two observed runs (IDs `47569510168` and `47569680472`) completed with failed jobs. The job response exposed no step details or log URL, and the log-download endpoint returned 404, so the failure cause could not be established from the available evidence. This is an infrastructure/CI status blocker until a useful run or log is available; it must not be described as a passing CI run.

## What this does not prove

- It is not a real-browser test of the rendered page.
- It does not verify the script request succeeds on the live host.
- It does not test keyboard navigation, screen readers, responsive layout, clipboard permissions, printing, browser storage or cross-browser behaviour.
- The local Node test run passed, but GitHub Actions is currently **not green**. Both workflow runs failed without exposing step-level details or logs. Do not infer that the code tests failed, and do not claim CI passed. Resolve the CI execution/logging issue and obtain a successful run before treating CI as verified.

**Release status remains HOLD.** Do not merge or deploy based on this unit suite alone.
