# Calderform business-readiness review

Status: internal working draft — not published and not legal advice.
Prepared: 7 December 2026.

## Current operating decision — 17 December 2026

**This section supersedes older conflicting plans in this document and linked historical records.**

### Approved operating boundaries
- **Public product:** the free Job Pricing Calculator is the only product currently available.
- **JobDesk:** private v0.10 prototype, HOLD. No customer access, pilot, sale, public deployment or promotion.
- **TaxDesk / ParcelDesk:** discovery-only. No active build or paid offer.
- **Paid offer:** none selected or approved. No checkout, public pricing, pre-sale, paid advertising or revenue claims.
- **Customer validation:** no interviews, cold outreach, surveys, recruitment or prospect follow-up. Older guides, prospect lists and outreach drafts are archive-only and must not be used.
- **Permitted evidence:** privacy-safe existing product behaviour if reliable aggregate evidence already exists; genuine unsolicited inbound enquiries; public competitor pricing/scope/reviews with vendor claims and anecdotes clearly labelled; and aggregate metrics from verified Calderform-owned social accounts. Do not add invasive tracking or collect contact details to manufacture evidence.
- **Publishing:** no merge, production deployment, public content, social scheduling or paid activity without explicit owner approval.

### Current website release position
- PR #25 remains a draft candidate and is not deployed. Its current homepage candidate uses `calderform.digital@gmail.com` and the canonical Calderform hostname.
- A 17 December source read-back confirms the candidate homepage still has no privacy-notice or website-terms link. Do not claim those pages exist or are approved.
- The live production site was last directly checked on 15 December 2026: homepage HTTP 200; `/calculator.html`, `/privacy.html`, `/terms.html`, `/robots.txt` and `/sitemap.xml` returned HTTP 404; the live homepage still exposed the older personal Gmail address. Recheck before any release decision because this is a dated observation.
- The PR #25 candidate's last recorded successful exact-head local run (15 December) passed 38/38 calculator tests and 11/11 workflow-equivalent checks. On 17 December, a zero-price summary defect was corrected in both homepage copies and a 39th regression test was added. The new case has not yet been executed. The resulting hosted Actions run #155 failed with no job steps or retrievable logs; the account billing/spending-limit restriction was previously confirmed as the cause of runner non-start. Do not retry or alter billing; the owner must inspect GitHub Billing & plans and resolve it safely. Do not describe the new 39-test suite as passing.
- No Netlify Deploy Preview or fresh real-browser acceptance has been verified. Keep the release on HOLD.

### Owner decisions still required
1. Confirm the exact legal operator name for public notices.
2. Keep the residential address private by default. First investigate only an existing accountant/solicitor relationship that could genuinely provide an appropriate geographical establishment address and handle correspondence; no provider contact or purchase is authorised. Do not assume an ICO-register PO Box/alternative address also satisfies the separate website Regulation 6 requirement.
3. Confirm actual Netlify and email processing, access and retention facts needed to finalise the privacy notice.
4. Complete the ICO data-protection-fee self-assessment and record its outcome.
5. Agree a realistic mailbox-checking routine before publishing any response-time promise.
6. Resolve GitHub Actions billing restriction from the account owner side, without increasing limits or changing payment details blindly.

**Decision:** maintain the production site unchanged, keep PR #25 unmerged, keep marketing promotion on hold, and do not force a paid product. The next commercial work is evidence-led improvement of the existing free calculator and closure of factual release blockers—not another product build or infrastructure expansion.


## Scope

This review covers the current public Calderform website and the free Job Pricing Calculator. It deliberately does not open JobDesk for sale, add a contact form, add analytics, collect calculator entries, or change the live website.

## Current facts verified from the repository

- The public site is a static HTML page.
- The only currently available product is the free Job Pricing Calculator.
- The site says calculator entries are calculated in the browser and are not saved or sent.
- The calculator has no account, checkout, payment, enquiry or submission flow.
- The live homepage was last checked on 9 December 2026 and exposed no direct email, contact form or feedback link; its FAQ said the feedback route was still being developed.
- PR #25 now contains a draft-only update to the contact FAQ and footer using `calderform.digital@gmail.com`. It remains unmerged and unpublished; the live page must not be described as having this route until a deployment is explicitly approved and verified.
- A fresh static review of PR #25's `public/index.html` confirms the candidate contains the Calderform Gmail `mailto:` route and no old personal Gmail address, but it does not link to a privacy notice or website terms. The privacy/terms drafts remain internal and are not approved for publication. This is a release blocker to resolve before the candidate is presented as business-ready.
- Netlify publishes `public/`; the build command copies root `index.html` to `public/index.html`.
- No standalone public privacy, terms, contact, support or complaints pages exist on `main`.

## Drafts and internal tools in this folder

