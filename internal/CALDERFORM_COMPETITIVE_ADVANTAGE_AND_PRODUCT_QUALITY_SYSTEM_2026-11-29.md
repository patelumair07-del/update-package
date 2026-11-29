# Calderform — Competitive Advantage & Portfolio Quality Operating System
**Prepared:** 29 November 2026  
**Status:** Internal working strategy and test standard. Not a public promise, launch approval, compliance certification or evidence of customer validation.

## 1. Executive decision

Calderform should compete through **focused usefulness, trustworthy execution and low-friction ownership**, not by trying to out-feature established platforms.

The portfolio is too broad to build and maintain all at once. The commercial engine should be a small number of tightly scoped products, supported by a shared quality standard. Every other product remains in discovery until a repeated customer problem is evidenced.

The immediate priorities are:
1. Finish independent release verification for JobDesk v0.10. Keep its Payhip listing invisible until the release gate passes.
2. Improve the free Job Pricing Calculator as the primary low-friction discovery and trust experience.
3. Validate the most valuable unresolved job-costing workflow before adding JobDesk features.
4. Keep TaxDesk, ParcelDesk and HomeDesk in structured discovery, not premature development.
5. Establish a repeatable product QA and customer-feedback system across every product.

## 2. What competitors mean for Calderform

### JobDesk / service-business tools

The category is crowded. Cleaning-specific platforms advertise quoting, scheduling, customer management, invoicing, payments, staff tools and profitability reporting. Examples found in the current scan include Cadi, Opso, ServiceM8, CleanFlo, Spotless Solutions, Knockround and CleanQuote UK. Some offer free entry tiers; others use subscriptions. A standalone offline calculator or quote tool is therefore not a sufficient differentiator.

**Strategic implication:** Do not attempt to become a cheaper clone of a full field-service platform. JobDesk must own a narrower job-economics workflow that existing systems either make too complex, too expensive or do not explain clearly. Candidate differentiators to validate—not assume—include:
- A transparent, explainable price calculation that distinguishes markup from margin.
- A simple estimate-to-completed-job review, with missing cost inputs clearly exposed.
- A no-account, local-first workflow for operators who do not want a full CRM.
- Portable records and understandable backup/restore.
- A clear boundary between recorded surplus and full business net profit.

Before adding any of these, interview operators and observe their actual workflow. Do not claim uniqueness until competitor product testing and user evidence support it.

### TaxDesk / UK sole-trader records

This is not an empty market. Established bookkeeping products already advertise receipt capture, mileage, bank feeds, invoicing and MTD filing. HMRC's requirements mean a records-only export tool must not be marketed as MTD-compatible or as a replacement for compatible software.

**Strategic implication:** TaxDesk should remain a narrow record-organisation and accountant-handover hypothesis. Its possible advantage is an approachable evidence organiser for a specific underserved workflow—not a weaker imitation of accounting software. If users already solve the problem adequately inside their accounting package, do not build it.

### ParcelDesk / online sellers

Royal Mail provides Click & Drop and a broad partner ecosystem, including shipping, tracking and returns platforms. Rebuilding label buying, order imports or carrier integrations would put Calderform into a mature, integration-heavy category.

**Strategic implication:** Continue investigating only the post-dispatch financial and exception workflow: postage cost per order, returns, delayed/lost/damaged parcel cases, claims, refunds/replacements and recovered amounts. Require seller evidence of a repeated spreadsheet/manual workaround before building.

### HomeDesk / home-working administration

Generic task and time-tracking tools already exist. A generic to-do list would have weak differentiation.

**Strategic implication:** Split employee and self-employed use cases. Test whether people want a calm privacy-first workday planner, workload reflection and personal records without surveillance. Do not build screenshots, keystroke monitoring, covert scoring or employer surveillance.

## 3. Calderform's proposed competitive promise

Use this as an internal product-design principle, not yet as a public marketing claim:

