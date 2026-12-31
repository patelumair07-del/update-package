# Calderform internal operating registers

**Last reviewed:** 31 December 2026  
**Branch:** `calderform/product-portfolio-discovery-2026-12-31`  
**Purpose:** Lightweight internal source of truth for portfolio state, decisions, risks and third-party dependencies.  
**This file is not a public product or launch announcement.**

## 1. Product register

| Product/workstream | Status | Public? | Current authoritative source | Next gate | Explicit boundary |
|---|---|---|---|---|---|
| Free Job Pricing Calculator | Public product | Yes | Website repository root `index.html`; Netlify publishes `public/` | No further calculator feature work; only critical maintenance if separately justified | No payments, analytics, user accounts or collection of entered figures |
| JobDesk | Private prototype v0.10; HOLD | No | Exact archived attachment identified by SHA-256 in `JOBDESK_V010_SOURCE_AND_DATA_FLOW_AUDIT_2026-12-31.md`; authoritative/latest status not yet confirmed | Confirm source of truth, then complete real-browser acceptance | No customer access, sale, public deployment, feature expansion or paid offer |
| TaxDesk | Discovery only | No | Internal discovery documents and cited public sources | Prove a narrow workflow gap and low-risk scope | No tax calculations, tax advice, MTD claims, HMRC filing or financial data storage |
| ParcelDesk | Discovery only | No | Internal discovery documents and cited public sources | Prove a narrow workflow gap not already solved by free shipping platforms | No carrier API, postage purchases, tracking integration or recipient data storage |
| Calderform business operations | Internal workstream | No | This register and supporting internal documents | Maintain risk, cost, support and release evidence | No unapproved customer commitments or paid services |

## 2. Decision log

| Date | Decision | Reason/evidence | Revisit trigger |
|---|---|---|---|
| 2026-12-31 | Stop further calculator feature work and redirect product effort to the wider portfolio | Owner instruction | Owner explicitly reprioritises |
| 2026-12-31 | JobDesk remains private/HOLD | LocalStorage data-loss risk; historical tests were simulated; real-device, real print and screen-reader checks outstanding | Authoritative build confirmed and acceptance matrix passes; separate owner approval still required |
| 2026-12-31 | TaxDesk remains discovery-only | Sage and other providers already offer free/low-cost MTD capabilities; compliance burden is high | A narrow unmet workflow is evidenced and legal/technical route is reviewed |
| 2026-12-31 | ParcelDesk remains discovery-only | Royal Mail Click & Drop, Parcel2Go Smart Send and Sendcloud already cover much of the generic shipping workflow | A specific unserved exception/claims/reconciliation workflow is evidenced |
| 2026-12-31 | Repository remains public | Owner explicitly requested that it stay public | Owner explicitly requests change |
| 2026-12-31 | PR #33 stays open, draft and unmerged | No deployment/merge approval; base is not default branch | Explicit owner approval after release/legal review |
| 2026-12-31 | No customer interviews, surveys, recruitment or outreach | Owner's current operating constraint | Explicit new owner instruction |

## 3. Risk register

Likelihood/impact use Low, Medium or High as qualitative judgement, not measured probabilities.

| ID | Risk | Likelihood | Impact | Current control | Next action |
|---|---|---|---|---|---|
| R-01 | JobDesk records lost through browser cleanup, profile loss or device failure | Medium | High | LocalStorage warnings; manual JSON backup; rescue path | Real persistence/recovery tests and plain-language limitation |
| R-02 | Wrong or stale JobDesk source is tested or distributed | High | High | Archived file hash recorded | Identify canonical source and version before any code changes |
| R-03 | Private prototype accidentally exposed as public/available | Medium | High | Product register; public site scope boundary | Check public copy/catalogue before any future site release |
| R-04 | JobDesk print output exposes internal costs or margin | Low/Medium | High | Separate quote sheet in source | Inspect actual print preview and saved PDF |
| R-05 | Personal/client data entered into a local prototype | Medium | High | UI warns against client names/contact details | Minimise fields; document shared-device/local storage risk |
| R-06 | TaxDesk makes inaccurate tax claims or creates filing/compliance liability | Medium | High | Discovery-only; no tax calculation or filing | Keep out of build until reviewed scope and specialist input |
| R-07 | ParcelDesk handles recipient personal data without adequate controls | Medium | High | Discovery-only; no recipient data collection | Avoid personal data in initial concept; complete data map if scope changes |
| R-08 | Paid API, subscription or usage charge introduced accidentally | Medium | Medium/High | Zero-spend rule; no paid dependencies approved | Review dependency terms and billing requirements before enabling |
| R-09 | Support/complaint demand exceeds solo capacity | Medium | Medium | No SLA or public support promise | Define internal triage and escalation before launch |
| R-10 | Competitor prices/features become stale | High | Medium | Source links and review date recorded | Recheck primary provider pages before external use |
| R-11 | Production differs from candidate or deployment provenance is unknown | Medium | High | PR remains draft; production not changed | Verify deployed commit and preview through authorised hosting access |
| R-12 | Legal/privacy statements are published without verified operator/data facts | Medium | High | Legal evidence register; no invented identity/address | Complete actual data map and verify operator facts before publication |

