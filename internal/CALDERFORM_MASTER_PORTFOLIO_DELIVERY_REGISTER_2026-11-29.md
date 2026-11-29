# Calderform — Master Portfolio & Delivery Register
**Prepared:** 29 November 2026  
**Repository:** `patelumair07-del/update-package`  
**Status:** Internal operating register. This is a planning and evidence-control document, not a public product catalogue, release promise, legal opinion or approval to launch.

## 1. Operating position

Calderform is being developed as a sole-trader software business. The intended portfolio is a family of practical, fairly priced tools for independent operators, small businesses and people who need focused admin workflows. The business must not become a pile of disconnected prototypes: each product needs a defined user, recurring problem, clear outcome, support boundary and evidence-based go/no-go decision.

**Current commercial truth**
- JobDesk is the first paid-product candidate. Its £9.99 Payhip listing remains private/invisible; public sales are not authorised.
- No confirmed paying customers, validated willingness to pay or completed owner interviews are evidenced in the source records reviewed for this register.
- One individually addressed research invitation was sent to Daz Valeting on 26 November 2026. No reply or interview is confirmed.
- JobDesk v0.10 archive identity and static checks passed, but interactive browser and real-storage tests remain blocked/not run. Commercial release remains HOLD.
- The public website source reviewed in the repository advertises the free pricing calculator and marks paid tools as private testing/research concepts. Source content is not proof of the currently deployed live state.
- Do not spend money, enable public sales, change Payhip settings, change banking details, activate analytics, or deploy production changes without the appropriate explicit approval.

## 2. Portfolio register

Status labels: **Existing** = a real artifact or source exists; **Private test** = not commercially released; **Concept** = idea only; **Research** = investigate before committing to build; **Blocked** = a named prerequisite prevents progress.

| Product / workstream | Intended user | Job to be done / problem hypothesis | Current status | Next evidence or deliverable | Priority |
|---|---|---|---|---|---|
| Free Job Pricing Calculator | Sole traders and service operators | Estimate a defensible job price from time and costs | Existing public-site feature in source; live deployment needs separate verification | Browser/phone QA, clarity review, source-vs-live check | P1 |
| **JobDesk** | Solo service operators, initially cleaners/detailers or another validated segment | Keep an estimate and completed-job actuals together; understand recorded surplus and cost outcomes | Existing private RC v0.10; archive/static checks PASS; interactive QA BLOCKED; Payhip invisible | Exact-package browser/storage/export/restore/print test; release evidence pack | **P0** |
| Quote Follow-up Tracker | Small businesses that issue quotes | Track sent quotes, next follow-up date, response and outcome without a full CRM | Concept listed on website | Interview users about current follow-up process; define a narrow offline-first workflow | P2 |
| Job Scope & Change Pack | Trades and service businesses | Record agreed scope, exclusions, variations and customer sign-off context | Research prototype / document concept; not a legal document | Test common variation scenarios; plain-language review; legal-boundary review | P2 |
| Job Cost Review Sheet | Service businesses | Review estimated vs recorded job costs and identify overruns | Private testing label on website; actual artifact/test status must be re-confirmed | Locate exact artifact, verify formulas and test with fictional cases | P1 |
| **TaxDesk** (working name) | UK sole traders and microbusinesses | Organise income/expense evidence, mileage, working-from-home records and year-end handover for an accountant | New product hypothesis; not built or validated | Official HMRC requirements map; user interviews; data model and explicit exclusions | P1 research |
| **ParcelDesk** (working name) | Small online sellers using Royal Mail and other carriers | Track dispatch evidence, postage spend, returns, parcel issues and shipping cost per order | New product hypothesis; not built or validated | Map current Royal Mail Click & Drop workflow; identify gaps without duplicating carrier tools | P1 research |
| **HomeDesk** (working name) | People working from home; separate self-employed and employee use cases | Organise work blocks, tasks, focus, time and workload without intrusive monitoring | New product hypothesis; not built or validated | Split employee vs self-employed jobs-to-be-done; privacy-first scope and interview plan | P2 research |
| Business Admin / Document Pack | Microbusinesses and independent operators | Produce repeatable checklists, handover notes, job summaries and simple admin records | Broad concept; overlaps Job Scope & Change Pack | Consolidate rather than create a generic template shop; test willingness to pay | P3 |
| Shared Calderform product foundation | All Calderform product users | Consistent accessibility, local-first storage, backups, exports, help and release quality | Existing patterns in JobDesk; no formal shared component package confirmed | Define reusable standards and a versioned starter architecture | P1 |

