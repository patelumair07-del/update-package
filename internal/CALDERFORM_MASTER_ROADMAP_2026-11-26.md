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


## Latest execution update — 26 November 2026

### Stage 3 review results
- Re-read the current ICO guidance on the statistical-purposes exception, third-party analytics and PECR design requirements.
- Confirmed the exception is narrow: it is for aggregate statistical information used to improve the website/service. It does not cover individual visitor logs, identifiable visitor tracking or profiling. Third-party analytics must act only on the operator's behalf for the permitted purpose, and visitors must be told what the provider does.
- Decision unchanged: retain the opt-in consent gate. Do not switch to analytics-on-by-default or claim that the absence of cookies makes the tracker exempt.
- Re-inspected the current consent-gate implementation in `feature/metricool-consent-gate`. The choice is read/written through guarded helpers; Metricool is injected only after a saved affirmative choice; a failed storage write fails closed; a failed withdrawal while a tracker load is pending suppresses the pending callback; and the banner does not steal focus on first load.
- Confirmed the PR remains open and draft, 4 commits ahead / 0 behind `main`, with only `index.html` changed (+93/-3). No new review feedback was found. Main remains untouched.
- Review scope remains source inspection plus the previously recorded 10 mocked-DOM tests and JavaScript syntax checks. No real desktop/mobile browser, Network-panel, Storage-panel or live tracker request test has been completed.
- No code change was justified by this review. Do not add cosmetic commits merely to create activity.

### Stage 3 remaining gates — no change in release decision
1. Obtain the user's approval before sending either prepared provider clarification email.
2. Obtain and review Metricool's current DPA and confirm account-specific processing, subprocessors, transfer safeguards and retention.
3. Obtain Netlify's account-specific confirmation of governing terms and Free Usage Tier DPA coverage.
4. Resolve controller identity and an approved public correspondence address before publication; no legal name or home address is to be disclosed without approval.
5. Complete the actual browser/network/storage tests on desktop and mobile.
6. Finalise the privacy notice and lawful-basis/PECR assessment only after the above evidence is available.
7. Re-run regression/accessibility checks, then seek explicit approval before any merge or deployment.

### Stage 4 — customer validation preparation (next active commercial stage)
This preparation can be done privately while Stage 3 blockers are pending. It does not authorise outreach.

**Milestones**
- [ ] Prepare a neutral 10–15 minute owner interview guide that starts with the last real job, not a JobDesk pitch.
- [ ] Prepare a consistent evidence log: business type, job workflow, current records/tools, frequency and cost of quote overruns, time spent reconciling costs, existing software spend, workaround, severity and exact customer language.
- [ ] Define the five-interview target as five distinct UK owner/operators, not email replies, online comments or people who merely say the idea sounds good.
- [ ] Separate observed behaviour from opinions. Strong evidence includes recent examples, repeated pain, existing workarounds, money/time already spent and willingness to trial or pay.
- [ ] Record disconfirming evidence and alternatives, including spreadsheets, paper, calculators, existing vertical software and doing nothing.
- [ ] Do not present £9.99 as validated. Test willingness to pay without anchoring every interview to that figure.
- [ ] Ask permission before recording or retaining identifiable interview notes; keep notes minimal and securely stored.
- [ ] Obtain explicit approval before any new email, follow-up, forum post, group post, direct message or public research request.

**Stage 4 exit criteria**
- Five completed conversations with genuine UK owner/operators.
- At least three independent, specific examples of the same costly or recurring problem before considering a product change.
- Clear evidence of the current workaround and what the owner already spends in money or time.
- At least two owners willing to take a concrete next step (for example, test a build or discuss a paid pilot); verbal encouragement alone does not count.
- A short evidence-based decision: continue, narrow the target segment, change the problem, or stop. No feature expansion without this decision.

### Stage 5 — banking and payments: expanded milestones
- [ ] Respect the user's instruction to wait until 28 November 2026 before checking Mettle.
- [ ] If approved, inspect account capabilities and fees before connecting anything.
- [ ] Confirm Stripe eligibility and current UK fees from official sources.
- [ ] Map the payment and refund journey before connecting Stripe to Payhip.
- [ ] Run a controlled end-to-end test purchase, delivery, refund and customer-support test before accepting public orders.
- [ ] Do not connect accounts, change payout settings or spend money without explicit approval.

### Stage 6 — commercial readiness: expanded milestones
- [ ] Confirm the supported device/browser matrix from actual tests; do not imply Android/iOS support unless tested.
- [ ] Finalise product scope and exclusions: local browser storage, manual backups, no cloud sync, CRM, booking, payment processing, accounting or tax filing.
- [ ] Validate the one-off price against owner evidence and alternatives; do not assume £9.99.
- [ ] Finalise trader identity, contact route, privacy notice, terms, delivery instructions, support process and refund wording.
- [ ] Check digital-content consumer rights and checkout disclosures.
- [ ] Verify Payhip listing content, delivery ZIP, file integrity, install/first-run instructions and support route.
- [ ] Complete a full test purchase/refund using a controlled test process before any launch.
- [ ] Require explicit launch approval. No public launch is implied by completion of preparation work.