> Small, dependable tools that make one important business task easier to understand and complete—without forcing a small operator into a complicated platform.

Every product must demonstrate at least three concrete advantages:
- **Clarity:** a new user can understand the purpose and next action without coaching.
- **Trust:** calculations, data handling, limitations and recovery behaviour are visible and honest.
- **Low friction:** the user can reach the core outcome quickly, with no unnecessary account, setup or data collection.
- **Portability:** where records matter, the user can export and recover their own data.
- **Fair value:** price is proportionate to the problem solved and alternatives considered.
- **Focused scope:** the product does its promised job reliably rather than advertising a long feature list.

These are design targets. They become differentiators only when customers value them and the product proves them.

## 4. Portfolio sequencing

| Workstream | Current evidence/status | Next work | Build decision |
|---|---|---|---|
| Free Job Pricing Calculator | Existing website source; live deployment and real-device experience need verification | Test calculations, mobile UX, keyboard use, error states and conversion clarity | Improve only after source/live and regression checks |
| JobDesk | Existing v0.10 RC; static checks reported; real-browser/storage QA not complete | Exact archive test, persistence, saved jobs, CSV, JSON restore, print, older-browser compatibility | HOLD paid release until all critical tests pass |
| Job Cost Review Sheet | Website refers to private testing; exact current artifact not independently re-confirmed | Locate artifact, inspect formulas, create fictional test cases | No public claims until artifact and tests verified |
| Quote Follow-up Tracker | Concept | Interview quote-issuing businesses; map reminders, outcomes and lost-quote reasons | Discovery first |
| Job Scope & Change Pack | Research/document concept; not a legal document | Scenario-test scope, exclusions, variations and approval trail; review legal boundaries | Discovery and document QA first |
| TaxDesk | Requirements v0.1 only | Interview sole traders; test whether current accounting tools leave a real records/handover gap | No code until discovery gate |
| ParcelDesk | Opportunity assessment v0.1 only | Interview small sellers; map spreadsheet workarounds and claims/recovery workflow | No code until discovery gate |
| HomeDesk | Research hypothesis | Separate employee/self-employed interviews; identify one repeated job | No code until discovery gate |
| Shared product foundation | Patterns exist in JobDesk; no formal shared library confirmed | Define and test reusable interaction, storage, export, recovery and accessibility patterns | Build incrementally from proven needs |

**Capacity rule:** one primary product release at a time. Research can run in parallel, but product development must not fragment the business.

## 5. Mandatory product test standard

No product is called tested merely because its source parses or a screenshot looks good. Each product receives a test profile appropriate to its function.

### A. Universal checks for every interactive product
1. First-use comprehension: a new tester can identify the purpose and complete the core task.
2. Functional path: normal, boundary, empty, invalid and cancellation cases.
3. Data integrity: save, edit, delete, reload, duplicate prevention and recovery where applicable.
4. Error handling: unavailable storage, malformed input, interrupted action and safe failure.
5. Accessibility: keyboard-only path, focus visibility, labels, contrast, semantic structure and zoom.
6. Responsive behaviour: narrow mobile, tablet and desktop widths; no clipped controls or horizontal overflow.
7. Browser compatibility: named minimum supported browser plus current Chrome/Edge/Firefox/Safari where relevant.
8. Performance: no unnecessary blocking, runaway loops, excessive assets or unbounded data growth.
9. Privacy/security: collect only required data; no secrets in source; explain local/cloud storage and third parties.
10. Regression: preserve all existing features and supported backup formats.
11. Documentation/support: clear instructions, limitations, troubleshooting and contact route.
12. Release identity: exact version, archive/file inventory, SHA-256 and recorded test environment.

### B. Product-specific test profiles

**Calculator**
- Independent hand-calculated examples for labour, materials, overhead, contingency, margin and rounding.
- Zero, negative, blank, very large and decimal input cases.
- Margin versus markup explanation; reset and preset interactions.
- Copy/print/export if present; mobile layout and keyboard operation.