**Portfolio rule:** These are not simultaneous build commitments. JobDesk quality and real customer evidence come first. TaxDesk, ParcelDesk and HomeDesk remain active research tracks so the original wider Calderform ambition is preserved, but none should be marketed as HMRC-approved, Royal Mail-endorsed, tax-compliant, legally sufficient or employer-approved without direct evidence and appropriate review.

## 3. Product boundaries and differentiation

### JobDesk
- Current product is a local browser tool, not cloud accounting, CRM, scheduling, payments or tax software.
- Existing model records estimated values and actual total revenue/cost; it does not provide a detailed actual labour/material/travel variance breakdown.
- Use careful labels such as estimated cost, actual cost recorded and recorded surplus. Do not imply complete net profit where overheads, tax, owner pay or other costs may be missing.
- Candidate quoted-vs-actual variance workflow is not approved for implementation until interviews support it.

### TaxDesk
Potential modules to investigate:
1. Income and expense log with evidence/reference fields.
2. Mileage log with journey purpose and business-mileage records.
3. Working-from-home record area, clearly separating simplified-expenses eligibility from actual-cost methods.
4. Tax-year summary and accountant export.
5. Source-document checklist and reminders.

Hard boundaries:
- No tax advice or automatic tax liability promise.
- No claim of HMRC approval, Making Tax Digital compliance or direct HMRC integration unless requirements are independently met and verified.
- HMRC rules, thresholds and record-keeping requirements must be checked against current official guidance before design decisions.
- Avoid storing unnecessary sensitive personal or customer information; make backup, deletion and export behaviour explicit.

### ParcelDesk
Potential modules to investigate:
1. Order/parcel reference and dispatch status.
2. Carrier, service and postage-cost record.
3. Proof-of-postage / tracking-reference storage (reference only unless a verified integration exists).
4. Returns and lost/delayed parcel case log.
5. Postage cost and contribution per order.

Hard boundaries:
- Do not recreate Royal Mail Click & Drop label purchasing, postage accounts or order-import functions without a clear unmet need.
- No claim of Royal Mail partnership, endorsement or live tracking integration.
- Start with user-entered records and export; investigate APIs only after workflow validation.

### HomeDesk
Potential modules to investigate:
1. Daily/weekly work planning and focus blocks.
2. Task and project tracking.
3. Work-hour and workload reflection.
4. Personal boundaries and break planning.
5. Optional records useful to self-employed users, kept separate from employee wellbeing use cases.

Hard boundaries:
- Do not build employee surveillance, keystroke tracking, screenshots or covert productivity scoring.
- Do not imply legal proof of working hours or employment compliance.
- Employee and self-employed use cases must be researched separately.

## 4. Evidence ledger

| Claim / activity | Evidence currently recorded | What it does not prove |
|---|---|---|
| JobDesk archive integrity | Exact v0.10 ZIP recovered; 11,801 bytes; SHA-256 `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`; ZIP integrity passed; two expected files | Real-browser behaviour, storage persistence, or commercial readiness |
| JobDesk static source | Extracted HTML matches reviewed source; HTML SHA-256 `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`; `node --check` passed; zero `replaceChildren(` and `replaceAll(` occurrences | Compatibility with an actual Chromium 83 browser |
| JobDesk prior test report | 41 assertions passed in Chromium 144 with selected APIs disabled; localStorage simulated | Real browser restart, real filesystem download, actual old-browser installation or physical device |
| Customer discovery | One research invitation sent to Daz Valeting on 26 Nov 2026; no response/interview confirmed | Customer interest, product validation or willingness to pay |
| Prospect research | Public West Yorkshire operator shortlist compiled; no other contacts sent | Consent, owner identity, interview availability or customer status |
| Website | Repository source reviewed; public page says paid toolkit is not yet available | That current Netlify production is identical to repository source |
| Metricool privacy | Draft LIA exists; legitimate-interests approach provisionally approved in chat | Completed compliance, confirmed controller identity, fee exemption, DPA/transfer review or permission to activate tracking |

Evidence must always be labelled **verified**, **reported but not independently reproduced**, **not run**, **blocked**, or **unknown**. Do not turn a proposal, source-code comment, test simulation, prospect listing or public competitor claim into a verified customer outcome.