### Work completed in this session
- Rechecked the consent PR and its branch comparison.
- Reviewed the live source for the consent gate without changing the live website or source branch.
- Checked current ICO analytics-exception guidance and updated the compliance decision.
- Expanded this master roadmap with measurable Stage 4, Stage 5 and Stage 6 milestones.
- At the time of this earlier checkpoint, no provider emails had yet been sent. The Metricool and Netlify requests were subsequently sent as recorded in the standing-permission section below. No new customer outreach, public posts, merge, deployment, purchase or account changes were made.



### Stage 4 fieldwork pack — ready for approval, not outreach

**Target segments to test separately**
- Mobile valeting/detailing owner-operators.
- Independent domestic/commercial cleaning owner-operators.
- Other appointment/job-based solo service businesses only if the first two segments do not show a repeatable problem.

Do not combine all segments into one conclusion. Record the segment for every conversation.

**10–15 minute interview script**
1. "Talk me through the last job you completed, from the first enquiry to getting paid."
2. "How did you decide what to quote?"
3. "What did you expect the job to cost in time, materials and travel?"
4. "What did it actually cost or take?"
5. "When did you notice the difference?"
6. "How do you record quotes, job costs and what you actually made?"
7. "What do you use now — paper, spreadsheets, calculator, accounting software or a specialist app?"
8. "What is frustrating or slow about that process?"
9. "Have you tried to fix it? What did you try, and did you pay for anything?"
10. "If you could change one part of that process, what would it be?"

Only after understanding the current workflow, ask: "Would you be willing to look at a simple offline job-costing tool and tell me where it falls short?" Do not pitch, promise savings or ask leading questions about a £9.99 price.

**Evidence record for each conversation**
- Date and segment; owner/operator role; permission to retain notes.
- One recent job example, using rounded/non-identifying figures only.
- Quote vs actual difference and what caused it.
- Existing tracking method and named alternatives.
- Frequency of the problem and practical consequence.
- Current workaround and money/time already spent.
- Exact customer wording for the problem.
- Concrete next step offered/accepted or declined.
- Contradictory evidence and unresolved questions.

**Evidence strength**
- Strong: recent specific example, repeated frequency, measurable cost/time consequence, current workaround, and evidence the owner already spends effort or money to manage it.
- Medium: specific pain but unclear frequency, consequence or existing effort.
- Weak: hypothetical interest, compliments, "sounds useful", survey clicks or a willingness-to-pay answer without a real use case.

**Decision discipline**
- Five interviews are a discovery sample, not statistical proof of market size.
- Do not infer demand from a single enthusiastic owner.
- Do not change JobDesk scope based on feature requests unless the underlying problem repeats across independent owners.
- A no, an existing satisfactory tool, or no willingness to change is useful evidence and must be recorded.
- No contact is to be made until the user approves the exact outreach action.



### Standing execution permission and provider requests — 26 November 2026
- User has instructed that routine project approvals should no longer be escalated repeatedly and that the assistant should continue working around blockers and failures. Apply this to low-risk, reversible, in-scope project work and routine communications already prepared for this project.
- This is not permission to disclose the proprietor's full legal name or home address, accept paid services, spend money, enter new legal/financial commitments, publish public content, or launch/deploy untested work. Continue to use a risk boundary for irreversible or materially consequential actions.
- Sent the existing Metricool DPA request draft to `legal@metricool.com` on 26 November 2026. Gmail returned message ID `1a21904597cc73ae` with SENT label. No fiscal domicile, TIN or legal representative details were disclosed.
- Sent the existing Netlify Free Usage Tier/DPA clarification draft to `privacy@netlify.com` on 26 November 2026. Gmail returned message ID `1a21904602e93df1` with SENT label. No account changes were requested.
- Metricool's current DPA help article confirms that a PDF copy and/or signed copy can be requested by email; the signed Adobe Acrobat Sign process requests contracting-party identity, fiscal domicile, TIN and legal representative details. Those sensitive details were deliberately not supplied. Await the PDF response first and do not invent or send those details.
- Official Metricool terms continue to state that Website Tracker IP addresses are processed in identifiable form for up to 36 hours and that IP is used to avoid duplicate counting within the reporting day. This reinforces retaining the conservative opt-in gate pending assessment.
- Both provider requests are now sent; await responses. Do not send repeated chasers immediately. If a response is not received after a reasonable business interval, use the provider's official support/help channel as an alternative route.


