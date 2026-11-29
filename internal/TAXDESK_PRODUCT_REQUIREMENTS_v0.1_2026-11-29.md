# Calderform TaxDesk — Product Requirements Specification v0.1
**Prepared:** 29 November 2026  
**Status:** Discovery specification only. Not a build authorisation, tax advice, HMRC approval or MTD-compatible product claim.  
**Product owner:** Calderform (sole-trader software business)

## 1. Product thesis

TaxDesk should initially be a **sole-trader records organiser and accountant handover tool**, not tax-return software.

The target user is a UK sole trader who currently keeps income, expenses, mileage and receipt references across spreadsheets, folders, email and paper. The hypothesised value is making routine record capture and year-end handover more orderly without replacing an accountant or claiming to calculate tax correctly.

This is an unvalidated problem hypothesis. Do not build until interviews show that the workflow is recurring, consequential and not already handled adequately by the user's existing accounting software.

## 2. Critical regulatory boundary: MTD for Income Tax

HMRC's current guidance says some sole traders and landlords must use compatible software from 6 April 2026. The staged thresholds are:
- qualifying income over £50,000 for 2024–25: start 6 April 2026;
- qualifying income over £30,000 for 2025–26: start 6 April 2027;
- qualifying income over £20,000 for 2026–27: start 6 April 2028.

Qualifying income and exemptions must be checked against current HMRC guidance; do not infer a user's status from turnover or profit fields in this app.

HMRC says compatible software must create, store and correct digital records of self-employment/property income and expenses, send quarterly updates and support submission of the tax return. Where multiple products are used, digital links are required between record-keeping and submission software.

**TaxDesk v0.1 is explicitly not MTD software.** It must not:
- claim MTD compatibility, HMRC approval, HMRC certification or direct HMRC connection;
- tell users that a CSV export alone fulfils MTD obligations;
- submit quarterly updates or tax returns;
- claim that a manually exported file is a digital link;
- advise users to use TaxDesk as their only records system if they are required to use compatible MTD software.

If customer research shows that MTD functionality is essential, pause this scope and commission a separate feasibility, API, legal and HMRC software-requirements programme. Do not quietly add an API button to this product.

## 3. Target user and exclusions

### Initial target
- UK sole trader with straightforward self-employment income and expenses.
- Uses cash basis or traditional accounting and knows which method they use, or is supported to ask their accountant.
- Wants a simple records workflow and export, not a full accounting platform.

### Not initially supported
- Limited companies.
- Partnerships with complex accounting needs.
- VAT returns or VAT scheme calculations.
- Payroll/PAYE.
- Property income or landlords.
- Multi-currency accounting.
- Stock valuation, work-in-progress accounting or complex capital allowances.
- Tax-return preparation, tax liability calculation or filing.
- MTD submissions or digital-link compliance.

These exclusions may change only after separate research and specialist review.

## 4. Core jobs to be done

1. When money comes into my business, I want to record the transaction and supporting reference so I can find it later.
2. When I pay a business expense, I want to record the amount, date, category and evidence reference.
3. When I make a business journey, I want a dated mileage record with a clear business purpose.
4. When I work from home, I want to record hours by month if I am considering the sole-trader simplified-expenses method.
5. At year end, I want a clear export for my accountant or my own review, with totals and exclusions explained.
6. If I change device or browser, I want to back up and restore my records without losing them.

## 5. Proposed v0.1 scope

### A. Business profile and setup
- Trading name (optional), tax-year start/end selection, currency GBP.
- Accounting basis selector: cash basis / traditional accounting / not sure.
- Plain explanation: the app does not choose the method or decide eligibility; users who are unsure should ask HMRC or an accountant.
- No National Insurance number, UTR, Government Gateway credentials or bank login fields.

### B. Income register
Fields:
- Transaction date.
- Description/reference.
- Payer label (optional; warn users not to enter unnecessary personal data).
- Amount in GBP.
- Date received.
- Invoice date (optional).
- Status: received / not yet received.
- Evidence reference (file name, invoice number or note; no file upload in v0.1).
- Notes (short, optional).