- `privacy-notice-draft.md` — privacy notice based on the current product and site behaviour.
- `website-terms-draft.md` — limited terms for the free calculator and informational website.
- `contact-support-complaints-draft.md` — contact and complaint-handling procedure.
- `technical-privacy-audit.md` — source-level review of the current public calculator, Netlify configuration and separate unpublished prototypes.
- `jobdesk-pilot-readiness.md` — internal evidence gate for any future JobDesk pilot; JobDesk remains on HOLD.
- `customer-discovery-guide.md` — archive-only; no interviews, surveys, recruitment or participant follow-up are authorised.
- `first-offer-positioning-brief.md` — current product promise, unvalidated customer-segment hypotheses, offer directions and marketing claim guardrails.
- `product-portfolio-and-metricool-execution-2026-12-10.md` — historical portfolio research. Its opening JobDesk/TaxDesk/ParcelDesk priority order is superseded; a prominent archive banner points to the current one-product/HOLD decision. Do not use it as an active build queue.
- `customer-discovery-pipeline-and-commercial-test-2026-12-09.md` — archive-only; prospect list, contact details and outreach drafts are not authorised for use.
- `outreach-and-workflow-evidence-update-2026-12-09.md` — archive-only record of earlier messages; no follow-up or further contact is authorised. The file records that two earlier messages were sent from a personal Gmail account, not the Calderform mailbox.
- `content-batch-01-2026-12-09.md` — four Calderform educational content drafts; not approved or published.
- `uk-digital-business-legal-readiness-2026-12-09.md` — official UK digital-business issue-spotting and future paid-product release gates.
- `ci-runner-failure-workaround-2026-12-09.md` — documented runner workaround, evidence from retries and fallback verification route.
- `initial-commercial-cost-and-pricing-model-2026-12-09.md` — current Netlify/Stripe cost references, hosting-plan caveats and illustrative transaction-fee economics; no product price approved.
- `sole-trader-operations-and-recordkeeping-runbook-2026-12-11.md` — internal ledger structure, weekly/monthly close, evidence retention, support tracking and sole-trader operating boundaries.
- `templates/sole-trader-ledger-template.csv` — blank transaction ledger header only; copy it into private storage before recording any real transactions. Never commit completed financial records or receipts.

These are internal drafts and research aids. Do not publish them or treat them as legal advice. Do not open a JobDesk pilot until its separate readiness gate is satisfied. Segment and pricing assumptions in the positioning brief are hypotheses, not market findings.

## Prototype boundary

The repository's separate `multipage/` calculator prototype includes browser `localStorage` for saved setups. It is not linked from the current homepage and is outside Netlify's current `public/` publish directory. Do not publish it or reuse the current homepage's “not saved” wording for it without a separate privacy, usability and release review.

## Release blockers to resolve

1. Operator structure: owner confirms Calderform operates under their own name, not through a limited company. Working model is an individual sole trader using Calderform as a trading name. Exact full legal name still needs to be inserted into public legal documents.
2. Confirm a suitable geographical business/contact address for public legal disclosures. Do not publish a private residential address without deciding that deliberately.
3. The owner confirms access to `calderform.digital@gmail.com` and can see incoming messages. Agree a realistic checking/response routine before publishing any response-time commitment.
4. Confirm Netlify account/site settings, server-log access and retention, and the relevant data-processing/privacy terms.
5. Run a live cookie and third-party request check on production. The repository review alone cannot prove what the deployed hosting layer sets.
6. Decide and document retention periods for support emails and any complaint records.
7. Complete the ICO data protection fee self-assessment and pay only if the ICO says a fee is due.
8. Review the final notices against the actual operator details and processing before publication.

## Proposed low-friction approach

Keep the free calculator client-side and avoid adding forms, analytics, accounts or payment collection until there is a clear business need and the privacy documentation is ready. Use an email contact route rather than adding a form that would collect and store more data. The owner has access to the mailbox and can see incoming messages, but no checking routine or response-time commitment has been agreed; do not describe it as continuously monitored.

## Official guidance consulted