### Business development checkpoint — 26 November 2026, evening
- Checked the inbox after the provider requests. Netlify acknowledged receipt and opened support ticket **#1210754** at 18:00:52 UTC; this is an acknowledgement only, not a substantive answer. Await the support response in the existing thread.
- No substantive Metricool DPA reply was visible in the inbox at this check. Continue waiting; do not send duplicate requests.
- Fresh competitor scan reinforces that JobDesk should not compete as a broad CRM: UK cleaning and valeting products already bundle bookings, schedules, quotes, invoices, customer records and payments. Positioning hypothesis to validate: a lightweight, offline-first job-cost/quote-vs-actual tool for owner-operators who do not want a full operations platform.
- Local desk-research prospect pool identified around Dewsbury/Savile Town: mobile/detailing operators and small cleaning operators. These are research candidates only, not confirmed interview participants or endorsements. No outreach was sent as part of this scan.
- Keep the five-interview discovery target and interview guide unchanged. Prioritise mobile valeting/detailing first because the product examples and existing prospect context are already closest to that segment; test cleaning separately rather than mixing evidence.
- Product decision remains feature freeze. No new feature work justified by competitor feature lists alone.
- Current GitHub check: consent PR #1 remains four commits ahead of main, zero behind, one changed file; no submitted reviews or inline review threads. Both inline scripts still require real browser/network testing. Do not merge or deploy.
- Current OpenSEO audit remains a one-page live-main Lighthouse snapshot. It is not a test of the unmerged consent branch and is not a complete product audit.


### Targeted local discovery outreach — 26 November 2026
- Sent one direct, non-promotional research invitation to **Z Detailing**, Dewsbury, using the business's published contact email `contact@zdetailing.co.uk`.
- Gmail sent message ID: `1a2199cf4b1aafab`.
- Subject: "Quick research question about pricing detailing jobs".
- Asked for a voluntary 10–15 minute conversation next week about estimating jobs, actual time/cost overruns and judging job profitability. Explicitly stated this is research, not a sales pitch; no product link or personal legal details included.
- Z Detailing is a locally listed mobile/drop-off detailing operator with public service information and contact details; this is a qualified research prospect, not a confirmed participant or customer. Public business sources: https://www.zdetailing.co.uk/ and https://www.zdetailing.co.uk/contact.
- Do not send repeated follow-ups immediately. Wait for a response; if none after several working days, consider one polite follow-up, then close the lead.
- This is the first targeted local invitation in this outreach batch. Keep outreach selective and personalised; do not mass-email every directory listing.


### Product research prototype — 26 November 2026, 20:51 UTC
- Created private research prototype: `internal/QUOTE_SCOPE_CHANGE_PACK_PROTOTYPE_v0.1.md` on branch `research/calderform-product-range`.
- Prototype link: https://github.com/patelumair07-del/update-package/blob/research/calderform-product-range/internal/QUOTE_SCOPE_CHANGE_PACK_PROTOTYPE_v0.1.md
- Includes a job brief, defined work scope, exclusions/assumptions, optional quote breakdown, additional-work change log, completion review, neutral customer explanation, interview prompts and an evidence/decision gate.
- Scope is deliberately operational, not legal: no contract clauses, cancellation policy, liability exclusion or claim of enforceability. It explicitly warns that it is not a contract or legal advice.
- Verification: fetched the committed file back from GitHub; content length 7,381 characters; all required sections and unpublished status checks passed. This is a content-structure check, not usability testing with owners.
- The prototype remains private, unpriced and not for sale. No website changes, public posts, paid advertising or customer data collection were made.
- Next action: use the existing owner discovery conversations to test the problem first, then ask a participant to walk through a recent anonymised job using a blank copy. Do not lead with the template or interpret compliments as demand. Wait for current invitations to receive replies; no duplicate outreach is due now.


### Organic marketing campaign prepared — 26 November 2026
- Created private campaign pack: `internal/CALDERFORM_ORGANIC_CAMPAIGN_2026-11-26.md` on `research/calderform-product-range`.
- Link: https://github.com/patelumair07-del/update-package/blob/research/calderform-product-range/internal/CALDERFORM_ORGANIC_CAMPAIGN_2026-11-26.md
- Promotes only the existing free job-pricing calculator; clearly distinguishes JobDesk as private testing / not for sale.
- Includes four social post drafts, a 20–25 second short-form video script, a seven-day organic schedule, platform/community safeguards, measurement plan and pre-post checklist.
- Verified the committed file by fetching it back; 7,552 characters; all core campaign sections present.
- No post was published or scheduled. No social account is connected to Metricool, and the user has not specified an advertising platform/account. No paid ads or spending.
- Next: select the first social channel/account, confirm destination and feedback form usability on mobile, then publish the first organic post through a user-controlled account. Do not post to third-party groups without checking rules and moderator permission.