Accounting-basis handling:
- Cash basis summary uses receipt/payment dates.
- Traditional accounting summary uses invoice/bill dates and requires additional fields.
- If a user has selected “not sure”, do not produce a tax-year total labelled as a return-ready figure; provide a raw transaction export and a clear warning.

### C. Expense register
Fields:
- Transaction date and payment date.
- Supplier/reference label (optional).
- Description.
- Amount in GBP.
- Category chosen from a neutral editable list.
- Paid / unpaid status.
- Evidence reference.
- Business-use percentage (optional; only as a recorded user input, not an automated deductibility decision).
- Notes.

Do not label every expense “allowable”. Use “recorded business expense” and explain that deductibility depends on the user's circumstances and HMRC rules.

### D. Mileage log
Fields:
- Date.
- Vehicle type.
- Start and end location (optional; suggest coarse location rather than home address).
- Journey purpose.
- Business miles.
- Vehicle identifier chosen by user (e.g. Vehicle A; registration not required).
- Tax-year rate schedule reference.
- Reimbursement/other adjustment field only if reviewed by a tax specialist.

Rate tables must be date-versioned. HMRC's current simplified rates for 2026–27 are 55p per mile for the first 10,000 car/goods-vehicle business miles, 25p thereafter, and 24p for motorcycles. The prior car/goods-vehicle first-band rate before 6 April 2026 was 45p. Do not assume that employee mileage rules and sole-trader simplified-expenses rules are identical in all circumstances. Do not apply a flat-rate deduction automatically where the vehicle's eligibility is unknown or the user has claimed capital allowances / vehicle expenditure that prevents use of the mileage method.

### E. Working-from-home hours log
- Month and year.
- Hours of business use at home.
- Optional note.
- Show the HMRC simplified-expenses bands as an informational reference only: 25–50 hours/month = £10; 51–100 = £18; 101+ = £26. The simplified method requires at least 25 hours/month and excludes telephone/internet business proportions.
- Do not assume that the flat rate is more beneficial than actual costs.
- Keep this sole-trader feature distinct from employee homeworking tax relief. HMRC says employees cannot claim relief for unreimbursed homeworking costs for 2026–27, although eligible claims for the previous four tax years may remain possible.

### F. Year-end review and export
- Filter by tax year.
- Show recorded income and expenses with clear date basis and accounting-method label.
- Show mileage log and home-working-hours log separately.
- Flag missing dates, missing categories and incomplete evidence references.
- Export CSV files with stable headers and ISO dates.
- Export a human-readable summary that says “records summary — not a tax return”.
- No tax bill, tax rate, personal allowance, National Insurance or net-profit forecast in v0.1.
- Export all underlying records; do not hide excluded/uncategorised entries.

### G. Backup and restore
- Versioned JSON backup.
- Validate schema and version before import.
- Preview record counts and date ranges before restore.
- Offer merge and replace only with clear explanations and confirmation.
- Reject malformed, oversized or incompatible files without changing existing records.
- Test round-trip restore, duplicate IDs and interrupted import.
- Explain that local browser data can be lost if site/browser data is cleared.

## 6. UX and trust requirements

- Local-first, no account required in initial concept.
- No telemetry, analytics or external requests in the records workflow by default.
- Never send records to a server or AI service without a separate, explicit, informed opt-in and a documented privacy/security review.
- Do not upload receipt images or bank statements in v0.1.
- Never ask for Government Gateway login, passwords, UTR or NI number.
- Explain where data lives, what is exported and what is not.
- Keyboard operable, responsive, visible focus, semantic labels, readable contrast, clear error messages.
- Plain English and no unexplained tax jargon.
- Avoid false precision; distinguish raw records from tax calculations.
- Deletion and backup behaviour must be tested and explained.

## 7. Data model and integrity rules

Suggested entities:
- BusinessProfile
- IncomeRecord
- ExpenseRecord
- MileageRecord
- HomeWorkingMonth
- TaxYear
- RuleSetVersion
- BackupMetadata

