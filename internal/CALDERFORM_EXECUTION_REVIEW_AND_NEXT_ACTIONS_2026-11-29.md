# Calderform — Execution Review & Next Actions
**Date:** 29 November 2026
**Repository:** `patelumair07-del/update-package`
**Purpose:** Record concrete results from the portfolio audit, JobDesk archive verification, calculator source review and customer acquisition readiness work. This is an internal evidence record, not a launch approval.

## 1. Completed in this work session

### JobDesk v0.10
- Recovered the exact original `JobDesk_v0.10_Private_RC.zip` from the Library (11,801 bytes).
- SHA-256: `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`.
- ZIP integrity check passed; exact expected members were present: `jobdesk.html` and `START_HERE.txt`.
- Approved release manifest and bundled verification script passed.
- ZIP HTML member and standalone Library HTML were byte-identical; HTML SHA-256: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`.
- One inline JavaScript block passed `node --check`; no external scripts, `replaceChildren` or `replaceAll` references.
- Prior independent source-function tests remain 8/8 pricing calculations and 9/9 validation/merge behaviours. They do not replace real browser interaction tests.

**Decision: HOLD.** The exact archive is verified, but actual browser persistence after restart, saved-job rendering, CSV/JSON file downloads, restore, print, multi-tab and physical mobile tests remain outstanding. Managed Chromium policy blocked navigation. No policy was bypassed. Payhip has not been changed.

### Portfolio asset audit
- Inspected repository root and public directory. Root `index.html` and `public/index.html` share the same blob SHA: `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- Source labels itself Public beta 0.20. It presents the free Job Pricing Calculator as ready to use and says paid products are not available to buy.
- No exact source/worksheet artifacts were located in the current repository or Library searches for Quote Follow-up Tracker, Job Scope & Change Pack or Job Cost Review Sheet. This is an artifact-location result, not proof that files do not exist elsewhere.
- Website labels: Quote Follow-up Tracker = idea/concept; Job Scope & Change Pack = research prototype, not a legal document; Job Cost Review Sheet = private-testing label only. These labels do not establish that working implementations exist.
- TaxDesk and ParcelDesk have written discovery documents; HomeDesk remains a research hypothesis. No implementation should be assumed.

## 2. Free calculator source review

Exact reviewed source blob: `2e42d035006bccf1a21856263d2cf1f4187233d9`.

Observed source characteristics:
- Single inline JavaScript block; no external script tags.
- BigInt integer-pence calculations with ceiling division.
- Suggested price formula uses target profit margin as a percentage of selling price, not markup on cost.
- Input changes invalidate stale results and disable copy/print until recalculation.
- Three presets (cleaning, detailing, freelance), proposed-quote comparison, clipboard fallback and print action.
- No localStorage, sessionStorage or IndexedDB references in the inspected source.

This is a source review only. The eight independent arithmetic vectors and 20 boundary/interaction tests remain NOT RUN in a real browser. Do not label the calculator fully tested until the exact source passes desktop/mobile, keyboard and print/copy checks.

## 3. Customer journey — working design, not yet deployed

1. **Discovery:** useful educational content about pricing jobs, hidden costs, margin versus markup and quote mistakes.
2. **Free outcome:** the calculator should produce a clear estimate, explain each component and state exclusions (tax/VAT, overheads not entered, no guarantee of market price).
3. **Trust:** explain local processing, whether data is stored, what is not collected, and the limits of each tool. Keep copy consistent with actual source behaviour.
4. **Paid consideration:** JobDesk demonstration with fictional data, exact feature list, browser requirements, one-time £9.99 price and honest limitations—but only after release and legal gates pass.
5. **Activation:** a short first-run checklist, sample job, backup test and plain-language explanation of estimate versus actuals.
6. **Retention:** useful repeat workflow, safe exports/backups, support playbook, changelog and a clear feedback channel.
7. **Expansion:** recommend a complementary tool only when it addresses a distinct evidenced need; do not force subscriptions or bundles.