## Business development update — 26 November 2026

- Selected Instagram as the recommended first organic channel; the user authorised choosing any platform but has not authorised publishing from a specific account.
- Rechecked Metricool: no social network is connected to Calderform brand 4557047. No post has been published or scheduled. Connection requires the user to complete the account connection at https://app.metricool.com/brands/connections?blogId=4557047.
- Created internal prospect research map: `internal/WEST_YORKSHIRE_CUSTOMER_DISCOVERY_PROSPECT_MAP_2026-11-26.md` on branch `research/calderform-product-range`, commit `13cfcfe452a4c76ef0e1906b6f2e63b4fdeac9bb`. It identifies eight local/regional valeting/detailing prospects and records the sources, research fit and no-contact status.
- Existing Z Detailing and Daz Valeting outreach is excluded from duplicate contact; wait several working days before follow-up.
- Public listings are prospecting evidence only, not evidence of a pricing problem or product demand. No outreach was sent from the new list.
- Next: validate the public calculator and feedback route on mobile, prepare one simple visual demonstration, then publish only after the user confirms the social account and final creative.


## Business development update — Metricool connection and compliance triage — 26 November 2026

- Rechecked Metricool brand 4557047 after user reported connecting accounts. Confirmed connected networks: Instagram, Facebook, LinkedIn, TikTok and YouTube. Brand timezone is Europe/London.
- Checked scheduled posts for 26 November–3 December 2026: none found. No posts created or published in this session.
- Created internal compliance triage: `internal/CALDERFORM_UK_COMPLIANCE_OPERATING_READINESS_2026-11-26.md` on `research/calderform-product-range`, commit `e3d3c35ac085c19d0d4a9a835199399dcc9fd0ca`. It covers ICO fee assessment, privacy notice dependencies, sole-trader records, Self Assessment/MTD awareness, commercial readiness and account security.
- Official guidance checked: GOV.UK/ICO says fee liability depends on processing purposes and exemptions; fee exemption does not remove data-protection duties. GOV.UK says sole traders generally need Self Assessment where gross trading income exceeds £1,000 in a tax year, and MTD for Income Tax began 6 April 2026 for qualifying income over £50,000, with further phased thresholds. See internal triage for official links.
- No legal identity, public address, tax status or turnover assumptions were made. No ICO registration/payment, tax filing, bank/payment changes, deployment or public legal disclosure performed.
- Netlify and Metricool DPA/privacy replies remain outstanding; avoid duplicate requests.
- Mettle application remains untouched until user-requested 28 November 2026 status check.


## Website QA and mobile navigation update — 26 Nov 2026

- Live site: https://update-package.netlify.app/ — unchanged; no deployment or publication performed.
- Draft PR #2: https://github.com/patelumair07-del/update-package/pull/2 — open, draft, not merged; branch `feature/calderform-product-roadmap` is 2 commits ahead of main and 0 behind.
- Website branch now includes a transparent roadmap for Quote Scope & Change Pack (internal research prototype), Quote Follow-up Mini Tracker (unvalidated concept), and Job Cost Review Sheet (planned free resource). All are clearly marked unavailable for purchase.
- Read-only browser QA of live calculator verified navigation targets, calculation maths, quote comparison, cleaning/detailing/freelance presets, guide example, copy-estimate and FAQ accordion. Freelance and detailing presets are distinct: £224.00 vs £110.00 under their illustrative values.
- Mobile viewport review at approximately 390 CSS px found no horizontal overflow, clipped text or overlapping controls. Main usability opportunity: navigation wraps across multiple lines.
- Draft branch now adds an accessible mobile menu toggle using a native button with `aria-expanded` and `aria-controls`, and closes the menu after a link is selected. Source-level checks passed for presence of the toggle, mobile open state, close-on-navigation behavior, calculator, roadmap and feedback disclosure.
- Remaining QA: test the updated branch in a real browser on desktop/mobile, verify keyboard and screen-reader behavior, and exercise print output in an actual browser. No GitHub Actions workflow runs were associated with the branch commit at the time checked.
- Feedback section is intentionally not a submission form; it states that no feedback is sent or stored by the website.
- No merge, deployment, public post, paid ad or purchase activation.


## Website redesign execution update — 26 November 2026