## 5. Current blockers and controls

### P0 — JobDesk commercial release
- [ ] Run the exact v0.10 ZIP in a functioning real browser.
- [ ] Verify save, edit, delete, rendering and persistence after a genuine browser restart.
- [ ] Verify CSV download and inspect actual file contents in a spreadsheet application.
- [ ] Verify JSON backup, restore, malformed-file rejection and preservation of existing data after failed restore.
- [ ] Verify print preview/output.
- [ ] Record browser version, OS, date, archive hash, results and defects.
- [ ] Re-check public product copy against the exact build.
- [ ] Keep Payhip invisible/private; do not upload or remove files until the test gate and upload instructions are satisfied.

### P1 — Legal, privacy and business readiness
- [ ] Confirm required sole-trader business disclosures for the actual sales channel and website.
- [ ] Prepare and review privacy notice, terms, digital-content delivery/cancellation wording, refund process and support route before paid activation.
- [ ] Complete the ICO fee self-assessment; do not assume exemption.
- [ ] Keep Metricool tracker disabled until controller identity, applicable UK/EU regime, DPA/subprocessors/transfers/retention and privacy notice are resolved.
- [ ] Do not publish a home address or personal identity detail without a clear legal need and explicit decision; equally, do not omit required disclosures.
- [ ] Verify Payhip payout readiness only through the user's authorised platform process; do not change bank settings.

### P1 — Customer evidence
- [ ] Wait several working days for the existing Daz Valeting invitation; do not send an immediate follow-up.
- [ ] Seek five genuine interviews across one or two closely related target segments.
- [ ] Record current process, recent example, frequency, impact, workaround, existing spend and objections.
- [ ] Treat the internal thresholds (3/5 independently report same pain; 2/5 agree to test; at least one concrete commitment) as directional gates, not statistical proof.
- [ ] Do not post in private groups or restricted communities without moderator permission; do not bulk-message prospects.

### P1 — Public website
- [ ] Compare the deployed Netlify page with repository source in a real browser.
- [ ] Keep paid products clearly marked unavailable until release approval.
- [ ] Ensure privacy/contact/support routes are accurate before collecting personal data or accepting payment.
- [ ] Keep noindex/release safeguards in place until the relevant public-launch approval.
- [ ] Do not buy a domain, analytics, ads or paid services without approval.

## 6. Shared product quality standard

Every Calderform product must meet these minimums before release:
- Clear target user, one primary job-to-be-done and honest non-goals.
- Plain-language onboarding and examples using fictional data.
- Keyboard support, visible focus, semantic labels, readable contrast and responsive layouts.
- Robust validation, empty/error/success states and safe handling of malformed input.
- Data model/versioning, explicit storage explanation, backup/export and tested recovery.
- No silent data loss; destructive actions require confirmation.
- Calculations have documented formulas, rounding and exclusions.
- No unnecessary personal data, hidden telemetry or unapproved third-party tracking.
- Tested exact customer package, not just a loose development copy.
- Release notes, build ID, SHA-256, browser/OS matrix, test evidence and rollback copy.
- Support instructions and known limitations included.
- Regression loop: build → test → review → fix → rebuild → retest → re-review until stable.

## 7. Business growth and retention system

Calderform should earn trust through useful products and reliable support, not inflated claims or forced subscriptions.

**Customer lifecycle**
1. Discovery: useful pricing/admin guidance and permission-based conversations.
2. Evaluation: honest product page, working demo and clear limitations.
3. Purchase: transparent price, delivery, compatibility and refund information.
4. Activation: short quick-start guide and first successful workflow.
5. Retention: dependable utility, exportable history, updates and responsive support.
6. Expansion: adjacent product only when customers demonstrate a related need.
7. Advocacy: voluntary referrals and testimonials with explicit permission.

**Measures to start with:** qualified conversations, completed interviews, demo task completion, product-page engagement where lawfully measured, purchases, activation, support issues, refunds, repeat use, referrals and customer-reported outcomes. Do not treat impressions, likes or compliments as demand. Do not introduce recurring billing merely to improve retention for a one-off utility.

## 8. Immediate execution order

