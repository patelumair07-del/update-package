# JobDesk — v1.0 Product Specification and Acceptance Plan
**Date:** 26 November 2026  
**Status:** Internal specification. This is not a claim that the work is implemented or released.

## Product definition

JobDesk is an offline-first browser toolkit for an independent service operator to prepare an estimate, record a job, and review its recorded financial outcome. It is not a CRM, scheduler, accounting package, tax product or payment processor.

### Primary user
A UK sole trader or very small service operator who wants a simple job-level record without adopting a full monthly business-management platform.

### Primary job to be done
"When I price and complete a job, help me keep the estimate and actual outcome together so I can understand whether the job was worth doing."

This job-to-be-done is a hypothesis and must be tested with customers.

## Product principles

1. **Accurate before clever.** Financial labels and calculations must be unambiguous.
2. **Local-first and transparent.** Explain where records live, what happens if browser data is cleared, and how backups work.
3. **Recoverable.** Users must be able to export and restore their records.
4. **Low friction.** Core tasks should be possible without account creation or a long setup.
5. **No false precision.** Distinguish estimate, actual total and calculated surplus. Do not call a figure "profit" if required costs are missing.
6. **Accessible.** Keyboard access, visible focus, labels, readable contrast, responsive layout and clear validation.
7. **No feature bloat.** Avoid CRM, calendar, payments, staff management, tax calculations and cloud sync unless a validated customer problem justifies the added burden.

## v1.0 scope: harden the existing product

The current private v0.10 candidate is the baseline. v1.0 should first be a verified, reliable release of the existing value rather than a large feature expansion.

### Core workflows

**A. Create an estimate**
- Enter the job's estimate inputs.
- Calculate and display the proposed estimate using explicit labels.
- Print or save the estimate through the existing supported workflow.
- Validation errors must explain which input needs attention.

**B. Save and manage a job**
- Save a job record locally.
- Find and reopen a saved record.
- Edit and save changes without creating accidental duplicates.
- Delete only after a clear confirmation.
- Empty state explains how to create the first record.

**C. Record the actual outcome**
- Enter actual revenue and actual cost totals using the existing model.
- Display the difference clearly.
- Never silently substitute estimated figures for missing actual values.
- Explain that the result is only as complete as the user's recorded costs.

**D. Export and recover data**
- Export CSV in a format that opens correctly in common spreadsheet applications.
- Create a JSON backup containing the supported saved records and required metadata.
- Restore a valid backup with a clear preview/confirmation and an understandable outcome.
- Reject malformed or incompatible backups without corrupting existing records.
- Explain whether restore merges or replaces records; the UI and actual behaviour must agree.
- Show local-storage diagnostics and practical next steps when storage is unavailable or full.

## Financial language and calculation safeguards

- Use "estimated cost" for planned costs.
- Use "actual cost recorded" for entered actual costs.
- Use "actual revenue recorded" for entered revenue.
- Use "recorded surplus" or "recorded difference" unless the app can establish that all relevant business costs have been included.
- If the product displays "profit" or "margin", define the formula and exclusions next to the result.
- Distinguish markup from margin.
- State whether VAT is excluded, included or not calculated.
- Currency must be GBP and rounding behaviour must be consistent.
- Empty actual values must not be treated as zero if the user has not completed the actuals section.

## Candidate v1.1 feature — do not implement until validated

**Quoted-vs-actual variance review**

Potential user story:
"As a solo operator, after a job is complete, I want to compare the original estimate with the actual time and costs so I can see what changed and improve future prices."

Candidate acceptance criteria:
- Preserve the original estimate as an immutable snapshot when a job is created or quoted.
- Allow actual values to be entered separately.
- Show variance in GBP and percentage, with clear handling for zero or missing baselines.
- Display which entered cost categories explain the variance.
- Do not overwrite the original estimate when actuals are entered.
- Allow a user to export the comparison.
- Do not infer a complete net profit when fixed overheads, tax, owner pay or other relevant costs are not captured.
- Provide a clear "not enough data" state rather than showing a misleading percentage.