No funnel instrumentation or analytics should be added until the current privacy and consent gates are resolved. Do not add forms or tracking contrary to the current website's stated privacy behaviour without explicit approval.

## 4. Proposed customer validation experiment

Initial segment candidates: independent domestic cleaners and mobile detailers. This is a hypothesis, not validated product-market fit.

- Seek five voluntary feedback conversations, not mass outreach.
- Observe two users working through fictional calculator examples, with permission.
- Ask what they currently use, where estimates fail, how they record actual costs, what they already pay for, and what would stop them buying a £9.99 one-off tool.
- Count only completed conversations and observed task outcomes; likes and clicks are not willingness-to-pay evidence.
- Do not solicit client records, financial documents or personal data.
- Avoid cold promotional email/DM to sole traders; use permitted public posts and voluntary responses unless lawful consent/conditions are established.
- No external outreach has been performed by this session.

## 5. Priority backlog

| Priority | Task | Exit evidence |
|---|---|---|
| P0 | Run exact JobDesk ZIP in an approved real browser | Save/reload/restart, CSV, JSON merge/replace, malformed restore, print and multi-tab evidence with browser/OS/version |
| P1 | Execute calculator C01–C08 and V01–V20 | Actual results, browser/device, source hash, defect log and retest |
| P1 | Locate complementary product assets | Canonical source/archive, version, parent, hash, run instructions and tests—or classify as concept |
| P1 | Confirm website source against live Netlify | Live HTML/version, HTTP status, privacy/noindex/checkout guardrails; no production changes without approval |
| P1 | Prepare volunteer usability sessions | Neutral script, fictional tasks, consent, anonymised scorecard; no unsolicited outreach |
| P2 | Create product-specific onboarding and demos | Short demo scripts and support docs based on tested features only |
| P2 | Define shared product quality standard | Reusable test fixtures, release manifest, accessibility and backup/export checks |

## 6. No changes made

- No Payhip upload, removal, price or visibility change.
- No banking or payment setting changes.
- No public sales activation.
- No Netlify production deployment or website source change.
- No analytics activation, tracking, new forms or external outreach.
- No paid subscriptions or other costs.

## 7. Evidence links