1. **Unblock JobDesk verification:** re-establish a working browser test environment; the Chromebook remote device was last reported offline, so do not claim a new test has run.
2. **Prepare the TaxDesk research brief:** map official HMRC guidance into a requirements matrix, exclusions and user questions before designing screens.
3. **Prepare the ParcelDesk workflow map:** compare seller tasks with Royal Mail Click & Drop's actual scope; identify only the operational gaps worth testing.
4. **Prepare the HomeDesk split:** define separate employee and self-employed problems and privacy boundaries.
5. **Maintain customer discovery:** wait for the existing invitation response; prepare a small, respectful next cohort but do not send messages without explicit approval.
6. **Reconcile website state:** repository source, deploy preview and production must be treated as separate states until checked.
7. **Keep commercial activation blocked** until release QA and legal/support readiness are evidenced.

## 9. Decision log

- Calderform is treated as a sole-trader business, not a limited company.
- JobDesk remains the first commercial candidate and current QA priority.
- JobDesk v0.10 commercial release remains HOLD pending real interactive testing.
- Payhip remains private/invisible at £9.99; no public sales activation or banking changes.
- No paid advertising, new subscriptions, custom-domain purchase or paid tooling without approval.
- TaxDesk, ParcelDesk and HomeDesk are retained as research tracks, not build commitments.
- No analytics tracker activation until the Metricool LIA open items are resolved.
- No customer endorsement, validation or sales claim without direct evidence.

**Next review:** update this register when new test evidence, customer replies, official requirements research or approved product decisions arrive.


## 10. Official product-opportunity research update — 29 November 2026

A companion evidence memo is now stored at `internal/CALDERFORM_PRODUCT_OPPORTUNITY_RESEARCH_2026-11-29.md`.

Key implications from official HMRC and Royal Mail guidance:
- TaxDesk must not be positioned as MTD-compatible. MTD for Income Tax has staged start dates: 6 April 2026 above £50,000 qualifying income, 6 April 2027 above £30,000, and 6 April 2028 above £20,000, using the relevant prior-year qualifying-income tests. Compatible software and digital records/quarterly updates are required for people in scope.
- Sole-trader simplified home-working expenses and employee working-from-home tax relief are different regimes. HMRC says employees cannot claim tax relief for unreimbursed homeworking costs for 2026–27, although eligible prior four-year claims may remain possible. HomeDesk must not sell a current-year employee tax-claim workflow.
- HMRC requires sole traders to retain accurate business income/expense records; normal record retention is at least five years after the relevant 31 January submission deadline.
- Royal Mail Click & Drop already offers order imports, integrations, shipping rules, postage purchasing, labels, dispatch reports and returns features for eligible accounts. ParcelDesk must investigate cross-carrier cost reconciliation and returns/issues administration rather than recreate Click & Drop.

These findings strengthen the research scope only. They do not validate customer demand or authorise implementation.


## 11. TaxDesk specification progress — 29 November 2026

A discovery-stage product requirements specification is now available at `internal/TAXDESK_PRODUCT_REQUIREMENTS_v0.1_2026-11-29.md`.

It defines a deliberately narrow sole-trader records organiser and accountant handover workflow, with income/expense registers, mileage and home-working-hour logs, year-end exports, and tested backup/restore requirements. It explicitly excludes tax-return filing, tax-liability calculations, VAT/payroll, and all MTD compatibility/submission claims.

The specification incorporates the current HMRC MTD software boundary: compatible software must create/store/correct digital records, send quarterly updates and support tax-return submission; where separate software is used, required digital links must be maintained. A CSV export by itself is not represented as MTD compliance.

**Decision remains discovery only.** No TaxDesk code or prototype has been authorised. The next gate is five sole-trader workflow interviews and a check that a separate organiser would not create duplicate entry beside existing accounting software.


## 12. ParcelDesk opportunity assessment — 29 November 2026

A research assessment is now stored at `internal/PARCELEDESK_OPPORTUNITY_ASSESSMENT_v0.1_2026-11-29.md`.

Decision: do not build another label, postage-purchasing or order-import system. Royal Mail Click & Drop and established multi-carrier tools already cover those areas, including free entry-level options. Keep ParcelDesk as a research track focused on a possible seller-side parcel cost and exception ledger: cross-carrier postage reconciliation, returns, lost/damaged parcel cases, claim recovery and order contribution. No build until five relevant seller interviews and a hands-on workflow comparison establish that existing tools leave a repeated gap.

## 12. Latest competitive and quality work — 29 November 2026