Rules:
- Store money as integer pence, not floating-point currency.
- Preserve original transaction dates and entered values.
- Keep accounting date, payment date and invoice date separate.
- Store rule-set version and effective date for any displayed HMRC rate.
- Never rewrite historical records when a rate changes.
- Use stable IDs and schema versioning.
- Preserve uncategorised records.
- Do not calculate a single “profit” figure unless the calculation scope and exclusions are explicit; v0.1 should avoid presenting one as taxable profit.

## 8. Non-functional and QA acceptance criteria

Before any release candidate can be considered:
1. All create/edit/delete workflows work with keyboard and touch.
2. Reload and real browser restart preserve records.
3. Backup → clear test data → restore round trip preserves IDs and all fields.
4. Invalid/oversized/incompatible backup cannot corrupt current records.
5. CSV opens correctly in common spreadsheet applications; verify commas, quotes, Unicode, newlines, currency and formula-injection protection.
6. Date and tax-year boundaries tested around 5/6 April and leap years.
7. Mileage threshold tests cover 9,999 / 10,000 / 10,001 miles and rates before/after 6 April 2026.
8. Home-working thresholds tested at 24 / 25 / 50 / 51 / 100 / 101 hours.
9. Cash vs traditional accounting date behaviour tested with invoices paid in a later tax year.
10. Storage quota/unavailable cases fail safely and clearly.
11. Exact packaged artifact tested, not only development source.
12. Privacy review and plain-language user test completed before collecting real records.

## 9. Discovery gates before build

Conduct at least five interviews with UK sole traders. Ask users to demonstrate their current workflow with fictional or anonymised examples. Do not collect their tax records.

Proceed to a prototype only if:
- at least three of five independently describe the same recurring records/evidence/handover problem;
- at least two agree to test the proposed workflow;
- existing accounting software or spreadsheets do not already solve the problem adequately;
- users can explain why a separate tool would reduce effort rather than create duplicate entry.

Stop or pivot if users primarily need MTD submissions, bank feeds, invoicing, or a full accounting package. Calderform should not take on those obligations casually.

## 10. Official requirements sources reviewed 29 November 2026

- HMRC — records for self-employed people: https://www.gov.uk/self-employed-records
- HMRC — what records to keep: https://www.gov.uk/self-employed-records/what-records-to-keep
- HMRC — how long to keep records: https://www.gov.uk/self-employed-records/how-long-to-keep-your-records
- HMRC — cash basis and traditional accounting: https://www.gov.uk/self-employed-records
- HMRC — MTD software requirements: https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax
- HMRC — digital record keeping: https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records
- HMRC — quarterly updates: https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates
- HMRC — MTD software finder: https://www.gov.uk/guidance/find-software-that-works-with-making-tax-digital-for-income-tax
- The Income Tax (Digital Obligations) Regulations 2026: https://www.legislation.gov.uk/uksi/2026/336/made
- HMRC — simplified expenses overview: https://www.gov.uk/simpler-income-tax-simplified-expenses/overview
- HMRC — simplified expenses, vehicles: https://www.gov.uk/simpler-income-tax-simplified-expenses/vehicles
- HMRC — simplified expenses, working from home: https://www.gov.uk/simpler-income-tax-simplified-expenses/working-from-home
- HMRC — employee working-from-home tax relief: https://www.gov.uk/tax-relief-for-employees/working-at-home

## 11. Open decisions

- Is TaxDesk a separate one-off product or a free/paid companion to JobDesk?
- Is local-only storage acceptable to the target user, or do they require secure cloud sync?
- Would users pay for evidence organisation and accountant handover when accounting software already exists?
- Should v0.1 omit mileage/home-working calculations entirely and only record the raw facts?
- What support burden would file attachments create? Current recommendation: no attachments in v0.1.
- Does the product need to handle MTD users as a companion record viewer, or explicitly exclude them entirely? Do not decide without user research.

**Decision:** specification ready for customer discovery review; no build approved.
