# JobDesk v0.10 — Evidence Review and Additional Verification
**Date:** 29 November 2026  
**Scope:** Exact JobDesk HTML and test report found in the Calderform Library. This review does not establish that the original ZIP package was tested or that Payhip contains this artifact.

## 1. Artifacts located

The Library search located:
- `jobdesk.html` — 28,477 bytes, Library file reference `file_00000000072c82108cd8805a3102d871`, version 1.
- `TEST_REPORT.txt` — 1,356 bytes, Library file reference `file_00000000944081f48a21c3429901bcdb`, version 1.

Materialised copies were inspected in the review runtime.

SHA-256:
- `jobdesk.html`: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`
- `TEST_REPORT.txt`: `5da060ba05fd88d3a2c04c004b0e5a28f2aa24573ee35f64af60ed48bc2396dc`

The HTML labels itself **release candidate 0.10**. The original ZIP archive itself was not located in the inspected Library search results; this exact HTML file must not be assumed to be byte-identical to the ZIP payload until the archive is located and compared.

## 2. Existing test report assessment

The supplied report records 31 checks and 10 additional checks (41 total), including:
- Initial quote and storage probe.
- Save and job field checks.
- Actuals entry.
- CSV export content and date naming.
- JSON backup schema.
- Merge import, duplicate handling, conflicts and invalid restore.
- Delete and restore.
- 1,000-job export boundary.
- Stale-write blocking and external value preservation.
- v0.9 compatibility failure reproduction.
- CSV quoting/formula protection.
- UI failure warning and backup availability.

**Important limitation stated by the report itself:** Chromium 144 with simulated localStorage, captured downloads, a print stub and set_content. Real file navigation was blocked and no physical-device testing was performed. These 41 checks are therefore simulated-browser evidence, not real downloaded-file persistence, real print-preview or customer-device verification.

## 3. Additional checks performed in this review

### JavaScript syntax and compatibility scan
- Extracted the exact inline script from the Library HTML.
- `node --check` passed for the complete inline JavaScript.
- `replaceChildren` occurrences: 0.
- `replaceAll` occurrences: 0.
- External script tags: 0.

### Actual application calculation function
The exact `calc(v)` function was extracted from the HTML and executed under Node.js. Eight independent expected-value vectors passed:

| Case | Inputs (hours, rate, materials, other, buffer, margin) | Result |
|---|---|---|
| Default | 4, 20, 15, 5, 10%, 20% | Labour £80.00; buffer £10.00; cost £110.00; price £137.50; surplus £27.50 |
| Fractional | 1.25, 18.75, 4.10, 2.20, 10%, 25% | Labour £23.44; buffer £2.97; cost £32.71; price £43.62; surplus £10.91 |
| Zero | all zero | All outputs £0.00 |
| No margin | 2, 15, 10, 5, 0%, 0% | Labour £30.00; cost/price £45.00 |
| Maximum margin | 1, 10, 0, 0, 0%, 95% | Cost £10.00; price £200.00; surplus £190.00 |
| Contingency | 1, 10, 10, 10, 25%, 20% | Labour £10.00; buffer £7.50; cost £37.50; price £46.88 |
| Penny boundary | 0.25, 0.01, 0.01, 0, 0%, 0% | Labour rounds to £0.00; cost/price £0.01 |
| High valid boundary | 10,000, 10,000, 1,000,000, 1,000,000, 100%, 50% | Labour £100,000,000; cost £204,000,000; price £408,000,000 |

Result: **8/8 exact calculation-function vectors passed.** These tests execute the real extracted calculation function, but do not exercise DOM interactions or browser storage.

## 4. Real-browser attempt and blocker

A real Chromium 144 session was attempted against the extracted app. Navigation was blocked by the managed browser policy with `ERR_BLOCKED_BY_ADMINISTRATOR`.

The active managed Chromium policy includes:
- `URLBlocklist: ["*"]` — all navigation blocked.
- `PrintingEnabled: false`.
- `DisablePrintPreview: true`.
- `DownloadRestrictions: 1`.
- Clipboard permission denied by default.

This environment cannot currently validate actual browser navigation, persistent localStorage, downloads or print preview. No managed policy or security setting was changed, and no attempt was made to bypass it.

## 5. Source-level design observations

Positive:
- Job labels are rendered using text nodes/textContent rather than inserted as raw HTML in the saved-job rendering path.
- CSV cells are quoted and leading formula-like characters are prefixed to reduce spreadsheet formula injection risk.
- The data model validates job IDs, names, numeric input ranges, actuals and duplicate IDs.
- Merge import keeps current records and rejects invalid backup data.
- The UI warns that saved records are browser-local, may not transfer with the file/browser and can be erased by clearing browser data.
- The quote sheet states that internal costs and margin are not shown on the customer estimate.
- The product warns users not to enter client names/contact details.

Risks to test:
- Browser storage behaviour for a downloaded `file://` HTML file, including the exact same file path after browser restart.
- Whether moving or renaming the file changes the storage origin/key behaviour in supported browsers.
- Real downloads and restore from the downloaded backup, not only generated in-memory objects.
- Print output layout and privacy in actual print-to-PDF/physical print.
- Multi-tab conflict behaviour with two real pages.
- Actuals input rounding for unusual decimal values.
- Screen reader and keyboard workflows.
- Storage quota, blocked storage and recovery on real devices.

## 6. Release decision

**Status: HOLD — not fully release-verified.**

Evidence now supports:
- Exact Library HTML located and hashed.
- Supplied 41-check simulated report reviewed.
- Inline JavaScript syntax passed.
- Legacy methods `replaceChildren` and `replaceAll` absent.
- Actual extracted calculation function passed 8/8 vectors.
- Static source review identifies useful privacy, data validation and CSV safeguards.

Evidence still missing:
- Original ZIP located and verified against this HTML.
- Real browser file navigation.
- Real localStorage persistence after full browser restart.
- Actual CSV and JSON downloads inspected from the browser.
- Real backup restore through the file picker.
- Actual print output.
- Multi-tab and mobile/physical-device checks.
- Full accessibility audit.

Do not upload this file to Payhip or remove any older file based on this partial verification. Preserve the current invisible listing and existing product settings.

## 7. Next required step

Locate the original `JobDesk_v0.10_Private_RC.zip`, verify its archive integrity and compare its `jobdesk.html` member byte-for-byte against the Library HTML hash above. Then repeat the outstanding tests in an unrestricted, approved real-browser environment. Do not change the managed browser policy to achieve this.

### Data validation and backup merge logic
The exact extracted functions `valid`, `validJob`, `validList`, `cleanJobs`, `sameJob` and `planMerge` were executed under Node.js with controlled fictional records. Nine additional checks passed:
- Valid job accepted.
- Duplicate IDs rejected.
- Negative hours rejected.
- Margin above configured maximum rejected.
- Unsupported extra fields stripped by clean-up.
- New job accepted into merge.
- Identical duplicate skipped.
- Conflicting ID preserved as current record.
- Invalid incoming record rejected.

Result: **9/9 validation/merge logic checks passed.** These are direct function tests, not browser UI, localStorage, file-picker or download tests.