- [Competitive Advantage & Portfolio Quality Operating System](CALDERFORM_COMPETITIVE_ADVANTAGE_AND_PRODUCT_QUALITY_SYSTEM_2026-11-29.md) — product differentiation hypotheses, portfolio sequencing, universal and product-specific test profiles, severity gates, customer validation and commercial metrics.
- [Website Source Readiness Check](CALDERFORM_WEBSITE_SOURCE_READINESS_CHECK_2026-11-29.md) — source-only audit of the current root/public HTML and Netlify configuration. It flags that noindex is not visible in the checked source and that complete terms/privacy readiness is not established. Live deployment remains unverified; no changes were made.
- Competitive scan confirms that service-business and cleaning software is crowded, with free tiers and broad operational suites. JobDesk must not compete only on being an offline calculator or cheap quote tool. See the operating system document for the current competitor references and differentiation hypotheses.
- Calculator source static review found one inline script, no duplicate IDs in a simple scan, integer-pence/BigInt calculations and form guards. This is not runtime QA; real browser, accessibility, mobile and independent arithmetic tests remain outstanding.

## 13. Further execution — competitor benchmark, validation and test assets (29 November 2026)

- [Competitor Benchmark & Customer Validation Plan](CALDERFORM_COMPETITOR_BENCHMARK_AND_CUSTOMER_VALIDATION_2026-11-29.md) — ServiceM8 and UK category comparisons, positioning decisions, six customer segments, neutral interview script, evidence scorecard and JobDesk hands-on test plan.
- [Product Asset Inventory & Release Evidence Register](CALDERFORM_PRODUCT_ASSET_INVENTORY_AND_RELEASE_EVIDENCE_2026-11-29.md) — recursive repository inspection and a product-by-product artifact/test evidence inventory. The inspected repository does not contain the JobDesk app source or other product builds; this is not proof they are absent elsewhere.
- [Free Job Pricing Calculator Arithmetic Regression Vectors](FREE_JOB_PRICING_CALCULATOR_ARITHMETIC_REGRESSION_VECTORS_2026-11-29.md) — eight independently derived expected-value cases and twenty boundary/interaction test cases. These are reference vectors, not browser pass results.
- Official ServiceM8 UK pricing page lists a free tier with 30 jobs/month and paid tiers; its page lists Job Profitability and Markup Billing under Premium. This makes a narrow, one-off standalone job-economics workflow a testable positioning hypothesis, not proof of superiority.
- Current source inventory gap: no portfolio-wide test suite or product release artifacts were found in the inspected GitHub tree. Exact candidate artifacts must be located before real testing can proceed.

## 14. JobDesk v0.10 artifact located and further evidence review — 29 November 2026

- Library search located `jobdesk.html` (28,477 bytes) and `TEST_REPORT.txt` (1,356 bytes). The HTML identifies itself as release candidate 0.10. The original ZIP archive has not yet been located or compared byte-for-byte.
- [JobDesk v0.10 Evidence Review](JOBDESK_V0_10_EVIDENCE_REVIEW_2026-11-29.md) records SHA-256 hashes, the prior 41-check simulated report, 8/8 actual extracted calculation-function vectors, 9/9 data validation/merge logic vectors, JavaScript syntax validation, compatibility-method scan and remaining blockers.
- Real Chromium navigation was attempted but blocked by managed policy `URLBlocklist: ["*"]`; printing is also disabled by policy. No policy changes or bypass attempts were made.
- JobDesk remains **HOLD / not fully release-verified**. Do not upload to Payhip or remove older files until the original ZIP is verified and real browser storage, downloads, restore, print and device tests pass.


## 12. Follow-up execution update — 29 November 2026

