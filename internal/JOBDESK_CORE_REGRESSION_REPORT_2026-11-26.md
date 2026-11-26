# JobDesk v0.10 core regression test harness

**Date:** 26 November 2026  
**Status:** Private engineering QA addition. No product release or live website change.

## Work completed

Added a dependency-free Node.js regression harness that extracts and tests the actual calculation, input-validation, saved-record validation, backup-merge and CSV-escaping functions from the supplied JobDesk HTML source. It does not reimplement those functions in the test file.

Repository file: `tests/jobdesk-core.test.cjs`

Run it with:

```bash
node tests/jobdesk-core.test.cjs /path/to/jobdesk.html
```

Alternatively set `JOBDESK_HTML` or place `jobdesk.html` at the repository root.

## Verified in this session

Source artifact:
- Library file: `jobdesk.html`
- Size: 28,477 bytes
- SHA-256: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`

Static checks:
- One inline JavaScript block extracted.
- `node --check` passed for the complete inline script.
- 59 HTML IDs found; no duplicate IDs.
- Existing JobDesk source was not modified.

Automated regression results: **21/21 passed**:
- Quote arithmetic uses target margin rather than markup.
- Zero and maximum supported margins.
- Quarter-hour labour and half-penny rounding.
- Contingency rounding.
- Valid, negative, out-of-range, unsupported-precision, NaN and Infinity inputs.
- Valid saved estimates and completed-job records.
- Invalid IDs and negative actual costs.
- Duplicate record IDs.
- Backup merge adds new records without overwriting conflicting records.
- Identical backup records are recognised.
- CSV quoting for commas, quotes and newlines.
- CSV formula-like text prefixing.

## Browser testing limitation

A headless Chromium run was attempted against the exact HTML file, but Chromium did not complete startup/rendering within 30 seconds and produced no DOM output. This is recorded as **blocked**, not as a product pass or product failure.

Therefore this session does not verify:
- Real browser interaction or visual rendering.
- Real localStorage persistence across browser restarts.
- Actual CSV file download/opening in Excel or LibreOffice.
- Real print preview or clipboard access.
- Chromebook/Android compatibility.
- Keyboard-only or screen-reader behaviour.

## Decision

The new regression harness is a useful repeatable engineering check, but it does not change the existing release decision: **JobDesk remains private testing only**. No new customer-facing feature was added because the product specification correctly prioritises reliability and customer validation over speculative feature expansion.

Next gate: run the interactive and data-lifecycle checklist on the user's Chromebook or a functioning browser automation environment, using the exact archive hash recorded in the technical audit.
