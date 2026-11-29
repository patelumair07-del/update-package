# Calderform — TaxDesk, ParcelDesk & HomeDesk Opportunity Research
**Reviewed:** 29 November 2026  
**Evidence type:** Official HMRC and Royal Mail public guidance; desk research only. No customer interviews or demand validation has been completed for these concepts.

## Executive findings

1. **TaxDesk has real record-keeping relevance but a high compliance boundary.** HMRC requires sole traders to keep records of sales/income and business expenses, and retain records for at least five years after the 31 January submission deadline in the normal case. HMRC also says the records must be accurate and business transactions identifiable. A tool that organises records and creates a tidy accountant handover may be viable, but this is not evidence that users will pay.
2. **Making Tax Digital for Income Tax changes the product boundary materially.** As at this review, HMRC's staged start dates are 6 April 2026 for qualifying income over £50,000 (based on 2024–25), 6 April 2027 for over £30,000 (based on 2025–26), and 6 April 2028 for over £20,000 (based on 2026–27). Qualifying income is gross self-employment and property income before expenses. A simple CSV export or record organiser must not be marketed as MTD-compatible software. MTD functionality requires compatible software and digital records/quarterly updates; technical and HMRC requirements need a separate project.
3. **Employee HomeDesk and self-employed home-working records must be separate use cases.** From 6 April 2026, employees can no longer claim tax relief for unreimbursed working-from-home expenses for the 2026–27 tax year, although eligible claims can still be made for the previous four tax years. This does not remove the distinct sole-trader simplified-expenses route.
4. **Royal Mail Click & Drop already covers a large part of dispatch operations for free.** It offers marketplace/store integrations, spreadsheet and API order imports, shipping rules, postage purchasing, label generation, dispatch reports, product/packaging details, despatch notes, proof-of-postage documents, customs forms and, for eligible accounts, tracked returns. ParcelDesk must not compete by rebuilding these core features.
5. **ParcelDesk's only plausible early wedge is cross-carrier / seller-side recordkeeping**, such as a simple multi-carrier cost ledger, returns/issues case log and order-level shipping-cost analysis across channels. This is only a hypothesis; it must be checked against seller tools and interviews before building.
6. **HomeDesk should initially be a non-tax, non-surveillance productivity tool.** Planning, task organisation and workload reflection are clearer and safer than promising tax deductions, proof of hours or employer compliance.

## 1. TaxDesk — requirements map

### Official baseline
HMRC says sole traders must keep records of business income and expenses, plus VAT/PAYE records where relevant and records of personal income. Supporting evidence can include receipts, bank statements, invoices, till rolls and bank slips. Records do not normally need to be sent with the return but must be available if HMRC asks. For ordinary timely returns, records must be kept at least five years after the 31 January submission deadline for the relevant tax year.

HMRC says cash basis has been the default accounting method since 2024–25 unless the trader opts out or cannot use it. Traditional accounting records income when invoiced/billed, while cash basis records it when received/paid. This distinction matters if TaxDesk ever offers tax-year summaries.

### Potential low-risk product scope
- Income and expense transaction register with date, category, amount, payment status/method and evidence reference.
- Receipt/invoice reference register; optionally attach a file only after a clear privacy/storage design.
- Mileage log with journey date, start/end, business purpose, vehicle and business miles.
- Working-from-home hours log for sole traders considering simplified expenses.
- Tax-year filter and accountant export with transparent totals and category mapping.
- Data backup, restore and full export.

### Required safeguards
- Do not calculate a tax bill or tell users an expense is allowable without a reviewed rule set and clear caveats.
- Separate cash-basis and traditional-accounting views; do not silently mix dates.
- Keep business and personal transactions distinguishable.
- Do not assume simplified expenses are always best; HMRC says users may compare flat rates with actual costs.
- Mileage rules are date-sensitive. HMRC's current 2026–27 simplified mileage rates are 55p per mile for the first 10,000 car/van business miles and 25p thereafter; motorcycles are 24p. The prior rate for cars/vans before 6 April 2026 was 45p for the first 10,000 miles. Rates and eligibility must be date-versioned and checked before implementation.
- Sole-trader simplified home-working expenses require 25+ hours of business use at home per month; HMRC's flat rates are £10 for 25–50 hours, £18 for 51–100, and £26 for 101+ hours. Telephone/internet business proportions are not included in that flat rate.
- Do not conflate this with employee home-working tax relief: from 6 April 2026 employees cannot claim relief for unreimbursed homeworking costs for the 2026–27 tax year. Previous four tax years may still be claimable if eligible.
- MTD is explicitly out of scope unless Calderform undertakes a separate compliance/technical programme, meets HMRC's software requirements and verifies the product's status. No “HMRC approved” or “MTD compatible” claims.

### Product decision
**Proceed with discovery and requirements only.** A records organiser/accountant handover may be a more realistic initial proposition than “tax software”. Test whether sole traders already use spreadsheets/accounting software and what they would pay to improve record capture, evidence organisation or year-end handover.

## 2. ParcelDesk — Royal Mail overlap map