## 4. Third-party dependency and cost register

| Dependency | Current use | Cost state | Data exposure / risk | Rule |
|---|---|---|---|---|
| GitHub | Public source repository and CI | Existing account/service; no new paid feature approved | Public repository content is visible | Keep public; no merge or deployment without approval |
| Netlify | Existing public site hosting | Existing deployment; billing/plan state not independently verified in this review | Hosting may process request logs; exact retention/terms need review | Do not change plan, billing or production settings |
| JobDesk browser localStorage | Local job record persistence | No provider subscription | Data accessible within same browser profile; no cloud backup | Keep HOLD; user-controlled backups only |
| Royal Mail Click & Drop | Competitor reference only | Provider advertises no monthly software fee; postage costs apply | Carrier/order information handled by provider | No integration or account connection |
| Parcel2Go Smart Send | Competitor reference only | Provider advertises free plan; postage and optional paid plans | Order, recipient and shipment data handled by provider | No integration or account connection |
| Sendcloud | Competitor reference only | Provider advertises free tier with limits and paid tiers | Order, recipient and shipment data handled by provider | No integration or account connection |
| Sage Sole Trader | Competitor reference only | Provider advertises free tier with limits and paid upgrades | Bank, income/expense and tax data handled by provider | No integration or account connection |
| Tradify / Fergus | Competitor reference only | Paid subscriptions/trials; published prices can change | Customer, job, staff and financial workflow data | No subscription or trial without explicit approval |

## 5. Support and complaints — internal-only procedure

When a genuine inbound message is received:

1. Identify the product and classify the issue: general enquiry, product defect, data-loss concern, privacy request, security concern, complaint or commercial enquiry.
2. Record only what is necessary to investigate. Do not request passwords, bank credentials, full payment-card details or unnecessary client/recipient information.
3. For a defect, capture product version, browser/device, steps to reproduce and expected/actual result. Use synthetic data wherever possible.
4. For a data-loss issue, stop recommending repeated writes/imports. Preserve the user's original backup and avoid destructive recovery steps.
5. For a privacy or security concern, treat it as an escalation, restrict further data collection and assess the incident before giving a definitive answer.
6. Acknowledge only verified facts. Do not promise a resolution time, refund, compensation, fix date or service level that has not been approved.
7. Record the final action and any product-risk update.

This procedure does not authorise public support promises or customer outreach.

## 6. Release evidence checklist

A product cannot be described as ready merely because an automated build passes.

- [ ] Exact source and commit/build hash recorded.
- [ ] Product status and approved scope confirmed.
- [ ] Automated tests run against the exact build.
- [ ] Real browser checks completed on declared supported platforms.
- [ ] Keyboard and screen-reader checks completed.
- [ ] Data flows, storage, backups and deletion behaviour documented.
- [ ] Privacy/security review completed for actual behaviour.
- [ ] Third-party costs, data sharing and terms reviewed.
- [ ] Known limitations written in user-facing language.
- [ ] Recovery and rollback instructions verified.
- [ ] Public pages/catalogue accurately describe what is available.
- [ ] Explicit owner approval recorded for any merge/deployment/release.

## 7. Review cadence

Review this register when:
- A product's status changes.
- A new third-party dependency is introduced.
- A security, privacy or data-loss issue is found.
- A release candidate is created.
- A provider changes its free-tier terms or pricing.
- The owner changes portfolio priorities.

No recurring paid service or automated schedule is required to maintain this register.
