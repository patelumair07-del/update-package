# Calderform product portfolio discovery and readiness review

**Prepared:** 31 December 2026  
**Status:** Internal working document — discovery only; not a product launch decision  
**Scope:** JobDesk, TaxDesk, ParcelDesk, and business operations beyond the public calculator  
**Source branch:** `calderform/product-portfolio-discovery-2026-12-31`  
**Production impact:** None. No merge, deployment, checkout, customer access, data collection, or public claims.

## Executive decision

Stop spending development time on further Job Pricing Calculator refinements. The immediate portfolio priority is:

1. **JobDesk — highest priority for product readiness work, but remains private/HOLD.** Audit and verify the existing v0.10 product before considering any new functionality.
2. **TaxDesk — structured discovery only.** The UK tax software environment is undergoing a major Making Tax Digital transition, but building a compliant submission product would be a substantial regulatory, integration, support and maintenance commitment.
3. **ParcelDesk — structured discovery only.** Generic parcel booking, label generation, courier comparison and tracking are already available free or cheaply from established providers. A differentiated use case has not yet been evidenced.
4. **Business operations — build the internal operating system:** product decision records, support/complaint handling, release evidence, risk register, product-cost discipline and a clear separation between public products, private prototypes and ideas.

This is a prioritisation decision, not approval to launch or sell any product.

## 1. Portfolio boundaries

| Product/workstream | Current state | This review authorises | Still not authorised |
|---|---|---|---|
| Free Job Pricing Calculator | Only public product | No further calculator feature work in this workstream | New tracking, new paid tier, or deployment changes |
| JobDesk | Private v0.10 prototype; HOLD | Readiness audit, evidence review, test planning and internal documentation | Customer access, sale, public deployment, feature expansion or paid offer |
| TaxDesk | Discovery-only concept | Competitor/regulatory research and a narrowly scoped opportunity assessment | Tax calculations, tax advice, HMRC filing, MTD claims, API integration or build |
| ParcelDesk | Discovery-only concept | Competitor research and definition of possible problem spaces | Courier booking, label purchasing, tracking integrations, carrier contracts or build |
| Business operations | In progress | Internal systems and decision documentation | Paid services, customer commitments, outreach or unapproved publication |

## 2. JobDesk — existing product audit

### Verified product shape from the archived v0.10 source

JobDesk is a browser-based local toolkit for independent service businesses. The inspected prototype contains:

- Job estimates with labour hours/value, materials, travel and other costs, contingency and target margin.
- A saved-job list with search and status filtering.
- Actual revenue and cost capture for completed work.
- Business-performance summaries across recorded jobs.
- Printable customer-facing estimate sheets.
- CSV export and JSON backup.
- JSON import with merge and replace modes.
- Storage write/read probe, storage-failure protection and raw-data rescue.
- A 1,000-job record limit in the inspected build.
- Local browser storage under a versioned key; no cloud sync or automatic backup.
- Warnings not to enter client names/contact details and not to assume records move with the file or browser.

The estimate print sheet deliberately excludes internal costs and margin. It describes itself as an indicative estimate, not an invoice or binding quotation. Tax, VAT and general overhead are not automatically calculated.

### Existing QA evidence

The archived JobDesk v0.10 test report records **41 checks**: 31 primary checks plus 10 compatibility/fault-injection checks. Covered areas include save/read, actuals, JSON backup and restore, merge conflict handling, invalid imports, CSV formula protection, print invocation, quote text safety, mobile overflow, 1,000-job export, stale-write protection, storage failure handling and absence of uncaught JavaScript errors.

Important limitations in that report:

- It used Chromium 144 with simulated localStorage, captured downloads and a print stub.
- Real file navigation was blocked.
- Physical-device testing was not performed.
- A passing temporary storage probe does not prove persistence after closing/reopening, moving the file, changing browser profiles or clearing browser data.
- A simulated print call does not prove the final printed/PDF output is correct across browsers.
- The report is historical evidence for the archived v0.10 build, not proof that a current build has been tested.

### JobDesk readiness work — no feature expansion yet

The next work should close evidence gaps rather than add features:

1. **Build identity:** locate the exact current v0.10 source, record its hash/version and establish which file is the authoritative build.
2. **Real persistence:** test save → close browser → reopen same origin/file → verify records; repeat after browser restart and profile change.
3. **Recovery:** test backup creation, merge restore, replace restore, corrupt JSON, duplicate IDs, conflicting IDs, partial writes and recovery after simulated storage failure.
4. **Data safety:** confirm whether browser storage can be cleared by ordinary browser cleanup; ensure warnings are visible before users rely on saved records.
5. **CSV compatibility:** open exports in LibreOffice and Microsoft Excel where available; confirm quoting, encoding, decimal handling and formula-injection protection.
6. **Print acceptance:** inspect real print preview/PDF on Chromium and Firefox; verify customer output contains no internal cost, labour value, margin or private job notes.
7. **Responsive acceptance:** manually inspect common laptop, tablet and narrow mobile widths, including the smallest supported viewport.
8. **Accessibility:** keyboard-only navigation, focus order, labels, error/status announcements and a screen-reader pass.
9. **Data minimisation:** keep client personal data out of the local record model unless a separate privacy/security review justifies it.
10. **Release decision:** produce a pass/fail matrix and explicit residual-risk list before reconsidering HOLD.

**Current recommendation:** JobDesk is the strongest near-term product candidate because a substantial prototype already exists. It is not ready to sell based on the current evidence. Keep it private and do not expand its scope until the above verification work is completed and the owner separately approves a change of status.

## 3. TaxDesk — regulatory and competitive discovery

### Current UK regulatory context

HMRC's current MTD for Income Tax timetable is staged by qualifying income:

- More than **£50,000** in the 2024–25 tax year: start from **6 April 2026**.
- More than **£30,000** in the 2025–26 tax year: start from **6 April 2027**.
- More than **£20,000** in the 2026–27 tax year: start from **6 April 2028**.

HMRC says compatible software must create, store and correct digital records, send quarterly updates and support submission of the tax return. HMRC's software finder lists products that have gone through its recognition process; HMRC does not endorse a provider.

### Competitive evidence

- Sage advertises a free sole-trader tier with income/expense records, a Self Assessment summary and MTD readiness.
- Dext Solo advertises MTD quarterly reporting for practices from £2.50 per client per month.
- Established accounting and tax products already combine records, bank feeds, receipt capture, tax summaries and/or MTD submissions.

### Implication

A generic TaxDesk that records income/expenses, calculates tax or submits MTD returns would enter a crowded category and create high accuracy, compliance, support and integration obligations. An HMRC-compatible submission product is not a sensible first build for a solo, zero-spend studio without a confirmed scope, technical route, recognition requirements and ongoing maintenance capacity.

### Discovery questions to answer before any build

- What exact user and tax situation is TaxDesk intended to serve?
- Is the intended job record organisation, tax-year preparation, an educational checklist, tax estimation, or formal filing? These are materially different products.
- Which existing free products already solve that exact job?
- Is the proposed product expected to store personal/financial data?
- Would it make tax calculations, recommendations or filing submissions? If yes, what qualified review, HMRC recognition and support model would be required?
- Could a narrow non-submission utility provide value without implying tax advice or MTD compatibility?

**Current recommendation:** keep TaxDesk discovery-only. Do not build a tax calculator or claim HMRC/MTD compatibility. First define the exact job it would perform and assess whether a genuinely narrow, non-filing utility has a defensible purpose.

## 4. ParcelDesk — competitive discovery

### Competitive evidence

- Royal Mail Click & Drop advertises no monthly software fee. It imports orders from marketplaces, supports shipping rules, reports, API imports, postage purchasing and Royal Mail/Parcelforce services.
- Parcel2Go Smart Send advertises a free shipping-management platform with marketplace integrations, courier comparison, bulk labels, tracking and automation.
- Sendcloud advertises a free plan for up to 20 parcels per month, with paid tiers from £7/month plus per-label fees.
- Specialist last-mile/courier platforms serve operators needing driver allocation, route planning, live tracking and proof of delivery; published prices can be materially higher.

### Implication

A generic parcel dashboard, label generator, courier comparison tool or tracking page would compete against established free tools with carrier relationships and marketplace integrations. Building direct carrier integrations also creates operational dependency, support burden and potentially commercial/API costs.

### Discovery questions to answer before any build