### Click & Drop already provides
- Marketplace and web-store integrations (including major platforms), spreadsheet order import and API imports.
- Shipping rules, postage purchase and service selection.
- Label creation/printing, shipping documents and customs declarations.
- Product catalogue with weights and packaging details.
- Despatch notes, proof-of-postage documents and reports of dispatched orders.
- Multi-user support and, for eligible Online Business Account users, additional manifesting and tracked-returns tools.
- Tracked Returns reporting and spreadsheet export for accounts with the Returns Portal.

### Do not build
- A replacement postage purchasing/label engine.
- A basic order-import tool or marketplace connector.
- Shipping rules that duplicate Click & Drop.
- A Royal Mail tracking/returns portal clone.
- Any Royal Mail-branded or endorsed product positioning.

### Candidate gap to test
A lightweight seller-side operational ledger that sits beside carrier tools:
- One order reference with shipping cost, carrier/service and dispatch date.
- Cross-carrier view (Royal Mail plus other carriers) without buying postage.
- Returns, damaged/lost parcel and customer-resolution case log.
- Refund/replacement cost and recovered postage tracking.
- Order contribution view after item cost, marketplace fees, packaging and shipping.
- CSV imports/exports where customers can supply their own data.

This could still overlap marketplace/accounting apps. Before any build, compare at least five seller workflows and competing tools, and ask sellers how they currently reconcile shipping spend, returns and lost-parcel claims.

## 3. HomeDesk — split the audience

### Employee / hybrid worker
Potential value: personal task planning, meeting preparation, focus blocks, workload review, project notes and healthy boundaries. Avoid collecting employer data or monitoring activity. Do not claim the tool proves working hours or enables tax relief.

### Self-employed home worker
Potential value: work planning plus optional business-hours-at-home records and a link to a separate tax-records workflow. Do not make tax claims without current HMRC rule checks.

### Employee tax context (important)
HMRC guidance says that from 6 April 2026 employees cannot claim tax relief for working from home for the 2026–27 tax year. Eligible claims may still be made for the previous four tax years. This means a general employee WFH tax-claim calculator would be outdated if pitched for current-year claims. Employer reimbursement rules are a separate matter.

### Product decision
Start with a privacy-first work organiser, not an “employee tax relief” product. Validate whether people want a simple tool beyond existing calendars, task apps and employer systems.

## 4. Priority research questions

### TaxDesk interviews
1. Where do you currently record sales and expenses?
2. How do you store and find receipts when needed?
3. Who prepares the year-end figures — you, an accountant or software?
4. What is frustrating or error-prone about the current process?
5. Are you using cash basis or traditional accounting, and do you know why?
6. Have MTD rules affected your software choice?
7. Would a local-first evidence organiser/export be useful alongside your existing accounting software, or would it create duplicate work?

### ParcelDesk interviews
1. Which platforms and carriers do you use?
2. Do you already use Click & Drop? Which features?
3. How do you reconcile postage cost against each order?
4. How are returns, damaged parcels and lost-parcel claims tracked?
5. What information do you have to copy between systems?
6. Would a cross-carrier ledger solve a recurring problem, or is your current marketplace/accounting software sufficient?

### HomeDesk interviews
1. Are you an employee, self-employed or both?
2. What does a normal work week look like?
3. Where do tasks, projects and hours currently live?
4. What breaks down: planning, focus, workload visibility or boundaries?
5. What data would you refuse to put into a third-party tool?
6. What would make you return to a lightweight organiser weekly?

## 5. Official source register

### HMRC
- Business records for self-employed people: https://www.gov.uk/self-employed-records
- What records to keep: https://www.gov.uk/self-employed-records/what-records-to-keep
- How long to keep records: https://www.gov.uk/self-employed-records/how-long-to-keep-your-records
- Cash basis and accounting records: https://www.gov.uk/self-employed-records
- Simplified expenses overview: https://www.gov.uk/simpler-income-tax-simplified-expenses/overview
- Simplified expenses — working from home: https://www.gov.uk/simpler-income-tax-simplified-expenses/working-from-home
- Simplified expenses — vehicles: https://www.gov.uk/simpler-income-tax-simplified-expenses/vehicles
- MTD eligibility and start dates: https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax
- MTD first-use guidance: https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-the-first-time
- Employee working-from-home tax relief: https://www.gov.uk/tax-relief-for-employees/working-at-home

### Royal Mail
- What Click & Drop provides: https://help.parcel.royalmail.com/hc/en-gb/articles/360000151614-What-is-Click-Drop
- Click & Drop official product overview: https://parcel.royalmail.com/click-and-drop
- Click & Drop Help Centre: https://help.parcel.royalmail.com/hc/en-gb
- Tracked Returns reporting/export: https://help.parcel.royalmail.com/hc/en-gb/articles/30665900010525-How-to-use-the-Returns-Portal
- Label creation and order import: https://help.parcel.royalmail.com/hc/en-gb/articles/360006817573-How-to-create-a-postage-label

## 6. Confidence and limitations

- Official feature and rule descriptions were reviewed on 29 November 2026.
- HMRC guidance is the primary source for the tax rules described; product implementation would still require fresh checks immediately before release.
- Royal Mail's own help centre/product pages describe Click & Drop's advertised feature set; they do not prove that every feature is available to every account or plan.
- No direct user research has yet validated TaxDesk, ParcelDesk or HomeDesk.
- No integrations, APIs, legal approvals, accounting qualifications or HMRC/Royal Mail endorsements are claimed.