- ICO, [How to write a privacy notice and what goes in it](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it/)
- ICO, [Privacy information checklist](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/checklists/)
- GOV.UK, [Online selling: information to provide](https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling)
- GOV.UK, [Distance selling rules](https://www.gov.uk/online-and-distance-selling-for-businesses)

The current website does not accept orders or payments. Revisit the consumer-contract requirements before any paid product, subscription, download or service is offered.


## Owner direction and active commercial evidence — 11 December 2026

The owner has explicitly decided that Calderform will **not conduct customer interviews**. This supersedes interview counts, workflow-observation targets and invitation/recruitment tasks in older planning records. Preserve those records as history; do not treat them as current acceptance criteria.

Use this alternative evidence route:
1. Review only privacy-safe aggregate product behaviour where it already exists; do not add invasive analytics or personal-data collection just to manufacture metrics.
2. Record genuine inbound product enquiries, support issues, feature requests and unsolicited feedback from the Calderform mailbox. Separate requests to buy from general praise or questions.
3. Review public competitor pricing, feature scope and independently documented complaints. Label vendor claims, individual anecdotes and independent evidence separately.
4. Use organic performance from Calderform-owned social accounts only after the accounts are independently created and connected. Reach and engagement are distribution signals, not proof of willingness to pay.
5. Keep optional product feedback low-friction and avoid collecting contact details unless a person asks for a reply. Do not describe a feedback route as live until deployed and tested.

Desk research can narrow or reject product hypotheses; it cannot by itself prove willingness to pay. No cold outreach, interview recruitment, paid product build, JobDesk pilot or launch is authorised by this evidence route.

## Confirmed operating facts

- The owner confirms Calderform operates under their own name and not through a limited company. The working model is an individual sole trader using Calderform as a trading name.
- The owner confirms access to `calderform.digital@gmail.com` and can see incoming messages. A checking routine and response-time commitment have not been agreed; do not promise an SLA.
- The exact full legal name and suitable geographical establishment address remain outstanding for public legal disclosures. Do not publish incomplete legal identity details or a residential address without a deliberate decision.
- JobDesk remains private HOLD. TaxDesk and ParcelDesk remain discovery-only. The free Job Pricing Calculator remains the only public product.


## Website candidate source-level privacy review — 11 December 2026

Reviewed the current PR #25 candidate at `public/index.html` on branch `calderform/google-search-console-verification-2026-12-07` (blob SHA `55281cba169836a981f5c2f49c200c76da333418`). This is a static source review, not a live-browser or hosting-provider audit.

Observed in the candidate source:
- Calculator values are read from the page's input elements and processed by the page's inline JavaScript. The form submit handler calls `preventDefault()`; no form action or remote submission is present.
- No references were found to `localStorage`, `sessionStorage`, `document.cookie`, `fetch()`, `XMLHttpRequest`, `sendBeacon`, external script sources or external form endpoints.
- Clipboard access occurs only in the explicit copy-button handler. Printing occurs only in the explicit print-button handler.
- The candidate states that calculator inputs are not saved or sent and separately acknowledges hosting-provider technical request information. The source supports the first statement for the calculator's own code; it cannot establish what Netlify, CDN, DNS, security or other hosting layers log or process.
- The candidate links to `calderform.digital@gmail.com` for general enquiries, support, feedback, privacy questions and complaints. No response-time promise is made.
- The candidate still has no privacy-notice or website-terms link. The internal drafts are not yet approved for publication.

Release boundary: do not describe this as a live privacy audit, do not infer hosting-log retention or cookies from this source review, and do not publish until the legal identity/address and actual processing details are resolved. A production browser check and Netlify configuration/processor review remain outstanding.


## Current commercial direction — 11 December 2026

A public-market reassessment now favours testing one calculator-adjacent Job Review Workbook before expanding JobDesk. The workbook would be a one-off guided review of estimated versus actual job costs and the next quote adjustment. Free substitutes already exist, so differentiation and paid demand are unproven. A £15 price is only a hypothesis. The workbook is not built, approved, available or authorised for sale.

JobDesk remains private HOLD; TaxDesk and ParcelDesk remain discovery-only. The full evidence, competitor sources, scope and proposed 90-day transaction gates are in product-portfolio-and-metricool-execution-2026-12-10.md and first-offer-positioning-brief.md. No interviews, cold outreach, public pricing, checkout, paid advertising or launch.


### Commercial decision correction — 11 December 2026

The proposed £15 Job Review Workbook is **paused and not approved for build**. Direct review of [Joqiva's free four-sheet job-costing workbook](https://www.joqiva.co.uk/resources/job-costing-spreadsheet) and [SoloDesks' free planned-versus-actual workbook](https://solodesks.com/templates/job-costing-spreadsheet) found that both already cover most of the proposed scope, including cost breakdowns, owner labour/overheads, variance review and next-quote learning.

Do not build or sell a near-copy. The earlier proposal is superseded. Keep the free calculator as the only public product, JobDesk private HOLD, and TaxDesk/ParcelDesk discovery-only. Continue searching for a distinct problem; if none is supported, do not force a paid offer.


### Second-pass commercial decision — 11 December 2026

A second search across four adjacent workflow areas (gardener waste records, domestic-trade scope-change approvals, photo handover packs and promised-payment follow-up) found no candidate that currently clears the evidence and differentiation bar. Free/manual substitutes and established paid tools are strong; some options add disproportionate regulatory, privacy or support burdens.

**Current decision: no paid product build is justified.** The Job Review Workbook proposal is paused and superseded. Do not build, price, pre-sell or enable checkout for it or the adjacent concepts.

The free Job Pricing Calculator remains the only public product. JobDesk stays private HOLD; TaxDesk and ParcelDesk remain discovery-only. Reopen a candidate only after repeated independent evidence of a narrow gap, evidence of an existing workaround cost/paid behaviour, and a low-support product scope. No interviews or cold outreach.


## Latest commercial correction — 14 December 2026

The older commercial reassessment proposing a £15 Job Review Workbook is historical and **superseded** by the red-team pause and subsequent competitor reviews. Do not build, price, publish or sell that workbook. The earlier "JobDesk first" wording in historical records is also superseded: JobDesk is private HOLD, not the active first paid offer.

The ninth-pass UK competitor review was added to `first-offer-positioning-brief.md` in commit `1b4348fc65b0c9de9e2adab00e63c5f80b6241eb`. It records WrkGenie's free 20-tool library and paid software, Own Boss's 40 free tools and £14.99 planner, and UK Trade Tools' free mobile tools and £9.99 workbook. These vendor pages establish advertised scope and prices only, not sales, adoption or demand.

**Active portfolio status:**
- Free Job Pricing Calculator: only public Calderform product; keep focused and reliable.
- JobDesk: private HOLD; no customer access, sales or public launch.
- TaxDesk and ParcelDesk: discovery-only; no build commitment.
- Paid offer: none selected or approved. No checkout, public price, pre-sale or sales activity.

**Active business execution:** improve calculator quality/discoverability, resolve the PR #25 hosted CI failure from usable diagnostics, and close factual/legal release blockers. Continue no-interview evidence gathering from public sources and genuine unsolicited inbound signals only. No cold outreach, interviews, publication, PR merge or production deployment without explicit approval.


## Website candidate recheck — 14 December 2026

A fresh source review of PR #25 was completed after the latest calculator accessibility change.

- Candidate branch: `calderform/google-search-console-verification-2026-12-07`.
- Current root and `public/index.html` blob SHA: `1fc52c0366432bd3412f0882160e4d6004d36997` (same blob for both files).
- The estimate summary is a read-only textarea. Its keyboard focus state is now included in the shared visible-focus selector; a dedicated regression assertion was added.
- Historical local Node v24.22.3 result at that earlier snapshot: 34/34 calculator behaviour tests passed. This count is superseded by the later exact-head verification below (36/36). Root and public homepage files were byte-identical.
- The latest source still has no privacy-notice or website-terms pages in the candidate branch. Internal drafts remain unapproved.
- PR #25 remains draft/unmerged. No deployment or live-site change was made. Hosted GitHub Actions runner startup remains unresolved; no deploy preview has been verified.

This does not change the release decision. Keep the next public release on hold until the operator's exact legal name and suitable geographical address are confirmed, the ICO fee self-assessment outcome is recorded, hosting/email processing and retention are checked, privacy and terms notices are finalised, and the exact candidate is tested in a deploy preview and live browser review.

### Business-address guidance recheck — 14 December 2026

The Trading Standards-backed Business Companion guidance for online businesses says a home-based trader may be able to use the address of a business they have regular contact with (for example, an accountant or solicitor) as an alternative geographical address, provided the arrangement is genuine and appropriate. It warns against PO Boxes and mail-forwarding companies. This is practical guidance, not a blanket approval of virtual-office services or a guarantee that a particular provider's address meets every applicable disclosure requirement.

Before using an alternative address, obtain express permission from the professional/business, verify that physical legal correspondence can be received and reliably brought to the operator's attention, and obtain qualified advice if the address's suitability is uncertain. The ICO public-register address option is separate and must not be treated as replacing website/business disclosure requirements.

Source checked 14 December 2026: https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms. See also Electronic Commerce Regulations 2002, regulation 6: https://www.legislation.gov.uk/uksi/2002/2013/regulation/6.


### Hosted CI evidence recheck — 14 December 2026

The latest workflow run associated with PR #25 candidate commit `240f71da744290fb10d24ebea2fe7d7463db5af2` is run #147 (run ID `49327711775`). It completed with failure. GitHub reports one failed job, `Verify SEO metadata and Netlify output` (job ID `151788011290`), but the job exposes an empty step list. The job-log download endpoint returned `BlobNotFound`. This gives no evidence that the calculator tests or SEO checks actually executed and failed; it is consistent with a runner/job initialisation issue, but the root cause remains unproven.

No workflow retry was issued. Do not weaken tests or alter the workflow merely to make the check green. Obtain usable owner-side Actions/billing/runner diagnostics or a meaningful job annotation before changing CI configuration. PR #25 remains draft/unmerged and no deploy preview or production deployment is verified.


### Exact PR #25 candidate verification — 14 December 2026, 16:20 UTC

A further independent reproduction was completed against the exact current PR #25 head source in a clean isolated terminal directory (Node v24.22.3; Python 3.13.5).

- The committed Node regression harness passed **36/36** tests using the real Node CLI.
- **11/11** workflow-equivalent SEO, crawler-file, sitemap, Netlify configuration and simulated publish-output assertions passed.
- The configured Netlify build command was reproduced locally: tests passed, the homepage was copied into `public/`, and root/publish homepage files compared byte-for-byte identical.
- This is stronger than the earlier V8-shim evidence and supersedes the earlier 34/34 local count for this exact candidate snapshot.
- It remains local evidence only. GitHub-hosted Actions still failed before exposing any steps or logs; no Netlify Deploy Preview, hosted build, or production deployment is verified.

The current release gate is unchanged: PR #25 stays draft/unmerged; do not merge or deploy. Resolve hosted CI observability, obtain a genuine preview and inspect it, and close the legal/operator facts listed above before seeking publication approval.

### Hosted runner assignment and Netlify check separation — 14 December 2026

A deeper read of GitHub's job and check-run records for PR #25 head `240f71da744290fb10d24ebea2fe7d7463db5af2` found:
- Failed Actions job `151788011290` has `runner_id: 0`, empty runner name, empty runner group, and no steps. It started at 15:54:12 UTC and failed at 15:54:14 UTC. This establishes that no hosted runner was assigned and no workflow step executed; it does not identify why runner assignment failed.
- The connected read-only GitHub access could not retrieve repository Actions permissions, billing state or runner policy. Do not claim the root cause is account billing or permissions without owner-side evidence.
- Netlify's separate check runs on the same commit report header rules **success**, redirect rules **neutral** (no redirect rules present), and pages changed **neutral** (files already uploaded by a previous deploy with the same commits). These check statuses do not prove a successful build or inspected Deploy Preview.

The evidence and separation of concerns were recorded in PR #25 comment 7706285444. No retry, workflow weakening, merge or deployment was performed. The release gate remains unchanged.

## Operational control checkpoint — 15 December 2026

The internal support and sole-trader runbooks now include a specific response sequence for suspected compromise of the Calderform support mailbox. The procedure covers trusted-device account recovery, password/MFA and recovery-method checks, revoking unrecognised sessions and connected access, reviewing forwarding/filter rules and mailbox activity, preserving evidence, assessing possible personal-data exposure, and verifying recovery. The sole-trader runbook points to that procedure and makes clear that account recovery does not establish that no data was exposed.

Files:
- `contact-support-complaints-draft.md` — internal support procedure, mailbox security checklist, suspected mailbox-compromise response, personal-data breach escalation and retention decision.
- `sole-trader-operations-and-recordkeeping-runbook-2026-12-11.md` — internal operating controls and cross-reference to the mailbox incident procedure.

This is documentation only. The Gmail account's MFA, recovery methods, sessions, forwarding, filters and connected apps have not been inspected or changed. The owner still needs to set a realistic mailbox review cadence and decide the record-retention schedule. No response SLA is approved.

The latest exact PR #25 head (`aeb1f32f06e4126b72a0d17727d7ab271ff13e75`) has 38/38 local calculator regression tests and 11/11 workflow-equivalent checks passing, with a locally reproduced build output. These results supersede the earlier 36/36 test count. This does not replace hosted Actions, a real Netlify Deploy Preview or live release review. PR #25 remains blocked; no merge or deployment is authorised.


## Live production and candidate comparison — 15 December 2026

A fresh read-only request was run from the authorised penguin development machine against the live Netlify site. This is a current HTTP/source inspection, not a full browser, accessibility, security or legal-compliance audit.

**Live production observations (15 December 2026):**
- Homepage: HTTP 200; title remains `Calderform — Practical tools for service businesses`; H1 remains `Make every job add up.`.
- The live canonical link and Open Graph URL both still point to `https://update-package.netlify.app/`, not the Calderform hostname.
- Live `/robots.txt`, `/sitemap.xml`, `/privacy.html` and `/terms.html` each return HTTP 404.
- The live homepage still exposes the older personal Gmail address in a `mailto:` privacy-enquiry link. It does not expose the Calderform support mailbox as the contact route in the inspected source.
- No external script source was present in the inspected homepage HTML. This narrow observation is not a complete network or hosting-layer privacy audit.

**PR #25 candidate comparison:**
- The candidate `public/index.html` blob remains `1fc52c0366432bd3412f0882160e4d6004d36997`.
- Its canonical and Open Graph URLs correctly use `https://calderform.netlify.app/`.
- Its visible mailto routes use `calderform.digital@gmail.com`, not the older personal Gmail address.
- The candidate still contains no privacy-notice or terms page links, and no `privacy.html` or `terms.html` implementation has been verified in the candidate branch.
- Candidate crawler files are still not served by production: live `robots.txt` and `sitemap.xml` both return 404.

**Decision:** the production/candidate mismatch is confirmed. Do not merge or deploy PR #25 as a shortcut: its privacy/terms publication gap and the unresolved operator identity/address and hosting/privacy facts remain blockers. Do not leave the older personal email exposed in a future release; resolve the approved business contact and legal-notice wording before publication. No production file, DNS, Netlify setting or Search Console property was changed during this check.


## Legal-draft and release-output checkpoint — 15 December 2026

The latest internal legal-draft review is recorded in PR #26:
- `privacy-notice-draft.md` now distinguishes the calculator's client-side handling from unverified Netlify request/log data, Gmail enquiries, live cookies/storage and account-level processing. It retains explicit owner checks for lawful bases, providers/transfers, retention, rights/contact route and the ICO fee self-assessment. Commit `2eaca7a83188f59a06391ef7127c6271c77aba9f`.
- `website-terms-draft.md` now keeps the intellectual-property licence conditional on asset-level rights evidence, records the four-file candidate publish output, and flags the unresolved legal operator identity/geographical establishment address under the Electronic Commerce Regulations 2002. Latest terms commit at this checkpoint: `cb45495c2894e6ec3123558ba8bd4b265dfdd10c`.
- Both documents remain internal and NOT APPROVED FOR PUBLICATION. The current live site and candidate still lack published privacy/terms pages. Do not treat these drafting updates as legal approval or compliance certification.

No public website, production configuration, checkout, customer access, merge or deployment was changed by this documentation update.


## Parallel execution update — 17 December 2026

### Website candidate
- PR #25 remains draft, unmerged and undeployed. Production has not been changed.
- Fixed a real zero-cost edge case in the candidate calculator: the generated estimate summary previously divided by a zero suggested price and could show `NaN%`, even though the on-screen result correctly said the margin was not applicable.
- The candidate now writes `not applicable` for a zero suggested price. The root homepage and `public/index.html` are byte-identical at the Git blob level.
- Added a 39th regression case asserting that the zero-price summary reports `not applicable` and never `NaN`. The exact committed 39-case harness was subsequently executed against the fetched candidate homepage in an isolated V8 runtime with minimal `assert`/`fs`/`vm` shims: **39/39 passed**. This is stronger than a source-only review but is **not** a native Node CLI run, hosted GitHub Actions run or Netlify build.
- The existing release blockers remain: no approved public privacy/terms pages, legal operator identity/address unresolved, hosting/email retention facts incomplete, ICO fee self-assessment not recorded, no verified Deploy Preview, and no current real-browser/mobile acceptance.

### Product portfolio
- The 17 December opportunity triage rejects late-payment chasing, generic job-profit tracking, cash-flow forecasting, MTD/tax software, quote follow-up and broad admin-suite ideas as first paid products because the basic workflows are already covered by free or established alternatives and the evidence does not establish Calderform demand.
- Free Job Pricing Calculator remains the only public product.
- JobDesk remains private HOLD; TaxDesk and ParcelDesk remain discovery-only; Scope & Change Record and Service Margin Review remain private discovery artifacts. No price, paid offer or launch is approved.
- Updated the two private product briefs so they no longer instruct interviews or treat JobDesk as an active commercial launch priority. They now follow the no-contact evidence route.

### Next gates
1. Resolve the factual legal/privacy inputs without publishing personal residential information.
2. Obtain a real Deploy Preview and inspect its built output.
3. Run the full 39-case suite and browser/mobile/keyboard/copy/print acceptance when a permitted execution route is available.
4. Keep all candidate changes unmerged and production unchanged until explicit release approval.


## Release-gate recheck — 17 December 2026 (continued)

### Candidate source and regression evidence
- Re-fetched PR #25 root `index.html`, `public/index.html`, `scripts/test-calculator.cjs` and `netlify.toml` from the candidate branch.
- Root and publish homepage are byte-identical: both Git blob SHA `fa79112be9e439a3af813e5f740b1b983c5c1e1d`.
- The committed regression harness contains 39 named cases (test blob SHA `f4808fe60985fea54dcf60370004002e3e47c9eb`). The exact fetched PR #25 files were copied into a separate QA workspace and run with **native Node v24.22.3**: **39/39 passed**. The exact Netlify build command `node scripts/test-calculator.cjs && cp index.html public/index.html` also passed, root/publish parity passed, and 10 additional native Node assertions for SEO/crawler/publish configuration passed. This is genuine local Node/build evidence, not hosted CI or browser acceptance.
- GitHub Actions run #155 (`50033203108`) was retried once. Attempt 2 also failed before any workflow steps. The job record shows `runner_id: 0`, empty `runner_name`, and `steps: []`; no job log was available. The precise runner/account cause is unknown. Do not claim hosted CI passed or attribute the failure to billing without evidence.
- A separate 9-point source/configuration check passed for the exact Google verification tag, canonical and Open Graph URLs, old-hostname removal, crawler-file contents, sitemap homepage entry, Netlify publish directory and test-before-copy build command. These are source/config checks, not proof that the live service serves those files.
- Source inspection found no external script URLs, `fetch`, `XMLHttpRequest`, `sendBeacon`, browser storage APIs or direct `document.cookie` use in the candidate homepage. The calculator form has no submission endpoint. This does not establish hosting-layer request-log fields/retention, injected platform behaviour, Gmail processing or actual deployed network behaviour.
- The candidate FAQ provides a mailto contact route for general enquiries, product support, calculator feedback, privacy questions and complaints. It does not establish a mailbox monitoring frequency or response-time commitment. The candidate has no published privacy-notice or terms page in its four-file `public/` output; privacy/terms drafts remain internal and unapproved.
- A direct read-only inspection from the connected Linux machine now confirms production homepage HTTP 200, but it serves a different artifact from both current `main` and PR #25. The live canonical URL is still the old `update-package.netlify.app` hostname, the Google verification token is absent, and `/robots.txt` and `/sitemap.xml` both return 404. The live privacy mailto points to `patel.umair07@gmail.com`, while the candidate uses the owner-confirmed Calderform mailbox. The protected PR preview returns HTTP 401. Full hashes and observed headers are recorded in `website-production-drift-2026-12-17.md`.

### Current legal and data-protection issue spotting
- Regulation 6 of the Electronic Commerce (EC Directive) Regulations 2002 requires covered service providers to make the provider's name, geographical establishment address and effective contact details easily, directly and permanently accessible. The current candidate's trading name and business email do not resolve the missing legal operator identity and geographical address. The 7 May 2026 consolidated text was checked: https://www.legislation.gov.uk/uksi/2002/2013/body/2026-05-07
- Do not publish a home address, substitute PO Box or invent a business address to clear this gate. Keep the address unresolved until the owner chooses a lawful, accurate and privacy-acceptable solution. Do not publish any personal residential information without explicit approval.
- ICO guidance says businesses and sole traders processing personal data as controllers generally need to pay the data protection fee unless an exemption applies. The fee exemptions apply only where personal data is processed solely for the listed exempt purposes; the ICO self-assessment is the route to determine the position. Calderform's support mailbox may receive identifiable enquiries or complaint information, so no exemption should be assumed from the fact that calculator inputs remain in-browser. Complete the factual self-assessment before deciding; no payment or registration action was performed. Sources: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/ and https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions
- The GOV.UK fee page says the public register includes organisation name and address and provides an alternative-address route for home-based businesses that do not want a residential address shown. That does not itself solve the separate website geographical-establishment-address requirement; assess the two requirements separately: https://www.gov.uk/data-protection-register-notify-ico-personal-data
- Added an internal solo-founder complaints/support handling draft at `internal/business-readiness/complaints-and-support-handling-draft-2026-12-17.md`. It sets a minimal triage and recordkeeping process without a CRM or invented SLA. It is not a published policy and needs owner approval.
- Privacy notice, terms, retention schedule, legal operator identity/address, ICO fee position and support checking routine remain unresolved. No public release is authorised.

### Immediate sequence
1. Owner confirms the real legal operator name and decides whether an appropriate geographical establishment address can be disclosed without exposing a private residence.
2. Owner completes the ICO fee self-assessment against actual mailbox and other processing; determine fee/exemption before making any claim.
3. Verify actual Netlify request/log settings, retention and access; verify Gmail mailbox security/access/retention. Do not fill these from generic vendor assumptions.
4. Finalise factual privacy information and terms/IP position only after the above inputs and asset-rights evidence are confirmed.
5. Obtain an actual Netlify Deploy Preview and inspect the built output. Then run the 39-case suite under native Node, inspect desktop/mobile browser behaviour, keyboard, clipboard and print.
6. Keep PR #25 draft/unmerged and production unchanged until explicit release approval.


### JobDesk private QA follow-up — 17 December 2026
- The exact JobDesk v0.10 artifact and both test harnesses were fetched into a separate QA workspace and executed on the connected Linux machine with native Node v24.22.3: core regression **45/45 passed**; static privacy/recovery/usability **20/20 passed**. The first native static-harness run caught a missing `node:assert/strict` import; the test harness was corrected, fetched again and rerun successfully. The app source was not changed.
- Coverage includes local-only storage, no external/network dependencies or dynamic HTML sinks, label associations, storage read-back/cross-tab guards, raw rescue, backup/import validation, CSV formula protection and print-data separation.
- These are native Node source/harness checks, not a substitute for browser storage fault injection, data-clearing recovery, screen-reader or mobile/visual acceptance. JobDesk remains private HOLD. No customer access or launch.


### Native website build and production drift — 17 December 2026
- Added internal/business-readiness/website-production-drift-2026-12-17.md with exact source hashes, native Node/build evidence, read-only production checks, protected preview result and release decision.
- Production remains unchanged. Do not deploy or merge until the actual Netlify production source is identified and legal/privacy/browser gates are complete.


## Legal readiness recheck — 17 December 2026

## Website UX and verification — 17 December 2026

- Added `website-single-product-layout-2026-12-17.md` recording the responsive single-product layout improvement in draft PR #33.
- Native Node v24.22.3 regression suite passed 41/41; root/published homepage parity confirmed.
- GitHub Actions run #160 failed without steps/logs on retry; cause remains unknown.
- Browser/mobile visual acceptance remains outstanding because no browser automation/runtime is available in the connected environment.
- PR #33 remains draft; no merge or deployment.


- Added `legal-readiness-recheck-2026-12-17.md` with current ICO fee-assessment guidance and online-provider address/identity requirements.
- Business email remains confirmed; legal provider name and geographic establishment address remain unresolved and private.
- ICO fee self-assessment remains outstanding; neither payment nor exemption is claimed.
- No legal details published, no address service purchased, and no paid checkout or offer approved.

## Hosted CI runner diagnosis — 18 December 2026

The PR33 candidate (`calderform/single-product-layout-2026-12-17`, head `e2bb687b685d71261d3035d2c69b282d1e0010b9`) was rechecked on the connected Penguin terminal using the exact candidate snapshot. Native Node v24.22.3 calculator regression tests passed **41/41**. The Netlify build configuration checks passed: `public/` is the publish directory and the build command runs the regression suite before copying `index.html` into `public/`. Root/public homepage parity passed. The workflow's SEO checks passed for the single Google verification token and exact meta tag, canonical URL, Open Graph URL, absence of the former hostname, `robots.txt` sitemap target, and valid sitemap XML containing only the canonical homepage. A simulated publish directory contained the verified homepage and both crawler files.

The active workflow is `.github/workflows/calderform-site-checks.yml`. It runs on GitHub-hosted `ubuntu-latest`; its first step is a runner diagnostic, followed by checkout, Node regression tests, and SEO/Netlify-output checks. Push run **50038605120**, attempt 2, completed as failure. Its sole job (**154256930802**) reports `runner_id: 0`, an empty runner name, and `steps: []`. The job therefore did not reach its first diagnostic step, checkout, or any project test. This is consistent with a GitHub-hosted runner assignment/startup failure; it does not establish a source-code or test failure. The job-log endpoint returned no usable log. Do not repeatedly rerun without new evidence or attribute the failure to billing or repository code.

Browser-based visual, mobile, keyboard, screen-reader, and real clipboard/print acceptance remain unverified because the QA machine has no Chromium, Chrome, Firefox, Playwright, Puppeteer, or jsdom installed. No production deployment, merge, public release, or business commitment was made. PR33 remains open, draft, and unmerged.


## Production deployment provenance check — 20 December 2026

A read-only GitHub comparison was performed without changing the live site. The repository README identifies `main` as the canonical source. The current `main` homepage blob is `2e42d035006bccf1a21856263d2cf1f4187233d9`; its `netlify.toml` publishes `public/` and copies the root homepage into that directory, but does not run the calculator regression suite during build. The PR25 candidate base (`calderform/google-search-console-verification-2026-12-07`) has homepage blob `fa79112be9e439a3af813e5f740b1b983c5c1e1d` and a stricter build configuration that runs the tests first and sets CSP and Permissions-Policy headers. PR33 inherits that candidate base and adds the responsive single-product grid.

The prior live-production capture recorded homepage Git blob `82053cc143cb4520bae7d3999254f788b079ace1` (SHA-256 `f635d5444a684737c44d1a16ba157f8b79633bd16431eddc8e78be1b9d5e669f`). This does not match the current `main`, PR25 candidate, or PR33 candidate. A read-only comparison of the available website branches checked `main`, the two storefront branches, the website-revamp and professional-redesign branches, the two multipage branches, the canonical-domain branch, the website-trust-readiness branch, and the PR25 candidate. None matched the recorded live blob. Therefore the live artifact's source commit/branch remains **unidentified**; it may be a historical commit or a manual/other deploy, but the evidence does not establish which.

The public Netlify deploy-preview URL for PR25 was previously observed to return HTTP 401 with `X-Robots-Tag: noindex`; no attempt was made to bypass protection. The public production source could not be re-fetched through the available browser retrieval in this pass. No Netlify account/deploy-management connector is available in this workflow, and GitHub's deployments endpoint previously returned no deployment records. Do not infer that `main` is the deployed branch merely because it is the repository's canonical source. Do not deploy, change Netlify settings, or merge a candidate until the actual production deploy record/source is confirmed and the release is explicitly approved.

The `main` build configuration also remains a separate quality gap: unlike the candidate configuration, it copies the homepage without running `scripts/test-calculator.cjs` and does not include the candidate's CSP or Permissions-Policy headers. This is a source-configuration observation, not proof of the live site's current build settings.
