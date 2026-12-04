# Calderform JobDesk — offer and listing draft

**Version:** 0.1  
**Status:** Internal commercial draft — not approved for publication or sale  
**Prepared:** 4 December 2026  
**Product reference:** JobDesk v0.10, Library source `jobdesk.html` (28,477 bytes; recorded SHA-256 `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`)

## 1. Commercial decision

**Initial price hypothesis:** £9.99 one-time payment. No subscription.

This is a test price, not a validated willingness-to-pay result. Do not present it as a confirmed market price until customer research or actual purchases support it. Keep Payhip Free while sales volume is unknown; do not upgrade a plan to save fees before the observed fee savings exceed the subscription cost.

**Positioning:** A simple, offline-first job estimating and record-keeping tool for independent service professionals who want to understand each job's estimated costs and compare them with figures they record after the work.

**First audience:** Independent UK cleaners and other solo service professionals who quote and deliver their own jobs. The first marketing campaign should stay cleaning-focused.

## 2. Customer problem

A sole trader can quote a job without consistently accounting for labour time, materials, travel and contingency. After the job, it can be difficult to compare the original estimate with actual revenue and costs. A spreadsheet may work, but it can be fiddly to maintain and easy to overwrite.

JobDesk brings the estimate, saved job record and after-job figures into one browser-based workspace.

## 3. What the current v0.10 source actually contains

The inspected HTML source supports these statements:

- Build an estimate using work hours, hourly labour value, materials, travel/other costs, contingency and target margin.
- See suggested price, estimated cost including contingency, estimated surplus, labour value and contingency allowance.
- Save, edit, reuse, search, filter and delete job estimates.
- Record actual revenue and total cost against a saved job.
- View summaries of recorded revenue, recorded costs, recorded surplus and actual margin, plus counts of jobs with surplus, loss or break-even outcomes.
- Print a customer-facing estimate with optional business name, work scope/exclusions and expiry date.
- Keep internal costs and margin off the printed customer estimate.
- Export job records to CSV.
- Create a JSON backup and restore it by merging or replacing records. Merge keeps existing conflicting records rather than silently overwriting them.
- Use local browser storage without a customer account or cloud connection.

These are source-supported feature descriptions. They do not establish successful use on every browser/device or guarantee long-term storage.

## 4. Draft product listing copy

### Headline
**Plan the price. Record the job. Review the numbers.**

### Short description
JobDesk is a practical browser-based estimating and job-record tool for independent service professionals. Work through the costs behind a quote, save estimates, record actual revenue and costs after the job, and review the results in one simple workspace.

### What you get
- A job pricing calculator with labour, materials, travel/other costs, contingency and target margin.
- Saved job estimates you can search, edit and reuse.
- An after-job record for actual revenue and total costs.
- A simple performance summary based on the figures you enter.
- A printable customer estimate that keeps internal cost and margin figures private.
- CSV export and JSON backup/restore tools.

### Who it is for
Independent cleaners, mobile service providers and other sole traders who prepare their own estimates and want a consistent way to record job results.

### How it works
1. Enter the job's estimated time and costs.
2. Review the suggested price and assumptions.
3. Save the estimate for your records.
4. Print a customer-facing estimate if needed.
5. After the job, enter actual revenue and costs.
6. Review the recorded results and export or back up your records.

### Price
**Proposed: £9.99 one-time payment.** No recurring subscription is proposed for this version. Price and availability remain unapproved.

### Important product limitations
- Job records are stored in the browser's local storage. They are not cloud-synchronised and may not transfer when you change browser, device or file location.
- Clearing browser data can erase records. Users should make and safely retain regular backups.
- The user must enter actual revenue and costs; JobDesk does not connect to bank accounts, payment providers or accounting software.
- It is not a complete bookkeeping, tax, VAT, invoicing, scheduling or customer-management system.
- Estimates exclude VAT/tax and general overhead unless the user includes relevant amounts manually.
- Estimated surplus is not net profit or take-home pay. Results depend on complete and consistent inputs.
- The printable estimate is not a legal contract or invoice.
- Users should avoid entering client names, addresses, phone numbers or other unnecessary personal information.

## 5. Claims we must not make

Do not claim that JobDesk:
- Calculates complete business profit, take-home pay, tax or VAT.
- Guarantees profitable quotes or prevents undercharging.
- Knows the correct local market rate.
- Automatically imports bank transactions or invoices.
- Syncs records between devices or provides cloud backup.
- Is compatible with every browser, phone or tablet.
- Has passed full real-browser, mobile, accessibility or file-origin persistence testing.
- Has been validated by paying customers or proven to save a stated amount of time or money.

## 6. Evidence and release gate

The available v0.10 test report records:
- 31 functional checks passed in a Chromium 144 test setup with simulated local storage, download capture and a print stub.
- 10 additional compatibility and fault-injection checks passed.
- No uncaught page errors in that test setup.
- Real file navigation was blocked and no physical-device testing was completed.

A separate repository regression harness records 21/21 core logic checks against the same-sized source artifact. These test reports are useful evidence, but they are not a substitute for testing the exact release package in the intended customer environment.

Before sale, verify the exact HTML and ZIP candidate, file-origin persistence after closing/reopening, backup and restore from the delivered package, CSV opening, print output, keyboard/accessibility behaviour, supported browser/device scope, Payhip checkout, automated delivery, customer support and refund/cancellation arrangements. Reconcile the exact product claims with the final delivered files.

**Current decision: PRIVATE / HOLD.** No Payhip upload, listing activation, checkout test in live mode, publication or customer outreach is authorised by this draft.

## 7. Launch-page structure

When release is approved, the sales page should follow this order:
1. The problem: estimates and actual job costs are easy to lose track of.
2. The promise: one simple place to estimate, save and review job figures.
3. A short product demonstration using fictional data.
4. The included features, grouped by estimate / record / review / export.
5. Who it is and is not for.
6. Local-storage and backup explanation before purchase.
7. One-time price, delivery format and compatibility requirements.
8. Support, refund/cancellation and trader identity information.
9. Clear purchase action.

Do not use urgency timers, fake scarcity, fabricated testimonials or unverified earnings claims.