- [Product asset inventory and release evidence](https://github.com/patelumair07-del/update-package/blob/main/internal/CALDERFORM_PRODUCT_ASSET_INVENTORY_AND_RELEASE_EVIDENCE_2026-11-29.md)
- [Master portfolio and delivery register](https://github.com/patelumair07-del/update-package/blob/main/internal/CALDERFORM_MASTER_PORTFOLIO_DELIVERY_REGISTER_2026-11-29.md)
- [Competitor benchmark and customer validation](https://github.com/patelumair07-del/update-package/blob/main/internal/CALDERFORM_COMPETITOR_BENCHMARK_AND_CUSTOMER_VALIDATION_2026-11-29.md)
- [Calculator regression vectors](https://github.com/patelumair07-del/update-package/blob/main/internal/FREE_JOB_PRICING_CALCULATOR_ARITHMETIC_REGRESSION_VECTORS_2026-11-29.md)
- [JobDesk v0.10 evidence review](https://github.com/patelumair07-del/update-package/blob/main/internal/JOBDESK_V0_10_EVIDENCE_REVIEW_2026-11-29.md)


### Additional calculator fixture check — 29 November 2026
- Independently recomputed reference arithmetic for C01–C08 using integer-pence ceiling division: 8/8 expected outputs matched.
- This checks the fixture arithmetic only. It is not a run of the embedded browser JavaScript and does not count as implementation/browser QA.


### JobDesk customer onboarding and demonstration preparation — 29 November 2026
- Created `internal/JOBDESK_V0_10_FIRST_RUN_ONBOARDING_DRAFT_2026-11-29.md`: first-run storage test, fictional test-job workflow, field explanations, margin-vs-markup explanation, CSV vs JSON guidance, Merge vs Replace warnings, privacy and troubleshooting.
- Created `internal/JOBDESK_V0_10_PRIVATE_DEMO_SCRIPT_2026-11-29.md`: four-minute fictional demonstration storyboard, expected reference figures, caveats, neutral interview questions and recording acceptance checklist.
- Both documents were fetched again from GitHub after commit to verify their contents.
- These are internal drafts, not published customer materials. Their claims must be checked against the final tested build. No real-browser testing was completed in this work block; JobDesk remains HOLD.
- No Payhip, Netlify, banking, analytics, public sales or external outreach changes were made.


### Customer growth operating system and new product hypotheses — 29 November 2026
- Added `internal/CALDERFORM_CUSTOMER_ACQUISITION_ACTIVATION_RETENTION_AND_IDEA_PIPELINE_2026-11-29.md`.
- Defines a customer journey from discovery through repeat use, a baseline measurement plan, low-cost acquisition experiments, support issue taxonomy and severity levels, activation/retention workflow, 30-day execution sequence and stop/continue rules.
- Added seven ranked product hypotheses. Leading adjacent idea: Job Reality Review, preferably a JobDesk workflow rather than an immediate standalone product. Other hypotheses: Quote Change Log, Repeat-Job Price Memory, Parcel Recovery Ledger, Sole-Trader Evidence Handover, Home-Worker Admin Boundary and Microbusiness Handover Pack.
- Document fetched from GitHub after commit and checked for funnel, idea pipeline and operating restrictions.
- This is an internal plan. No customer interviews, outreach, acquisition experiments, analytics activation or production changes were performed. JobDesk remains HOLD.


### JobDesk Job Reality Review validation protocol — 29 November 2026
- Added [JobDesk Job Reality Review Customer Validation Protocol v0.1](JOBDESK_JOB_REALITY_REVIEW_CUSTOMER_VALIDATION_PROTOCOL_v0.1_2026-11-29.md).
- Converts the estimate-to-actual hypothesis into a neutral 20–25 minute exploratory session: recent-behaviour interview, fictional job task, concept comprehension, concrete commitment check and observation scorecard.
- Defines segment-specific five-session exploratory gates and explicit continue/redesign/stop criteria. It distinguishes observed behaviour, reported behaviour, hypothetical interest, commitments and actual commercial evidence.
- This is a research protocol only. No participants were recruited, no interviews or outreach occurred, no JobDesk code changed, and no feature is represented as shipped. JobDesk v0.10 remains HOLD pending real-browser QA.


### Public operator problem-signal scan — 29 November 2026
- Added [Calderform Operator Problem Signals](CALDERFORM_OPERATOR_PROBLEM_SIGNALS_2026-11-29.md), based on public UK small-business and cleaning discussions.
- Signals include time/travel/material inputs, variable job duration, spreadsheet workarounds, price confidence and customer acceptance of rate increases.
- These are self-selected anecdotes, not prevalence data, customer interviews or willingness-to-pay evidence. The note explicitly records what remains unproven.
- Added neutral probes to the Job Reality Review validation protocol, including forgotten costs, unpaid admin/travel time, overrun decisions and existing spreadsheet workflows.
- No recruitment, outreach, product code changes or customer validation occurred. JobDesk remains HOLD.


### TaxDesk MTD Readiness Planner opportunity review — 29 November 2026
- Added [TaxDesk MTD Readiness Planner Opportunity & Requirements v0.1](TAXDESK_MTD_READINESS_PLANNER_OPPORTUNITY_AND_REQUIREMENTS_v0.1_2026-11-29.md), grounded in current HMRC guidance.
- Recorded staged qualifying-income thresholds: above £50,000 from 6 April 2026, above £30,000 from 6 April 2027, and above £20,000 from 6 April 2028. Qualifying income is gross self-employment/property income before expenses, not profit.
- Proposed a free, no-account readiness checklist and accountant/software-provider question planner. Explicitly excludes digital statutory record keeping, HMRC submissions, tax calculations and claims of compatibility.
- Set a five-conversation discovery gate and public-release legal, accessibility, privacy and source-freshness gates.
- Brief fetched from GitHub after commit and checked for thresholds and exclusions. This is discovery only: no code, outreach, analytics, promotion or production changes.


### HMRC workflow detail check — 29 November 2026
- Opened and checked HMRC's first-time MTD guidance and signed-up guidance directly.
- Confirmed spreadsheet users may continue using spreadsheets but need compatible bridging software for quarterly updates and tax-return submission; HMRC's software finder lists recognised products, including free and paid options.
- Confirmed digital records in compatible software include amount, date and category; quarterly updates are summaries, not tax returns.
- Updated the TaxDesk opportunity brief to direct users to HMRC's software finder and avoid positioning Calderform as a record-keeping or bridging solution.
- No code or public claims changed.


## Shared Product Quality Standard v1.0 — 29 November 2026
- Created [Calderform Shared Product Quality Standard v1.0](CALDERFORM_SHARED_PRODUCT_QUALITY_STANDARD_v1.0_2026-11-29.md) as the operational release-control standard for apps, spreadsheets, templates and digital products.
- Adds nine stage gates (intake through post-release), a universal test matrix, product-specific minimum profiles, evidence-class rules, P0–P3 defect disposition, a release-manifest template and a go/no-go checklist.
- Explicitly distinguishes static/unit/simulated checks from real-browser, device, end-to-end and operational evidence. Blocked and not-run tests cannot be marked passed.
- The document is internal policy, not proof that any product has passed. Existing JobDesk v0.10 and calculator release blockers remain unchanged.


## Release QA execution board — 29 November 2026
- Added [Calderform Release QA Execution Board](CALDERFORM_RELEASE_QA_EXECUTION_BOARD_2026-11-29.md), a case-by-case execution register for JobDesk v0.10 and the Free Job Pricing Calculator.
- JobDesk has 20 test cases and calculator has 14. Each records acceptance evidence and current state (PASS, BLOCKED, NOT RUN or source-only); no blocked test is presented as passed.
- Rechecked Remote Desktop Commander device status: penguin remains offline. Managed Chromium policy still blocks navigation and printing; no policy change, installation, paid top-up, production deployment or Payhip action was made.
- The board preserves the existing commercial HOLD and separates the calculator's 8/8 reference-fixture arithmetic result from unrun browser implementation tests.




## TaxDesk paper prototype and portfolio artifact audit — 29 November 2026
- Created [TaxDesk MTD Readiness Planner Paper Prototype v0.1](TAXDESK_MTD_READINESS_PLANNER_PAPER_PROTOTYPE_v0.1_2026-11-29.md) and fetched it again to verify the committed content.
- The prototype defines six screens, four fictional scenarios, neutral usability prompts, a per-session scorecard and a five-session exploratory decision gate. It avoids collecting sensitive tax identifiers or real figures and does not make personal eligibility decisions.
- Recursive Git tree and code-search checks found no tracked implementations for Quote Follow-up Tracker, Job Scope & Change Pack or Job Cost Review Sheet. The result is repository-only; it is not proof that no artifact exists elsewhere. No duplicate product has been rebuilt.
- No TaxDesk code, customer recruitment/outreach, public promotion or production change has occurred. TaxDesk remains discovery-only.




## JobDesk Job Reality Review paper prototype — 29 November 2026
- Created [Job Reality Review Paper Prototype v0.1](JOBDESK_JOB_REALITY_REVIEW_PAPER_PROTOTYPE_v0.1_2026-11-29.md) and fetched it again to verify the committed content.
- Six-step flow compares original quote/time with actual time and listed direct costs, asks the operator to explain variance, and carries one optional learning into the next quote. A reduced flow is included to test data-entry burden.
- The fictional example explicitly labels £100 as quoted amount less listed actual direct costs and £25/hour as a partial figure before excluded costs; neither is called profit. Missing estimates are not silently treated as zero.
- The prototype is discovery material only. No code, participant recruitment, outreach or JobDesk v0.10 changes were made. Validate one segment before writing an implementation specification.
