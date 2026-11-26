# CALDERFORM — Master Roadmap & Operating Log

**Last updated:** 26 November 2026 — operational recheck  
**Status:** Pre-launch; JobDesk is in private release-candidate testing.  
**Purpose:** Single source of truth for priorities, blockers and decisions. Update this file instead of creating parallel plans.

## Executive status

Calderform is an early-stage UK sole-trader software business. Its first product, Calderform JobDesk, is a local browser-based job estimate and profitability tracker for small service businesses.

**Current stage: Stage 3 — privacy, analytics and release governance.**  
The product exists, but there is no validated demand, no confirmed sale, no live checkout and no approved commercial launch.

## Stage gates

| Stage | Workstream | Status | Exit condition |
|---|---|---|---|
| 1 | Business foundations | Mostly complete | Business direction, website, private repository and first product established |
| 2 | JobDesk product | Private RC; testing incomplete | Real Chromebook browser tests pass and compatibility limits are documented |
| 3 | Privacy and analytics | In progress — current priority | Controller/contact details, lawful basis, provider terms and consent behaviour verified; privacy notice accurate |
| 4 | Customer validation | In progress / evidence insufficient | Five genuine UK owner conversations; evidence of a real problem and willingness to pay |
| 5 | Banking and payments | Waiting | Mettle decision, then payment-provider setup and end-to-end test |
| 6 | Commercial readiness | Not started | Product, legal, pricing, checkout, delivery, refund and support gates all pass |
| 7 | Launch and growth | Not started | Explicit approval to launch; monitor real usage and feedback |

Do not skip a gate because another task looks more interesting. Do not create new workstreams unless they remove a blocker or materially improve the current gate.

## Current priority: Stage 3 — privacy and analytics

### Completed
- Private feature branch: `feature/metricool-consent-gate`.
- Draft PR #1: https://github.com/patelumair07-del/update-package/pull/1.
- Consent UI defaults to off; Metricool loads only after a saved affirmative choice.
- Storage-failure handling hardened; pending tracker load is suppressed after a failed change-of-choice attempt.
- Keyboard focus returns to the Cookie settings control after a successful choice.
- Local Node mocked-DOM harness: 10 state-flow/accessibility checks passed.
- Source inspection of the Metricool tracker completed.
- Reviewed Metricool's current public Legal Terms (3 November 2026): Website Tracker processor role, data categories, 36-hour identifiable-IP limit, no cookies/local/session storage or persistent visitor IDs, and published AWS EMEA Luxembourg / STR Spain subprocessors. Signed DPA still needs to be requested and checked.
- Reviewed Netlify's 2025 Self-Serve Agreement, current DPA (9 June 2026), and 4 November 2026 update notice. The 2025 agreement defines Customer Content broadly and says the DPA applies if applicable; the DPA lists hosted-site visitors and IP addresses. The updated agreement explicitly includes end-user request logs and DPA coverage, but Netlify says its changes take effect on 4 December 2026, so it must not be treated as governing the account yet. Confirm which terms apply today and whether the DPA covers the Free Usage Tier. The DPA states 90-day online / one-year offline system-log retention and UK transfer mechanisms (UK Extension to EU-US DPF or IDTA as applicable); exact site-log applicability remains unconfirmed.
- Reviewed current ICO PECR guidance, including the new statistical-purposes exception. Working decision: keep Metricool analytics opt-in because its tracker processes IP and page information to deduplicate visitors; do not rely on the analytics exception unless the provider's aggregation process is confirmed and the exception is properly assessed.
- Internal privacy notice draft exists on `docs/privacy-notice-draft`.
- ICO public-register guidance recorded: a PO Box or alternative address can be used instead of a home address for the register; controller identity still needs to be accurate.
- Provisional DPO assessment recorded. Current small-business scope appears unlikely to require a DPO, but reassess if the scale or nature of processing changes.

### Still blocked / outstanding
1. Confirm the controller identity and a suitable public/business correspondence address. Do not publish the proprietor's full legal name or home address without explicit approval.
2. Request and review Metricool's signed DPA; confirm the published subprocessor list, transfer safeguards and aggregated analytics retention apply to the account.
3. Confirm which Netlify Self-Serve Agreement governs the account today and whether the 9 June 2026 DPA applies to the Free Usage Tier; after 4 December, confirm the updated agreement's effect. Verify subprocessors and whether DPA log retention applies to this site's visitor-request records.
4. Finalise the UK GDPR lawful basis (working option: valid consent) and the PECR assessment for the actual tracker; retain opt-in until confirmed.
5. Run real-browser tests in desktop and mobile browsers using Network and Storage/Applications panels.
6. Add a public privacy-notice link only after the notice and implementation are accurate and approved.
7. Re-run accessibility and regression checks after any final change.

**Important test boundary:** The 10 passing checks are mocked-DOM state-flow tests. They are not real-browser, network, cookie, storage-panel or mobile tests. No live deployment has been made.

## JobDesk product