**JobDesk**
- Save/edit/delete and saved-job rendering.
- Persistence after genuine browser close/reopen and after opening the same file again.
- Multiple tabs and stale-write conflicts.
- CSV download and inspection of actual contents in spreadsheet software.
- JSON backup, merge/replace restore, malformed-file rejection and no data loss on failed restore.
- Print preview and customer-facing privacy of the print sheet.
- Storage quota/disabled storage and browser compatibility.
- Explicit warning that incomplete actual costs do not equal full net profit.

**Quote Follow-up Tracker**
- Due-date calculations, time zones, overdue and completed states.
- Duplicate quotes, rescheduling, cancelled jobs and lost/won outcomes.
- Reminder behaviour and consent boundaries if notifications/email are ever introduced.
- Export and backup integrity.

**Job Scope & Change Pack**
- Scenario coverage: original scope, exclusions, variation request, price/time impact, approval, rejection and audit history.
- Clear versioning and readable customer copy.
- No misleading claim that the document replaces legal advice or a signed contract.

**Job Cost Review Sheet**
- Formula audit against independently calculated fictional examples.
- Blank cells, zero values, negative adjustments, rounding and category totals.
- Clear distinction between estimated, actual and missing values.
- No claim of net profit unless all relevant costs are captured.

**TaxDesk**
- Schema validation, tax-year boundaries, mileage-rate versioning, duplicate records and source-evidence references.
- Correct distinction between employee and sole-trader home-working rules.
- Export completeness and accountant readability.
- No tax calculation, filing or MTD claim unless separately scoped, verified and authorised.

**ParcelDesk**
- Order/parcel reference uniqueness, carrier/service changes, multiple parcels per order and split shipments.
- Returns, lost/damaged/delayed states, claim deadlines, evidence references, refunds and replacements.
- Reconciliation totals against fictional carrier invoices.
- Avoid buyer personal data; no carrier integration claim without a tested authorised integration.

**HomeDesk**
- Employee and self-employed data paths remain distinct.
- Time zones, daylight-saving transitions, recurring tasks and incomplete work.
- User control over reminders and data deletion/export.
- No surveillance or employer access by default.

### C. Defect severity and release gates

- **P0 blocker:** data loss, wrong financial result, security/privacy exposure, broken core workflow, unsafe restore. Release blocked.
- **P1 major:** core task materially confusing or unreliable, export/print broken, major accessibility failure. Release blocked unless explicitly scoped as unsupported and removed from claims.
- **P2 moderate:** workaround exists; document and prioritise before wider release.
- **P3 minor:** cosmetic or low-impact issue; record and schedule.

Release gate: all P0 and P1 defects closed; regression suite passes; manual critical paths pass; limitations and support route documented; exact release artifact matches the tested artifact. Repeat build → test → review → fix → rebuild → retest until stable.

## 6. Customer evidence and product-market fit gates

For each proposed product:
- Conduct at least five conversations with distinct target users.
- At least three independently describe the same recurring problem without being led.
- At least two demonstrate an existing workaround, cost, delay or error.
- At least two agree to test a working prototype with a defined follow-up.
- Test the actual workflow, not just a feature list or mock-up.
- Record contradictory evidence and reasons users reject the idea.
- Pause or change direction if the problem is rare, already solved adequately or not worth paying to fix.

A compliment is not purchase intent. A waitlist click is not retention. A prototype test is not a sale.

## 7. Customer experience and trust work

Before accepting paid orders:
- Publish accurate product pages with audience, outcomes, screenshots, version, compatibility, system requirements and exclusions.
- Provide a short demo or sample workflow.
- Make purchase, delivery, first-use and support instructions explicit.
- Publish appropriate sole-trader business identity/contact disclosures, privacy notice, terms and digital-content cancellation/refund information.
- Complete relevant privacy and ICO fee checks before adding non-essential tracking.
- Do not use testimonials, customer counts, endorsements or compliance badges without evidence.
- Make data storage, backups, deletion and export understandable before the customer enters important records.