- Recovered the original JobDesk v0.10 ZIP from the Library. Archive SHA-256: `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`. ZIP CRC, exact two-member inventory, approved release manifest and included verification script passed.
- Confirmed ZIP member `jobdesk.html` is byte-identical to the separately stored candidate (SHA-256 `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`). Node syntax check passed; no `replaceChildren` or `replaceAll` references remain.
- The release remains HOLD: no real-browser restart/storage/download/restore/print test has passed in this session. Managed Chromium policy blocked navigation previously. No policy change or bypass attempted. Payhip remains untouched and Invisible at the recorded £9.99 price.
- Current GitHub `main` root and `public/index.html` have identical blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`. Source page labels itself Public beta 0.20 and says only the free calculator is available. This is repository source evidence, not a live Netlify deployment check.
- Library follow-up searches did not locate exact source artifacts for Quote Follow-up Tracker, Job Scope & Change Pack or Job Cost Review Sheet. Website labels are not implementation evidence; retain their concept/research/private-testing classifications pending artifact intake.
- Calculator source review confirms BigInt pence arithmetic, ceiling rounding, stale-result invalidation, three presets, quote comparison, clipboard fallback and print action. Its independent arithmetic and interaction vectors remain unexecuted in a real browser.
- No customer interviews, sales, conversion or willingness-to-pay outcomes were added. No outreach, deployment, paid service, Payhip, banking or analytics changes were made.

Next actions: arrange approved real-browser QA for the exact JobDesk ZIP; execute the calculator regression vectors in supported desktop/mobile browsers; locate canonical files for the three complementary products; then prepare an owner-approved customer feedback experiment without unsolicited direct marketing.


## 13. Competitive positioning update — 29 November 2026
- Additional segment research found a direct free calculator alternative from MMD Solutions that already offers no-signup quote/margin calculations, separate time categories and browser-tab-only data handling. This weakens any claim that Calderform's free calculator is differentiated merely by being free, simple, private or browser-based.
- Cleenie's provider pricing result lists £12/month Solo and £20/month Solo + invoicing. Knockround lists £19.99/month or £199/year; CleanFlo lists £19.99/month. These are broader operating suites, not direct like-for-like substitutes for a one-off JobDesk purchase. Source details and caveats are documented in the competitor benchmark.
- Revised hypothesis: calculator is an acquisition utility; JobDesk's potential wedge is the estimate → actual time/cost → variance-learning loop. This remains unproven pending real-browser QA and observed operator tests.
- Calculator UI changes are not yet authorised or justified. Test comprehension of hourly value, omitted travel/admin time, overhead treatment, margin versus markup and quote usefulness before expanding the form.
- Live Netlify verification remains unverified: public fetch failed and browser automation could not start because the provider wallet was negative. No top-up, deployment or production change was made.


## 11. JobDesk onboarding and demo preparation — 29 November 2026
Two internal pre-publication assets have been added:
- [First-run onboarding and customer help draft](JOBDESK_V0_10_FIRST_RUN_ONBOARDING_DRAFT_2026-11-29.md) — explains local storage, first-run test, estimate inputs, actuals, CSV/JSON, restore modes, privacy and troubleshooting.
- [Private demonstration script](JOBDESK_V0_10_PRIVATE_DEMO_SCRIPT_2026-11-29.md) — four-minute fictional workflow, reference example, honest product boundaries and neutral feedback questions.

Both are preparation only. They are not public documentation, product-release evidence or customer validation. Confirm every statement against the exact release build and complete real-browser testing before publication. JobDesk remains HOLD; Payhip and production settings remain unchanged.


## 12. Customer growth system and new idea pipeline — 29 November 2026
New internal operating plan: [Customer Acquisition, Activation & Retention Operating System](CALDERFORM_CUSTOMER_ACQUISITION_ACTIVATION_RETENTION_AND_IDEA_PIPELINE_2026-11-29.md).

It establishes a discovery-to-retention funnel, baseline metrics, low-cost experiments, product activation steps, support issue taxonomy, severity rules, a 30-day sequence and stop/continue criteria. No analytics or outreach is authorised by this document.

New hypotheses are ranked for discovery, not approved builds:
1. Job Reality Review (preferably integrated into JobDesk).
2. Quote Change Log.
3. Repeat-Job Price Memory.
4. Parcel Recovery Ledger.
5. Sole-Trader Evidence Handover.
6. Home-Worker Admin Boundary.
7. Microbusiness Handover Pack.

No new customer evidence has yet been collected for these ideas. JobDesk remains HOLD pending real-browser verification. Do not convert the idea list into simultaneous development commitments.


## 14. Job Reality Review — validation protocol created — 29 November 2026
[Customer Validation Protocol v0.1](JOBDESK_JOB_REALITY_REVIEW_CUSTOMER_VALIDATION_PROTOCOL_v0.1_2026-11-29.md) is now the working research method for testing the estimate-to-actual variance hypothesis.

- **State:** discovery protocol only; no prototype implementation or customer validation yet.
- **Scope:** solo service operators in one segment at a time; fictional job task; current-workaround interview; concept comprehension; concrete test commitment.
- **Decision gate:** five completed exploratory sessions in a segment; continue only if at least three independently report recurring pain, two demonstrate inadequate workarounds, and two agree to test a working workflow.
- **Guardrails:** no unsolicited outreach, no client records, no claims of statistical significance, no new SKU until integration inside JobDesk has been tested as the better option.
- **Dependency:** JobDesk v0.10 remains HOLD until approved real-browser and device QA is complete.


## 15. Public operator problem signals — 29 November 2026
[Operator Problem Signals](CALDERFORM_OPERATOR_PROBLEM_SIGNALS_2026-11-29.md) records a small desk-research scan of UK public discussions. It suggests interview topics around travel/material costs, job-duration uncertainty, spreadsheet workarounds and price/customer tension. These are anecdotes, not representative evidence or validation.

The Job Reality Review protocol now includes neutral probes for these topics. Do not expand the calculator form or build a separate SKU based on this scan. Next evidence gate remains five voluntary sessions in one clearly defined segment, with observed tasks and current-workaround comparison. No outreach or interviews have occurred.


## 16. TaxDesk MTD Readiness Planner — opportunity brief added — 29 November 2026
[Opportunity & Requirements v0.1](TAXDESK_MTD_READINESS_PLANNER_OPPORTUNITY_AND_REQUIREMENTS_v0.1_2026-11-29.md) records a potential free MTD preparation checklist for sole traders and landlords, aligned to HMRC's staged rollout. It is a discovery candidate, not a build commitment.

- **Timing:** >£50,000 qualifying income from 6 April 2026; >£30,000 from 6 April 2027; >£20,000 from 6 April 2028, subject to current HMRC rules and individual circumstances.
- **Potential value:** explain the official timeline, help users prepare questions and identify records to organise before choosing compatible software.
- **Boundary:** no statutory digital record keeping, quarterly submissions, tax returns, tax calculations, HMRC integration or compatibility claims.
- **Validation gate:** five voluntary conversations; at least three must independently report a specific unresolved preparation problem and two must complete a paper prototype without substantial assistance.
- **State:** discovery only; no implementation, promotion or customer outreach authorised.


## Shared Product Quality Standard v1.0 — 29 November 2026

The mandatory cross-portfolio release process is now documented in [Calderform Shared Product Quality Standard v1.0](CALDERFORM_SHARED_PRODUCT_QUALITY_STANDARD_v1.0_2026-11-29.md).

It formalises stage gates, universal and product-specific test profiles, evidence provenance, P0–P3 severity, release manifests and go/no-go criteria. It applies to interactive apps and non-interactive digital products, with non-applicable checks explicitly justified. Simulated tests cannot substitute for real-browser, physical-device or operational evidence. This standard does not itself certify any existing product or change any release decision; JobDesk v0.10 remains HOLD.


## Release QA execution board — 29 November 2026

[Calderform Release QA Execution Board](CALDERFORM_RELEASE_QA_EXECUTION_BOARD_2026-11-29.md) now tracks 20 JobDesk v0.10 test cases and 14 Free Job Pricing Calculator test cases with explicit evidence states. This is an execution register, not test completion. The managed browser remains policy-blocked, the remote device is offline, and the JobDesk commercial HOLD remains unchanged. No production or payment settings were modified.




## TaxDesk paper prototype — 29 November 2026

[TaxDesk MTD Readiness Planner Paper Prototype v0.1](TAXDESK_MTD_READINESS_PLANNER_PAPER_PROTOTYPE_v0.1_2026-11-29.md) is now available for internal review. It contains six conceptual screens, four fictional scenarios, a neutral moderated test script, a scorecard and a five-session exploratory gate. It is not a working tool or public release. No customer validation or implementation has started.

A fresh repository tree/code search did not locate tracked source artifacts for Quote Follow-up Tracker, Job Scope & Change Pack or Job Cost Review Sheet. This is not proof of absence from external storage; those products remain artifact-not-located pending any further canonical source discovery.




## JobDesk Job Reality Review — 29 November 2026

[JobDesk Job Reality Review Paper Prototype v0.1](JOBDESK_JOB_REALITY_REVIEW_PAPER_PROTOTYPE_v0.1_2026-11-29.md) is ready for internal review. It tests the estimate-versus-actual workflow, entry burden, interpretation and next-quote learning using fictional data. It is not a shipped JobDesk feature or approved build scope. Customer validation remains outstanding; JobDesk v0.10 release status is unchanged.