- Candidate: v0.10 Private RC.
- ZIP: `JobDesk_v0.10_Private_RC.zip`.
- ZIP SHA-256: `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`.
- HTML SHA-256: `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`.
- Archive integrity, byte identity and static JavaScript syntax checks passed.
- Headless Chromium test attempts timed out; this is an environment limitation, not a product pass or confirmed product defect.
- User-side Chromebook test still required: extract ZIP, open `jobdesk.html`, save and reopen a job, CSV export, JSON backup/delete/restore, print preview, then delete sample data.
- Do not change features or upload a new commercial build until this test is complete and demand evidence justifies changes.
- Proposed £9.99 one-time price is unvalidated. Payhip listing remains private/invisible; v0.10 upload is not confirmed.

## Customer validation

- Target: five genuine conversations with UK cleaning, mobile valeting/detailing or similar service-business owners.
- Outreach has been sent; no replies are confirmed as of the latest check.
- Daz Valeting thread: https://mail.google.com/mail/u/0/#all/thread-f:1882938468068599344
- Do not send further outreach or follow-ups without explicit approval. Wait several working days before considering one polite follow-up to Daz.
- Do not present JobDesk as validated or available to buy.
- Ask about recent real jobs, quote overruns, actual labour/material/travel costs, current tracking methods and existing spend. Do not lead with a product pitch.

## Banking and payments

- Mettle application submitted 25 November 2026.
- User instruction: wait until **28 November 2026** before checking status. Do not restart or interfere with the application before then.
- Once approved, evaluate Mettle → Stripe → Payhip connection and test payment/delivery before sales.
- Do not use the user's personal Monzo account as the business primary account.
- No spending or paid subscriptions without explicit approval.

## Commercial release gates

Before any paid launch, verify all of the following:
- Product works on supported devices and browsers.
- Product description, screenshots and compatibility claims are accurate.
- Sole-trader identity and usable contact route are settled.
- Privacy notice, analytics configuration and provider terms are accurate.
- Pricing, checkout, payment fees, delivery, support and refund terms are ready.
- Consumer statutory rights are preserved.
- Test purchase, download, extraction and first-run instructions work.
- User explicitly approves publication and launch.

## Parallel operational checks — 26 November 2026

These checks were run alongside the Stage 3 privacy work; they do not change the stage order.

### GitHub / consent implementation
- Rechecked PR #1: still open as a draft, with no submitted reviews or inline review threads.
- Feature branch is 4 commits ahead of `main`, 0 behind; one file changed (`index.html`, +93/-3).
- Re-fetched the exact feature-branch HTML and parsed both inline JavaScript blocks with the JavaScript engine: both passed syntax parsing.
- No new PR reviews or inline review threads were present at the latest check.
- Confirmed the public `main` HTML blob remains `6c46f8ec78749a101e003a8d4efab92c8dcf6acc`; no deployment or merge occurred.
- Static checks confirm the Metricool hash, opt-in guard, in-memory withdrawal guard and keyboard focus return are present.
- These checks do not replace the 10 mocked-DOM tests or the outstanding real-browser/network tests.

### Customer discovery / inbox
- Rechecked Gmail inbox after 25 November: no replies from the business research contacts or Daz Valeting were present in the returned results.
- Daz Valeting's research email was sent on 26 November at 16:20 UTC. No follow-up is due yet; wait several working days and do not send another message without explicit approval.
- Five completed owner conversations remain the validation target; current confirmed count remains zero.

### Mettle
- Latest visible Mettle email remains the 25 November email-verification message.
- User's instruction remains to wait until **28 November 2026** before checking the application. Do not restart, reapply or take further verification action before that date.

### Metricool account
- Metricool brand ID `4557047` still has no social network connected. Brand settings retrieval is blocked until a network is connected.
- Do not connect a social account or publish/schedule content without the user's explicit approval.
- The absence of a connected social network does not block source-code consent work, but it limits connected-account analytics and scheduling.

### Provider clarification drafts (not sent)
- Created a Gmail draft to `legal@metricool.com` requesting the current Website Tracker DPA, confirmation of Free Plan eligibility, and confirmation of the published subprocessor/processing details. Draft ID `r6858667624082005056`.
- Created a Gmail draft to `privacy@netlify.com` asking which Self-Serve Agreement governs the existing Free Usage Tier account, whether the 9 June 2026 DPA applies, whether its log-retention schedule covers site visitor request records, and which subprocessors/UK transfer mechanism apply. Draft ID `r-4910625167356223541`.
- Neither message has been sent. Sending either remains subject to explicit user approval.

### Current work limits
- No customer replies, no validated demand, no completed Chromebook QA, no confirmed Mettle approval, no signed Metricool DPA and no confirmed Netlify account-specific DPA status.
- No public post, outreach follow-up, email to Metricool, merge, deployment, purchase or account change was made during this recheck.

## Operating rules

- Keep one active priority at a time; do not jump between marketing, product features, banking and outreach.
- Distinguish **done**, **tested**, **blocked** and **not started**. Never call an untested feature verified.
- Private source changes and draft documentation are permitted. No merging, deployment, public posts, external outreach, spending, purchases, account changes or public disclosure of full legal name without explicit approval.
- No claims of halal certification. Keep business conduct transparent and avoid interest-based finance or deceptive sales.
- Update this roadmap at the end of each substantial work session.