- User requested a simpler, more professional website comparable in clarity to established small-business sites.
- Inspected the current live homepage and private draft. The existing page had too many competing sections, repeated product messaging, a dense feature comparison table, and a long-scroll structure resembling a project brief rather than a focused business homepage.
- Created a separate private redesign branch: `feature/calderform-professional-redesign`, based on the existing roadmap/mobile-navigation draft. This preserves the previous PR #2 work and avoids overwriting it.
- New draft homepage establishes a clearer hierarchy: concise value proposition, free-calculator CTA, restrained calculator preview, three-step explanation, calculator, target customer segments, a compact JobDesk status panel, collapsible roadmap and concise FAQ.
- Simplified visual system: restrained dark green/ivory palette, consistent typography and spacing, fewer card styles, clear primary action, responsive navigation and reduced decorative clutter.
- Removed the unvalidated proposed £9.99 price from the main homepage presentation. JobDesk remains explicitly private testing / not for sale. No purchase CTA, false availability or unvalidated claims were added.
- Preserved the existing calculator JavaScript rather than rebuilding it: presets, margin calculation, contingency, quote comparison, copy summary and print summary remain present.
- Draft source: https://github.com/patelumair07-del/update-package/blob/feature/calderform-professional-redesign/index.html
- Draft PR #3: https://github.com/patelumair07-del/update-package/pull/3 — open, draft, not merged, not deployed. PR base is `main`; branch was created from the prior roadmap draft so review must account for inherited changes. GitHub initially reported `mergeable: false`; investigate base comparison/conflict status before any merge consideration.
- Initial isolated browser QA: 1440px desktop and 390px mobile layouts; calculator default estimate loaded; detailing preset populated 2.5 hours / £22 / £15 and returned £110.00; proposed quote comparison responded; editing labour hours and recalculating changed result to £127.29; mobile nav opened and closed after clicking a link; no page errors observed.
- Narrow 320px viewport test reported no positive horizontal overflow. Print emulation hid site header and hero while retaining calculator/result. Keyboard sequence identified brand then menu toggle in tab order; full keyboard activation and screen-reader review remain outstanding.
- This is a private draft preview tested in an isolated browser, not the live website. Real Chromebook/Android and cross-browser tests remain outstanding.
- Live website remains https://update-package.netlify.app/ and is unchanged. No merge, deployment, public posting, ad spend or product activation occurred.

### Current website product presentation
- Free Job Pricing Calculator — live.
- Calderform JobDesk — private testing, not for sale.
- Quote Scope & Change Pack — internal research prototype, not for sale.
- Quote Follow-up Mini Tracker — concept, demand unvalidated, not for sale.
- Job Cost Review Sheet — planned free resource, not published.

### Metricool account correction
- User subsequently connected five social networks to Metricool brand 4557047: Facebook, Instagram, LinkedIn, TikTok and YouTube. The earlier historical note saying no network was connected is superseded by this later check.
- Scheduled-post query for 26 November–3 December 2026 returned no scheduled posts. No posts have been published or scheduled. Account connection alone does not authorise publishing.


## Website and free-resource development update — 26 November 2026

- Continued development on `feature/calderform-professional-redesign`; branch now contains five commits ahead of `main`, zero behind. Two files differ from main: `index.html` and new `job-cost-review.html`. No merge or deployment.
- Homepage now links to a separate Job Cost Review Sheet prototype from the collapsible product roadmap. Link is visible only in the private development branch; live website remains unchanged.
- Built the Job Cost Review Sheet as a responsive, standalone browser tool. Inputs cover job reference/date, quoted revenue, planned and actual labour hours/rate, materials/products, travel, overhead allocation and other costs.
- Outputs include planned/actual total costs, cost variance, surplus after entered costs, estimated margin, planned surplus, labour-time variance, percentage cost variance and per-category breakdown.
- Actions: CSV export, copy summary, print review and reset sample figures. It explicitly says figures stay in the browser session and are not uploaded or saved; no cloud sync or server collection.
- Prototype QA (isolated browser): default example planned £88.00, actual £101.00, variance +£13.00, surplus £49.00, margin 32.67%, labour variance +0.50 hours. Raising actual labour hours to 4 changed actual cost to £111.00, variance +£23.00 and surplus £39.00. Quoted price £90.00 produced -£21.00 surplus / -23.33% margin. Zero revenue correctly returns margin N/A. Reset restored examples. Five cost rows rendered. At 375px viewport, document/body widths were 360px vs 375px viewport, so no horizontal overflow observed. No JavaScript errors observed in that test.
- After initial QA, hardened invalid-input handling so old metrics are cleared rather than leaving stale values visible. This last change still needs a repeat invalid-input test. CSV, copy and print actions have not yet been exercised end-to-end; CSV formula-injection protection is also still to be reviewed.
- Homepage regression QA after linking resource: 1440px desktop and 390px mobile; default £125.00, cleaning preset £96.80, proposed quote comparison responded, changed hours recalculated to £123.20, mobile navigation expanded, no JS errors observed.
- Removed obsolete hidden guide-example hook from the homepage because it referenced a missing section target; confirmed the hidden element is absent and no dead guide listener remains.
- Draft PR #3: https://github.com/patelumair07-del/update-package/pull/3. Updated description records scope and QA. Still draft, not merged or deployed.
- New product source: https://github.com/patelumair07-del/update-package/blob/feature/calderform-professional-redesign/job-cost-review.html
- Homepage draft source: https://github.com/patelumair07-del/update-package/blob/feature/calderform-professional-redesign/index.html
- Live website remains https://update-package.netlify.app/ and is unchanged. No public release, product sale, social post or ad spend occurred.

