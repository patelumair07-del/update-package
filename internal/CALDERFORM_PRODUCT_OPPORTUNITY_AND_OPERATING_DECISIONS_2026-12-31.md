# Calderform — second-stage product opportunity and operating decisions

**Prepared:** 31 December 2026  
**Branch:** `calderform/product-portfolio-discovery-2026-12-31`  
**Classification:** Internal strategy; no product launch or customer research authorisation  
**Research method:** Public competitor and official guidance review. No interviews, surveys, outreach or customer data used.

## 1. What the market evidence changes

The first portfolio review identified three candidate products. This second review compares their actual competitive environments and the product scope already available in JobDesk.

### JobDesk: a possible gap, not a proven opportunity

JobDesk has a coherent existing workflow: estimate a job, save it locally, record actual revenue/costs, compare performance, print a customer estimate, and back up/export records.

The competitive set splits into two broad groups:

- **Full job-management suites:** Tradify and Fergus combine quoting, job records, scheduling, invoicing, communications, team workflows, supplier integrations and job costing. Tradify's published UK Lite price is £34 per user/month; Pro is £37 and Plus is £44. Fergus lists Essentials from £39/month and Pro from £45/month. These are supplier-published prices and should be rechecked before external use.
- **Lightweight calculators and templates:** cheaper/free tools can calculate a quote, but may not connect the estimate to actual job outcomes.

A plausible positioning hypothesis is therefore:

> A simple, local-first job estimate and profitability record for a one-person service business that does not need a full job-management subscription.

This is not a validated market gap. JobDesk's current localStorage model, manual backups and lack of cross-device sync are both potential cost advantages and significant limitations. It must not be described as a cloud business-management system.

### TaxDesk: the free baseline is already strong

Sage Sole Trader Free currently advertises:
- Digital income and expense records.
- One connected bank account.
- Up to 25 auto-categorised transactions per month.
- Manual receipt records.
- Up to five sales invoices per month.
- An SA103S Self Assessment summary.
- MTD readiness for non-VAT-registered sole traders.

That creates a difficult starting point for a new, general-purpose sole-trader tax product. Other providers also advertise free MTD options, although exact eligibility, transaction caps and submission capabilities vary.

TaxDesk should not try to compete as a bookkeeping package or tax-filing product without a distinctive, defensible workflow and a credible compliance/integration path.

### ParcelDesk: free shipping management is a mature baseline

Current provider pages show:
- Royal Mail Click & Drop: no monthly software fee, order imports, marketplace integrations, shipping rules, postage purchasing, reporting and API imports; users pay for postage.
- Parcel2Go Smart Send: a free plan with marketplace integrations, courier comparison, booking, tracking and shipping management; postage is purchased separately.
- Sendcloud: a free plan for up to 20 parcels per month, subject to its stated conditions, with paid plans for additional features.

A generic shipping dashboard, label generator, courier comparison or tracking tool is not a credible first opportunity for Calderform.

## 2. Comparative decision matrix

Scores are directional judgement, not measured market data. 1 = weak/unfavourable; 5 = strong/favourable. "Build burden" scores ease of building safely, so a higher score means a lighter burden.

| Criterion | JobDesk | TaxDesk | ParcelDesk |
|---|---:|---:|---:|
| Existing working prototype available | 4 | 1 | 1 |
| Clear initial product scope | 4 | 2 | 2 |
| Competitive whitespace hypothesis | 3 | 1 | 1 |
| Regulatory/integration burden | 4 | 1 | 3 |
| Data/privacy risk manageability | 3 | 1 | 2 |
| Build burden for a solo developer | 4 | 1 | 2 |
| Zero-spend feasibility | 4 | 2 | 2 |
| Overall next-step priority | **1st** | **3rd** | **2nd** |

The ranking is a work-priority decision, not a claim of market demand or likely commercial success.

## 3. Recommended product boundaries

### JobDesk — retain as the main product-development candidate

**Target hypothesis:** one-person, UK-based service operators who quote repeatable jobs, want to understand whether estimates matched actual costs, and do not need a multi-user field-service platform.

**Potential core promise:** "Estimate the job. Record what actually happened. Learn what to charge next time."

**Keep in scope for the existing prototype:**
- Estimate and print a customer-facing estimate.
- Save a job record locally.
- Record actual revenue and costs.
- Compare estimated and actual job outcomes.
- Export and restore the user's own records.

**Keep out of scope unless separately justified:**
- Customer CRM and contact database.
- Staff scheduling, GPS or dispatch.
- Invoicing and payment collection.
- Accounting, bank feeds or tax calculations.
- Cloud sync and multi-user collaboration.
- Automated messages and recurring billing.
- AI-generated quotes or autonomous pricing recommendations.

**Release gate:** the v0.10 acceptance plan must pass real-browser persistence, backup/restore, CSV, print privacy, keyboard and screen-reader checks. Until then, JobDesk remains private/HOLD.

### TaxDesk — pause general product development

**Potential narrow direction to investigate:** a plain-language MTD readiness and record-completeness organiser that helps a user understand what records and questions to take to their existing accountant or HMRC-recognised software.

This direction is only a hypothesis. It must not:
- Calculate tax liability or recommend tax treatment.
- Submit quarterly updates or Self Assessment returns.
- Claim HMRC recognition, approval or MTD compatibility.
- Store financial records or personal tax data without a separate data/security review.
- Substitute for an accountant or HMRC guidance.

**Go/no-go test:** identify a concrete workflow not already adequately handled by HMRC guidance or a genuinely free provider. If no meaningful gap exists, retire the concept rather than building a weaker duplicate.