After purchase:
- Provide a quick-start path and sample data.
- Include a recovery guide and clear support route.
- Ask whether the customer completed the intended task, where they got stuck and what they still use another tool for.
- Track refunds, support issues and repeat use, not just downloads.

## 8. Commercial scorecard

Review monthly once real data exists. Do not invent baseline values.

| Metric | What it tells us |
|---|---|
| Qualified visitors by audience/source | Whether the right people find us |
| Demo-to-product-page progression | Whether the product promise earns interest |
| Product-page-to-purchase conversion | Whether value, trust and price are persuasive |
| First-use activation | Whether buyers reach the core outcome |
| Time to first useful result | Whether onboarding is simple |
| 7/30-day meaningful return use | Whether the workflow has ongoing value |
| Refund and support-contact rate | Whether expectations and quality match |
| Export/backup success | Whether users can trust their records |
| Referral and bundle attachment rate | Whether the portfolio creates real additional value |
| Contribution per sale | Whether pricing covers fees, support and maintenance |

For one-off tools, retention means continued usefulness, successful repeat tasks, updates, referrals and purchases of genuinely complementary tools—not artificially forcing a subscription.

## 9. Immediate execution queue

1. **JobDesk release verification:** remain blocked until real-browser storage, restart, CSV, JSON restore and print tests can be performed on the exact v0.10 archive. Previous simulated-browser assertions are useful but do not close this gate.
2. **Calculator QA:** verify the exact source against the live site, then run the full calculation and accessibility matrix on phone and desktop.
3. **Artifact inventory:** locate and classify the actual Job Cost Review Sheet, Quote Follow-up Tracker and Job Scope & Change Pack files before claiming they exist as working products.
4. **Customer evidence:** prepare neutral interview scripts for service operators, sole traders, online sellers and home workers. Do not send outreach without approval.
5. **TaxDesk / ParcelDesk / HomeDesk:** continue research and interview preparation; no premature coding.
6. **Website trust audit:** review live deployment, mobile performance, product clarity, contact/privacy/terms readiness and analytics status. Source review alone is not a live-site test.
7. **Shared foundation:** define versioned standards from the patterns already proven in JobDesk; do not abstract untested features into a framework.

## 10. Decision log and constraints

- Calderform is a sole-trader business, not a limited company.
- No paid advertising or new recurring costs without approval.
- No public-sales activation or Payhip product/banking changes without approval.
- No production website deployment or public marketing claims without approval.
- No customer outreach or public community posts without approval.
- Do not install software on the Chromebook or alter the user's device without permission.
- Keep the existing product portfolio and original wider business vision in view.
- Separate verified facts, vendor claims, customer opinions, hypotheses and untested assumptions in every report.

## 11. Research references checked 29 November 2026

These are starting points for competitor monitoring, not independent proof of competitor performance:
- Knockround UK cleaning software comparison: https://knockround.co.uk/cleaning-business-software/
- Spotless Solutions cleaning software: https://spotless-solution.co.uk/
- Opso UK pricing: https://opsohq.com/uk/pricing
- CleanFlo: https://cleanflo.io/
- ServiceM8 UK pricing: https://www.servicem8.com/gb/pricing/
- Royal Mail approved third-party shipping partners: https://www.royalmail.com/business/parcels/shipping-solutions/third-party-partners
- HMRC compatible software finder: https://www.gov.uk/guidance/find-software-thats-compatible-with-making-tax-digital-for-income-tax
- MTD sole trader comparison (secondary source; verify features against vendor/HMRC): https://mtdpicks.co.uk/best-mtd-software/sole-traders/

**Current conclusion:** Calderform's competitive edge is not yet proven. The strongest route is to deliver a small number of excellent, honest, focused tools, verify them properly, and let repeated customer problems determine what gets built next.