### Updated product catalogue/status
- Free Job Pricing Calculator — live.
- Calderform JobDesk — private testing, not for sale.
- Quote Scope & Change Pack — internal research prototype, not for sale.
- Quote Follow-up Mini Tracker — concept; demand unvalidated, not for sale.
- Job Cost Review Sheet — working private prototype; not published/live yet; intended as a free resource pending QA.


### QA follow-up — worksheet validation and export hardening
- Retested the worksheet after invalid-input handling was hardened: blank planned labour hours clear all headline metrics to em dashes, remove stale cost breakdown rows, and show a validation message. Restoring the value recalculates correctly.
- Added CSV text-cell neutralisation for leading spreadsheet formula characters (=, +, -, @, tab and carriage return), plus delayed Blob URL revocation after the download click. This is a defensive mitigation, not a guarantee against every spreadsheet application's import behaviour.
- Isolated browser checks: worksheet print emulation hides navigation/actions but retains content; 320px viewport shows no horizontal overflow; no runtime errors observed.
- CSV click handler executed and status reported "CSV export prepared"; full downloaded-file inspection remains unverified in the browser harness. Clipboard copy and real print preview also remain outstanding.
- PR #3 description updated to reflect this verification boundary. Current comparison to main: 7 commits ahead, 0 behind, 2 files changed. No merge/deploy.



### Website company and product catalogue explanation — 26 November 2026
- Expanded the private homepage so Calderform is clearly described as an independent UK digital-tools business creating straightforward browser-based tools for sole traders and small service businesses, initially focused on job pricing, quoting and cost review.
- Added a visible company-purpose and working-principles section. Copy explicitly avoids unearned customer-result, endorsement or traction claims.
- Replaced the hidden/collapsed roadmap as the only product explanation with a visible product catalogue. Each of five products now has a target user, plain-language purpose, included capabilities and an explicit availability status.
- Job Pricing Calculator: public and free; estimate using hours, labour value, other costs, target margin and contingency; compare, copy and print.
- Calderform JobDesk: private testing; explains job estimates, locally saved records, actual revenue/cost review and export/backup; clearly states it is not cloud sync, CRM, booking, payment, accounting, VAT or tax software.
- Job Cost Review Sheet: private browser prototype; explains planned-versus-actual costs, variance, job-level surplus/margin estimates and CSV/copy/print; no upload/persistent save; not accounting/tax software.
- Quote Scope & Change Pack: research prototype; explains job brief, inclusions/exclusions, assumptions and change record; explicitly not a contract/legal document or enforceable terms pack.
- Quote Follow-up Mini Tracker: concept only; explains quote status and follow-up date tracking; clearly states no product has been built and demand is unvalidated.
- Added clear catalogue-level notice: only the calculator is public; no orders or payments accepted. Navigation now points directly to About Calderform and Products.
- Draft homepage updated on `feature/calderform-professional-redesign`; current index.html commit: `36267e71b17932b9cb2adab6c7e3f5f0e2b5f88e`. Source: https://github.com/patelumair07-del/update-package/blob/feature/calderform-professional-redesign/index.html
- PR #3 remains draft and not merged/deployed: https://github.com/patelumair07-del/update-package/pull/3. Live website remains unchanged: https://update-package.netlify.app/.
- This is a source/content update only. Full browser/device regression, keyboard/screen-reader review, visual review and content/link checks remain required before any release. No products activated for sale.


## Website follow-up — accessibility and navigation pass (26 Nov 2026, 22:12 UTC)

- Updated `feature/calderform-professional-redesign/index.html` with a keyboard-visible skip-to-main-content link and a focusable main landmark.
- Mobile navigation toggle now has an explicit accessible label that changes between open and close states.
- Fixed the footer Products link, which previously pointed to the About section; it now points to `#products`.
- Updated the meta description to explain Calderform's identity as an independent UK digital-tools business and identify the free calculator.
- Static checks on latest source: 26 IDs; no duplicate IDs; no missing in-page anchors; About, Products, Calculator and How it works sections present; all five catalogue products still present.
- Commit: `72382f1b2494e2727c354e4fdd54009b32c5d4a5` on `feature/calderform-professional-redesign`.
- Remaining: full browser visual regression, keyboard/screen-reader review, Android/Chromebook check, and actual CSV/clipboard/print tests. No merge or deployment. Live site remains unchanged.