This feature should proceed only if at least three of five interviewed target owners independently describe the same recurring problem and at least two agree to test the workflow using anonymised real-world examples.

## Regression test plan

Run on the exact packaged ZIP intended for customers, not only a developer copy. Record browser, OS, build hash, date, result and defect.

### Compatibility
- Chromium-based desktop browser used for the original release testing.
- Current Chrome/Chromium.
- Firefox and Edge where practical.
- Narrow viewport and keyboard-only use.
- Confirm no unsupported APIs are used in the minimum supported browser.

### Data lifecycle
1. Start with empty storage.
2. Create one job.
3. Edit the job and verify all fields.
4. Create several jobs with different dates and values.
5. Search/filter/sort if available.
6. Close and restart the browser.
7. Confirm all saved records remain.
8. Delete one record and verify it stays deleted after restart.
9. Export CSV and inspect headers, quoting, commas, newlines, Unicode and currency.
10. Create a JSON backup.
11. Clear test data and restore the backup.
12. Verify record count, IDs, values and dates.
13. Attempt malformed JSON, missing fields, unsupported version and oversized backup.
14. Confirm failed restore does not damage existing data.
15. Test storage unavailable/quota failure and ensure the user receives a useful message.

### Calculation and input boundaries
- Zero values where allowed.
- Negative values where disallowed.
- Very large values at the documented maximum.
- Decimal currency values and half-penny rounding boundaries.
- Blank fields, invalid text, pasted values and locale decimal separators.
- Actual revenue below, equal to and above actual costs.
- Missing actual values.
- Any percentage calculation with a zero denominator.
- Date boundaries and daylight-saving transitions if timestamps are stored.

### Print and export
- Print preview includes the intended estimate/job information and no hidden UI controls.
- Printed output remains readable in portrait and narrow paper.
- CSV opens in Excel/LibreOffice without broken columns.
- JSON backup is human-readable enough for support diagnosis without exposing customer data unnecessarily.

### Accessibility and usability
- All controls have programmatic labels.
- Focus is visible and order is logical.
- Every action works without a mouse.
- Status changes are announced where appropriate.
- Validation errors identify the field and correction.
- No horizontal overflow at common phone/tablet/desktop widths.
- Empty, loading, error and success states are understandable.

## Release gate

Do not publish a paid v1.0 ZIP until:
- all P0 regression tests pass on the exact package;
- no known data-loss defect remains;
- the download is verified after upload;
- the public product page matches the actual build;
- compatibility limits are stated honestly;
- support, privacy, delivery and refund information is ready;
- payout details are configured and tested through the platform's legitimate process.

## Post-release evidence

If and when sales open, record:
- number of product page visits (only with lawful, disclosed analytics if used);
- number of genuine purchases and refunds;
- support requests and defect categories;
- which workflow users actually use;
- whether users return to the tool;
- whether users request or use the quoted-vs-actual workflow.

Do not interpret visits, downloads, free-demo usage or positive comments as paid demand.

## Explicit non-goals for v1.0

- Cloud accounts or multi-device synchronisation.
- Customer CRM and contact marketing.
- Scheduling, calendar or route planning.
- Online payments, deposits or payment chasing.
- Payroll, VAT returns, tax calculations or accounting integrations.
- AI recommendations or generated pricing advice.
- Staff/team permissions.
- Automated collection of personal or customer data.

These features would expand the security, support and compliance surface and are not justified by current evidence.

## Open questions to resolve before implementation

1. Which business segment is the first supported audience: independent cleaners, mobile detailers, or a narrower subgroup?
2. Which fields are essential for that segment's real costing workflow?
3. Does the user need actual-vs-estimated labour and material categories, or are total actuals sufficient?
4. What exactly does the current v0.10 build store and export? Confirm from the source and test package before finalising this spec.
5. What is the minimum supported browser version? Publish only after actual compatibility testing.
6. Is £9.99 a credible price relative to alternatives and customer value? Test it; do not assume.

Last updated: 26 November 2026.