### ParcelDesk — pause generic shipping development

**Potential narrow directions worth desk research only:**
1. **Dispatch exception log:** a simple record of parcels with problems, actions taken and resolution status.
2. **Claims evidence checklist:** a structured reminder of what evidence a sender should preserve before contacting a carrier.
3. **Dispatch reconciliation:** a lightweight way to compare an order export with a manually maintained dispatch record.

These are possible problem spaces, not approved features. Existing providers already cover much of order management, tracking and returns. Any tool involving recipient names, addresses, phone numbers, order details or delivery evidence would need a specific privacy and retention design.

**Go/no-go test:** show a precise workflow that existing carrier/marketplace tools do not already solve adequately, and that can be delivered without paid APIs, carrier contracts or handling unnecessary recipient data.

## 4. A practical product portfolio architecture

Calderform should not build three large platforms simultaneously. A small portfolio is more credible if each product has a clearly separate role:

| Layer | Product | Role |
|---|---|---|
| Public entry point | Free Job Pricing Calculator | Simple, no-account utility |
| Main product candidate | JobDesk | Local job estimate and outcome record |
| Future discovery | TaxDesk | No build until a genuine gap is found |
| Future discovery | ParcelDesk | No build until a genuine gap is found |
| Company operations | Calderform internal operating system | Product, quality, support, risk and cost discipline |

This structure keeps the public offer honest and prevents unfinished prototypes from being mistaken for available products.

## 5. Internal operating system — minimum viable controls

The following records should be maintained as lightweight Markdown documents in the existing repository, not as a new dashboard or paid SaaS system:

### Product register
For each product, record:
- Product owner and current status.
- Intended user and job-to-be-done.
- Current authoritative source/build.
- Public/private boundary.
- Dependencies and known limitations.
- Next acceptance gate.
- Last reviewed date.

### Decision log
Each material decision should record:
- Decision and date.
- Options considered.
- Evidence relied on.
- Known uncertainty.
- Approval required or received.
- Revisit trigger.

### Risk register
Track at minimum:
- Data loss and backup/restore.
- Privacy and personal data.
- Security and dependency risk.
- Regulatory/sector-specific claims.
- Third-party service/API dependency.
- Ongoing support burden.
- Unplanned cost or billing exposure.
- Product status/marketing mismatch.

### Release evidence record
For every candidate release:
- Exact commit/build hash.
- Automated tests and their results.
- Real-browser and manual checks.
- Known defects and limitations.
- Backup/recovery instructions.
- Rollback path.
- Explicit owner decision.

### Support and complaints procedure
Prepare an internal process for genuinely received enquiries:
- Identify the product and issue.
- Acknowledge only what can be verified.
- Avoid collecting unnecessary personal data.
- Escalate privacy/security incidents rather than treating them as ordinary support.
- Record the outcome without promising an unsupported response time.
- Do not publish a support SLA until capacity and ownership exist.

### Cost and dependency register
For each external dependency:
- Provider and purpose.
- Free-tier conditions and limits.
- Whether a card or paid trial is required.
- Usage-based charges or overage risk.
- Data shared with provider.
- Cancellation/disable route.
- Last checked date.

No paid services or usage-based dependencies should be enabled without explicit approval.

## 6. Next execution plan

| Order | Work | Completion evidence |
|---|---|---|
| 1 | Establish authoritative JobDesk source and build hash | One exact source file, version and checksum |
| 2 | Run static source audit and map data flows | Field inventory, storage key, write/read/delete paths, exports |
| 3 | Prepare synthetic test fixtures | Reusable test dataset with no personal data |
| 4 | Close JobDesk acceptance blockers | Real browser evidence and documented failures |
| 5 | Maintain product/decision/risk/cost registers | Four concise, current internal records |
| 6 | Revisit TaxDesk only if a specific workflow gap is found | Evidence-backed go/no-go decision |
| 7 | Revisit ParcelDesk only if a specific workflow gap is found | Evidence-backed go/no-go decision |

## 7. Explicit limits

- This research is desk research only. It does not establish demand, customer willingness to pay, adoption or revenue.
- Competitor feature lists and prices come from provider-published pages and may change.
- No customer interviews, surveys, recruitment, cold outreach or public posting are authorised.
- No TaxDesk or ParcelDesk build is authorised.
- JobDesk remains private/HOLD.
- No payments, paid plans, subscriptions, APIs, carrier contracts, checkout or billing changes are authorised.
- No merge, production deployment or public product catalogue change is authorised.
- The repository remains public as currently configured; do not change visibility.

## 8. Source register

### Job management
- Tradify UK pricing: https://www.tradifyhq.com/uk/pricing
- Tradify job-costing workflow: https://www.tradifyhq.com/uk/features/job-costing-software
- Fergus UK product and pricing: https://fergus.com/uk/
- Fergus team management and supplier integrations: https://fergus.com/uk/features/team-management/

### Tax and MTD
- Sage Sole Trader Free: https://www.sage.com/en-gb/making-tax-digital/sole-trader/
- HMRC MTD software guidance: https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax
- HMRC MTD thresholds and dates: https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax

### Parcel and shipping
- Royal Mail Click & Drop: https://parcel.royalmail.com/click-and-drop
- Parcel2Go Smart Send: https://www.parcel2go.com/smartsend
- Sendcloud UK pricing: https://www.sendcloud.com/en-uk/pricing/

Provider-published claims are used to understand the competitive baseline, not as independent product reviews.