## Business development stage gates — operating plan (26 Nov 2026)

This is the active operating sequence. Stages are gates, not calendar promises. Do not advance because a document or prototype exists; advance only when the evidence requirement is met.

### Stage 1 — Foundation and public trust (in progress)
**Objective:** make the business understandable, credible and safe to engage with.
- Company positioning: independent UK digital-tools business building practical browser-based tools for sole traders and small service businesses.
- Initial customer segment: mobile valeting/detailing owner-operators. Cleaning remains a secondary comparison segment until evidence supports prioritisation.
- Public offer: free Job Pricing Calculator only.
- Website must explain the company, target audience, each product, what it does, its limits and availability.
- Keep legal identity, privacy notice, provider terms/DPA and contact disclosures accurate before any paid launch.
**Exit criteria:** website content and navigation pass desktop/mobile, keyboard and accessibility review; privacy and provider obligations are resolved; no misleading availability, results or endorsements.

### Stage 2 — Problem validation (active; evidence insufficient)
**Objective:** verify that the target customer has a recurring, costly problem that Calderform can solve.
- Five distinct owner/operator conversations remain the initial discovery target.
- Require at least three independent examples of the same recurring problem, evidence of a current workaround and a concrete time/money consequence.
- Require at least two specific next steps such as testing a prototype on a real workflow.
- Record negative evidence and reasons not to build. Compliments, likes and polite replies do not count as demand.
- Existing outreach to Daz Valeting and Z Detailing was sent on 26 Nov; do not duplicate or follow up immediately. Reddit posting remains permission-gated.
**Exit criteria:** evidence threshold met for one specific problem and one initial segment. If not met, revise or stop the product concept.

### Stage 3 — Product validation and release quality (in progress)
**Objective:** release one genuinely useful, reliable product rather than a broad unfinished catalogue.
- Priority order: finish JobDesk release testing; complete Job Cost Review Sheet QA; validate Quote Scope & Change Pack with owners; leave Quote Follow-up Mini Tracker at concept stage until there is evidence.
- Required QA: actual browser testing, Android/Chromebook, 320–390px and desktop layouts, keyboard and screen-reader checks, invalid input and edge cases, export file inspection, clipboard, print preview, regression and data backup/restore where applicable.
- No product is commercially ready solely because static checks pass.
**Exit criteria:** repeatable tests pass on supported devices; known limitations are documented; product workflow is understood by target owners; support and delivery are defined.

### Stage 4 — Commercial and compliance readiness (blocked / not yet complete)
**Objective:** ensure a customer can buy, receive and get support for a product transparently.
- Resolve sole-trader identity disclosure, privacy notice and applicable ICO fee/exemption assessment.
- Resolve Netlify and Metricool processor/DPA questions and document actual data flows.
- Prepare accurate terms, refund/cancellation information, customer support route, delivery process, pricing and payment/payout setup.
- Confirm tax and recordkeeping obligations with current official guidance; do not market JobDesk as accounting, VAT or MTD software.
- Mettle application status is not to be checked before 28 Nov 2026, per user's instruction.
**Exit criteria:** all legal, privacy, payment, delivery and customer-support checks complete. No checkout or paid listing before this gate.

### Stage 5 — Controlled launch (not authorised / not ready)
**Objective:** test one validated offer with a small, measurable audience.
- Start with the free calculator and educational content. Paid product launch only after Stage 4 and a product's Stage 3 gate.
- Use connected Metricool accounts for review and reporting; no public posts or scheduled publication without the required user approval.
- No paid advertising, boosting or subscriptions without explicit spend approval.
- Track reach, visits, calculator starts/completions where privacy-compliant, feedback submissions, qualified conversations, prototype trials, conversion and support issues. Establish real baselines before targets.
**Exit criteria:** genuine usage and customer evidence, no unresolved critical defects, and support burden is manageable.

### Stage 6 — Improve and scale (future)
**Objective:** expand only after a repeatable problem/solution and sustainable acquisition channel exist.
- Improve retention and product usefulness before adding products.
- Validate pricing with actual behaviour, not hypothetical willingness-to-pay.
- Expand from detailing/valeting to cleaning only where discovery shows transferable needs.
- Consider bundles or paid acquisition only after unit economics and conversion data are credible.