- Does ParcelDesk mean parcel booking for online sellers, parcel tracking for recipients, returns management, claims/evidence handling, or dispatch/route management for a delivery operator?
- Which user group has a problem that Royal Mail Click & Drop and Parcel2Go Smart Send do not solve?
- Is the problem frequent and costly enough to justify switching?
- Can the first version solve it without carrier API access, buying labels, live tracking integrations or paid infrastructure?
- What sensitive information would be stored (addresses, phone numbers, order details, delivery evidence), and what privacy/security controls would be required?

**Current recommendation:** keep ParcelDesk discovery-only. Do not build a general shipping platform. The first milestone is a precise product definition and a competitor gap that can be demonstrated from evidence.

## 5. Business operations workstream

The following internal operating improvements can proceed without public launch or customer contact:

- **Product register:** one source of truth for product status, owner, scope, dependencies, risks and decision history.
- **Decision log:** record what is approved, rejected, deferred and why; prevent old pricing or launch assumptions resurfacing.
- **Risk register:** data loss, privacy, security, regulatory, supplier dependency, cost and support risks for each product.
- **Support procedure:** internal handling for genuine inbound enquiries, privacy requests and complaints; no response-time promises until capacity is defined.
- **Release evidence pack:** exact build hash, tests, known limitations, manual checks, rollback/recovery steps and approval state.
- **Cost register:** keep infrastructure and software costs at zero where possible; record any dependency that could introduce charges before enabling it.
- **Product boundary review:** ensure private prototypes are not accidentally listed as available products or described as ready for sale.
- **Commercial evidence discipline:** separate public competitor facts, internal technical facts, user feedback, customer demand and willingness-to-pay evidence. Never treat one as proof of another.

## 6. Prioritised execution sequence

| Priority | Work | Output / exit condition |
|---|---|---|
| 1 | JobDesk source and build identity audit | Exact authoritative source and version recorded |
| 2 | JobDesk persistence/recovery/CSV/print acceptance plan | Reproducible test cases and clear pass/fail criteria |
| 3 | JobDesk real-browser verification | Evidence across supported desktop browsers; unresolved risks documented |
| 4 | TaxDesk definition and regulatory boundary | One-sentence user/problem definition and explicit non-goals |
| 5 | TaxDesk competitor gap analysis | Evidence-backed gap or decision to stop |
| 6 | ParcelDesk definition and user/problem split | Decide which parcel workflow the name refers to |
| 7 | ParcelDesk competitor gap analysis | Evidence-backed gap or decision to stop |
| 8 | Calderform operating register | Product status, risks, costs, decisions and release evidence in one maintained record |

## 7. Guardrails

- No customer interviews, recruitment, surveys, cold outreach or public posting.
- No paid services, paid APIs, subscriptions, carrier contracts, checkout or billing changes.
- No new product build merely because a product name exists.
- No customer data, personal addresses or sensitive records in prototypes.
- No deployment, merge, public launch or change to production without explicit approval.
- No claim of tax compliance, HMRC recognition, courier integration, customer demand, revenue or product readiness without evidence.
- Keep the repository public as currently configured; do not change visibility.
- Keep PR #33 open, draft and unmerged. This portfolio document is on a separate branch and does not alter that PR.

## 8. Research sources

### TaxDesk
- HMRC — [Find out if and when you need to use MTD for Income Tax](https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax) — thresholds and start dates.
- HMRC — [Choose the right software for MTD for Income Tax](https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax) — required software capabilities and HMRC software finder.
- Sage — [Sole Trader](https://www.sage.com/en-gb/products/sage-sole-trader/) — published free and paid feature scope.
- Dext — [Dext Solo MTD software](https://dext.com/uk/mtd-it/solo-mtd-software) — practice-oriented MTD product and published starting price.

### ParcelDesk
- Royal Mail — [Click & Drop](https://parcel.royalmail.com/click-and-drop) — free shipping platform and integrations.
- Parcel2Go — [Smart Send](https://www.parcel2go.com/SmartSend) — free shipping-management offer.
- Sendcloud — [UK pricing](https://www.sendcloud.com/en-uk/pricing/) — free and paid tiers.
- InstaDispatch — [UK courier software pricing](https://www.instadispatch.com/courier-software-pricing/) — specialist courier/last-mile platform pricing and scope.

**Research limitation:** provider pages describe their own products and prices. They are not independent quality assessments, market-share evidence or proof of customer demand. Recheck prices and capabilities before any external comparison or commercial decision.