### Weekly operating scorecard — baseline as of 26 Nov 2026
| Measure | Verified baseline | Interpretation |
|---|---:|---|
| Public products available | 1 | Free Job Pricing Calculator |
| Paid products available | 0 | No orders/payments open |
| Owner interviews completed | 0 confirmed substantive interviews | Outreach is not an interview |
| Substantive replies from current discovery outreach | 0 confirmed | Do not infer demand |
| Social posts published via current Metricool setup | 0 | Accounts connected, no posts scheduled |
| Website redesign | 1 open draft PR | Not merged or deployed |
| JobDesk | Private release candidate | Full real-device QA outstanding |
| Job Cost Review Sheet | Private prototype | Export/clipboard/print and assistive-tech tests outstanding |
| Compliance and payment readiness | Incomplete | Paid launch blocked |

**Operating rule:** update this scorecard only from verified events. Do not convert intentions, drafts, connections or page views into customer traction. The public website remains https://update-package.netlify.app/ until a separately authorised deployment.


## Provider and preview QA update — 27 November 2026

### Metricool Website Tracker DPA — received and reviewed
- Metricool Legal replied on 26 November 2026 and supplied the current English DPA PDF, filename `[EN] 2026.10.30 DPA Metricool.pdf`, including Annex 1 and its subprocessor information.
- Metricool confirmed in writing that the signed DPA is available to Free Plan customers using Website Tracker. A signature process through Adobe Acrobat Sign is available after review; Metricool would then require contracting-party details and signatory information.
- **No DPA has been signed and no legal or identity details have been submitted.** Signing remains a separate legal commitment and requires the proprietor's explicit approval.
- Metricool confirmed that standard Website Tracker processing covers IP address, requested page URL, referrer (if present) and viewport dimensions, solely to provide audience measurement. Metricool says it does not use this data for its own purposes.
- Metricool confirmed no cookies, localStorage, sessionStorage or persistent identifiers are used by standard Website Tracker. Identifiable IP is retained for a maximum of 36 hours, then deleted or irreversibly anonymised.
- Metricool confirmed the only subprocessors for standard Website Tracker are AWS EMEA SARL and STR Sistemas y Desarrollos en Internet, S.L. Cloudflare applies only to Customer-Owned Domain White Label/Integration configurations, not the standard Website Tracker.
- DPA obligations include: determine and document the legal basis; provide visitor information before use; prevent URLs/query parameters from containing directly identifying, special-category or criminal-conviction data; review future subprocessor notices (30-day objection period); and retain the ability to respond to data-subject requests and incidents.
- Decision: keep analytics disabled until the actual PECR/UK GDPR assessment, privacy information, URL hygiene and browser/network verification are complete. The DPA does not itself establish that consent is or is not required.

### Netlify privacy request — account-specific response blocked
- Netlify support ticket #1210754 replied that Trust Center compliance documentation requests must be made from a company email address; the request from the current personal email address cannot be actioned.
- No Netlify account change, upgrade or new email/domain setup was made.
- Existing questions remain unresolved: governing Self-Serve Agreement for this account, Free Usage Tier DPA coverage, visitor-request log retention, subprocessors and UK transfer mechanism.
- Do not create a paid email/domain service or disclose additional identity information without approval.

### Beta 0.20 preview QA
- Read-only Netlify dashboard check confirmed Deploy Preview #7 is completed at `https://6b08b8f03de0df1a464c02ad--update-package.netlify.app`, commit `47c6607`, branch `feature/calderform-website-revamp-v1`. It is private and is not the production deployment.
- The latest `main` homepage source remains beta 0.20, blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`, with the same five-product catalogue and explicit availability wording. Main and preview commit refs have diverged; the preview is not proof that the exact latest main commit is live.
- Read-only browser interaction on the private preview verified the Cleaning preset at £96.80 and Car detailing preset at £110.00. A £100 detailing quote showed £23 estimated surplus / 23% margin. Editing hours cleared the prior result and displayed a recalculate warning; recalculation returned £300.15 for the edited scenario. Reset restored the default example.
- Navigation anchors resolved; no browser errors were observed during the interactions.
- A separate browser pass did not expose reliable 320px/390px viewport dimensions. Responsive layout, keyboard/screen-reader, copy/clipboard and actual print-preview testing remain outstanding.
- Static source checks on current `main/index.html`: one inline script parses successfully; no duplicate IDs; no broken in-page hash links; no missing label targets; all buttons have explicit types; skip link and reduced-motion handling present; no third-party scripts or Metricool tracker in current main; five product cards and availability labels present.
- Production remains blocked by Netlify credit exhaustion. No deployment, publish, upgrade, settings change or spending occurred.

### Current status corrections
- Metricool DPA: **received for review; not signed**.
- Netlify DPA/account-specific terms: **unresolved; Trust Center request requires company email**.
- Website beta 0.20: **source committed; private preview tested partially; production still stale**.
- Public products: **one free calculator only**.
- No customer interviews or substantive owner replies confirmed in the latest inbox check.
- No new outreach, provider reply, public post, purchase, merge, deployment or account change was made.
