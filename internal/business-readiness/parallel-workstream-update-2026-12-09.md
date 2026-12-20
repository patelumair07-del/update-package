# Calderform — parallel workstream update
**Date:** 9 December 2026  
**Status:** Internal execution note. Research signals and work status only; not a launch approval.

## Operating decision

Calderform must progress across several workstreams at once without confusing activity with traction. The company remains a broad digital-tools business under the promise **“Practical digital tools for better business.”** JobDesk is one product candidate, not the entire portfolio.

Run these streams in parallel:
1. Public website and free calculator readiness.
2. JobDesk reliability and release evidence.
3. Portfolio discovery for additional practical tools.
4. Customer discovery and usability observation.
5. Brand, content and distribution.
6. Legal, support and commercial operations.

Do not open more infrastructure projects unless they remove a measured blocker. Do not merge, deploy, publish policy drafts, activate payments, open JobDesk or contact customers without the required approval.

## Workstream status on 9 December

| Workstream | Current evidence | Next action | Gate / blocker |
|---|---|---|---|
| Website / free calculator | PR #25 remains open, draft and unmerged. Current observed GitHub Actions run 48087977959 failed; job 147553593757 returned no steps and no log URL. Previous branch-level calculator checks exist, but no hosted execution evidence. Production was previously observed with stale canonical/OG metadata and missing robots/sitemap files. | Resolve runner/account/repository-policy issue from GitHub-side diagnostics; independently inspect a genuine Deploy Preview; then test live homepage, calculator, mobile layout, metadata, headers and crawler files. | No production merge/deploy until preview and hosted checks are credible and owner approves. |
| JobDesk | PR #27 open, draft and unmerged. v0.10 source tracked privately. 21/21 core cases passed in the reconstructed test run. Real-browser storage, import/export, print and mobile checks remain outstanding. | Add explicit failure-path tests for storage denial/quota, malformed startup data, interrupted/oversized import, merge conflicts and print/export; arrange a real browser session before calling acceptance complete. | Private HOLD. No sales, pilot or public access. |
| Portfolio / next products | Existing portfolio strategy warns that cleaning and detailing software is crowded. Current scan adds direct practitioner evidence and newer competing products (see below). | Keep a ranked opportunity backlog, but validate pain before coding. Explore printable operations tools, quote follow-up and actual-vs-estimated job review as hypotheses—not approved builds. | No new product build until repeated pain and a reachable segment are demonstrated. |
| Customer discovery | Three individual follow-up emails were sent on 9 December to previously contacted operators. No replies or interviews are verified in the records reviewed. Existing guide and West Yorkshire prospect shortlist remain available. | Record replies if they arrive; use one respectful follow-up limit; identify fresh permission-based community routes and conduct 5 interviews plus 3 observed calculator sessions. | Do not count outreach sent, email opens, compliments or survey hypotheticals as validation. |
| Brand / content / distribution | X has two launch/product posts. TikTok video 1 was posted; video 2 asset exists, posting unconfirmed. Instagram setup and design work are in progress; no verified post analytics were available. Metricool returned no connected brand data in this check. | Keep Calderform's broad positioning; create distinct educational content for different business problems. Capture actual post/reach/watch-time/profile/link metrics manually until analytics access exists. | Do not claim reach, growth or conversions without platform evidence. No posts are scheduled/published here. |
| Legal / support / operations | PR #26 holds draft privacy, terms, support/complaints, technical privacy audit and readiness material. | Confirm legal operator identity, lawful public contact address, monitored mailbox owner, hosting/log terms, live cookies/requests, complaint handling and ICO fee self-assessment. | Draft policies are not approved for publication. |

## New market signals reviewed

### 1. Window-cleaning operators: workflow fit and switching costs

A June 2026 discussion on the UK Window Cleaning Forums asked operators what they use to manage rounds, jobs and customers.

Useful direct practitioner observations:
- One operator said a long-used legacy tool's weekly jobs and prices printed onto one A4 sheet were valuable because the sheet gave a quick view of the day's/week's progress.
- Another said Cleaner Planner met their needs and they did not want to switch.
- A Squeegee user described new-customer/job creation as involving too many save steps and reported some awkward job-completion UI behaviour, but said these annoyances were not enough to trigger a switch.
- Another operator described a painful migration of hundreds of customer records, followed by time savings from automated invoicing and payment requests.
- A respondent raised MTD data export/bridging as a concern, but that is not evidence Calderform should build tax software.

Source: https://windowcleaningforums.co.uk/threads/how-do-you-actually-keep-track-of-your-round-app-spreadsheet-notepad.40986/ (2–5 June 2026)

Interpretation: ease of switching, migration cost, trusted support and a printable one-page workflow can matter as much as feature count. The A4 sheet is one operator's request, not validated demand.

### 2. Mobile detailing: the basic feature set is crowded

Current vendor pages surfaced in this scan advertise substantial overlap:
- AutoBook: free limited plan; paid Solo £25/month and Business £75/month, with quotes, bookings, deposits, invoices, vehicle records and follow-ups. https://www.autobook.pro/
- DetailBook: Essentials £25/month and Pro £50/month, with service areas, vehicle-size pricing, reminders and deposits. https://detailbook.co.uk/mobile-valeting-software.html
- The Valet App: Solo £19/month and Team £39/month, with booking, customer/vehicle history, payments, invoices and repeat-customer reminders. https://www.thevaletapp.co.uk/valeters
- Automate advertises an all-in-one booking platform from £49/month. https://getautomate.io/

These are vendor claims and list prices, not independently verified product quality or customer demand. They make a generic detailing CRM, booking tool or calculator a weak entry point.

### 3. Property maintenance / trades: established all-in-one alternatives

Official product pages surfaced in this scan:
- Powered Now advertises a sole-trader Business plan at £28/month plus VAT (with annual discount), including quotes, invoices, customer/job management, diary, job sheets, expense tracking and MTD support; higher plans add team and automation features. https://powerednow.com/pricing/
- ServiceM8 advertises a free tier and paid UK plans from £25/month, with job-based limits and scheduling, quoting, invoicing and offline-related features. https://www.servicem8.com/uk/pricing
- Tradify offers per-user plans and quote/job/invoice workflows. https://www.tradifyhq.com/uk/pricing

This makes a broad “all your business admin in one app” proposition unrealistic for a small new entrant.

### 4. Cross-segment signal: admin and follow-up friction

A March 2026 survey of 167 UK small-business owner-operators, reported by Electrical Times, found quoting/invoicing and payment chasing among the most frequently named admin tasks. The sample was small and mixed-industry, and the survey was published by an automation consultancy, so treat it as directional rather than representative market proof.

Source: https://www.electricaltimes.co.uk/uk-tradespeople-losing-ten-working-weeks-a-year-to-admin-they-could-automate-survey-finds/

## Product opportunity hypotheses — not build approvals

| Candidate | Why investigate | Why it may fail | Cheapest validation |
|---|---|---|---|
| Print-first weekly job/round sheet | A practitioner explicitly valued one A4 sheet for quick weekly visibility. | One anecdote; many established tools may already print schedules; likely niche-specific. | Ask 5 operators to show their current weekly sheet/route view and identify what is missing. |
| Quote follow-up tracker | Quote follow-up and invoicing are recurring admin themes in trades discussions. | Existing CRMs and job tools already automate follow-up; standalone tracker may create duplicate entry. | Observe how 3 operators currently track sent quotes and what gets forgotten. |
| Quoted-vs-actual job review | Adjacent to JobDesk's existing estimate and actuals model; could help identify recurring under/over-runs. | Competitors already advertise reporting; current JobDesk captures only total actual revenue/cost, not category-level variance. | Ask owners to walk through one anonymised completed job and show what they wish they knew afterwards. |
| Repeat-job price review / increase planner | Recurring service businesses periodically change prices and need to preserve customer relationships. | Existing scheduling products may include bulk price changes; risk of becoming a generic template. | Ask operators to describe their last price increase and the actual admin steps. |
| Customer-data migration/cleanup utility | Forum discussion shows migration of hundreds of records can be painful. | High support burden, many formats, data protection risk and strong incumbent import tools. | Ask 3 operators who recently switched software to show the anonymised migration steps. |

**Decision:** no new product is approved for development from this evidence. The most promising next experiment is a low-fidelity print-first weekly job sheet and a quote follow-up workflow walkthrough, because both can be tested without building software. Keep the existing JobDesk quoted-vs-actual idea in the validation queue.

## Evidence standards and next checkpoints

- Keep practitioner reports, vendor claims, survey findings and Calderform hypotheses separate.
- Record the source, date, segment, current workaround, consequence, frequency and contradictory evidence for every interview.
- Do not collect customer personal data or invoices for discovery.
- Before selecting a product, require a repeated problem across independent operators and a practical task test—not merely positive comments.
- For content, track published status and actual platform metrics separately.
- For website/legal work, verify the live service rather than inferring behaviour from source code alone.

## Next execution cycle

Work concurrently, with one concrete deliverable per stream:
1. Website: obtain a useful diagnosis for the pre-step GitHub Actions failure and inspect the preview route.
2. JobDesk: extend the core suite with failure-path cases and document what can only be verified in a browser.
3. Portfolio: produce low-fidelity print-first and quote-follow-up test artefacts only after customer workflow evidence is collected.
4. Discovery: progress new, individually researched prospects and permission-based channels; do not resend to the same three recent contacts.
5. Marketing: prepare a balanced content batch covering pricing, quote follow-up and practical admin; no publication without approval.
6. Operations: close the contact/legal facts that can be confirmed privately; keep unresolved legal advice and hosting terms visibly blocked.

**Bottom line:** the current evidence argues against building another generic CRM or calculator. Calderform should compete through a narrow, demonstrably better workflow, or not build it.


## Live-site audit and website candidate correction — 9 December 2026

A fresh read-only inspection of the public domain returned HTTP 200 and confirmed the current page content. It also exposed issues that should be tracked separately from the draft candidate:

- The live homepage's Open Graph URL still points to the old `update-package.netlify.app` hostname, despite the public page loading at `calderform.netlify.app`.
- The live `/robots.txt` and `/sitemap.xml` both return HTTP 404.
- The FAQ says Calderform is still developing its feedback route; this is a real trust/feedback gap, not merely a missing policy document.
- The footer contains a Netlify-branded promotional badge. The reviewed repository HTML does not contain that badge, so its origin must be checked in Netlify configuration/injected platform UI rather than blindly editing page source.
- The current live page lists JobDesk, Job Scope & Change Pack, Quote Follow-up Tracker and Job Cost Review Sheet with differing statuses. These status descriptions are candid, but the number of visible concepts may create an impression of a larger product range than is actually usable.

The draft PR #25 already had the correct canonical and Open Graph URLs in its root source, but its `public/index.html` copy was stale and did not match the source that the Netlify build copies into the publish directory. The publish-directory copy has now been aligned to the root homepage.

Verified branch checks after the change:
- Root `index.html` and `public/index.html` are byte-for-byte identical.
- Exactly one canonical URL and one Open Graph URL point to `https://calderform.netlify.app/`.
- The obsolete `update-package.netlify.app` hostname is absent from the homepage source.
- `robots.txt` points to the sitemap on the Calderform domain.
- The sitemap contains the canonical Calderform homepage.

These are source-level checks on the draft branch. They do not establish that the live domain has changed. PR #25 remains draft/unmerged and production remains unchanged. The latest observed hosted GitHub Actions run before this correction failed with no steps and no log URL; no new workflow run was returned immediately after the file update.

### Immediate website follow-up

1. Obtain the actual GitHub Actions runner/check-run diagnostic; do not keep blindly rerunning a workflow whose job never exposes steps or logs.
2. Inspect a genuine Deploy Preview when an authenticated preview route is available.
3. Recheck the live canonical, Open Graph URL, robots and sitemap only after an approved deployment.
4. Establish a real feedback/contact route and decide whether to remove the platform badge through the correct Netlify setting.
5. Review whether every prototype needs to be listed on the public homepage before the business has a usable feedback channel and evidence for each concept.


## Further execution update — 9 December 2026

### Customer outreach
- Sent the prepared research invitation to Detail Matters (matt@detailmattersvaleting.co.uk).
- Sent the prepared research invitation to ASM Property Services (handyandyuk@live.co.uk).
- Both sends returned Gmail SENT labels. No reply was found in the follow-up inbox search at this checkpoint.
- Added a separate evidence log with the messages, response status, follow-up boundaries and two additional practitioner discussions.

### Additional workflow evidence
- Reviewed the UK Plumbers Forums discussion “Keeping everything organised” (1 September 2018). One sole trader described fragmented enquiry/quote/scheduling records across notebooks, Google Calendar/Tasks and accounting software, with some small jobs being forgotten. This is historical directional evidence, not proof of current demand.
- Reviewed a PistonHeads sole-trader time-management discussion (January 2023) describing daily admin routines, one trusted capture method and calendar/reminder workflows.
- Product hypotheses remain unapproved. Interview operators about the last real job and current workaround before building.

### Legal and trust readiness
- Reviewed official GOV.UK online-selling guidance, the Consumer Contracts Regulations 2013 Schedule 2 and the Electronic Commerce Regulations 2002.
- Added a legal-readiness checklist covering operator identity, geographical address, monitored contact route, pre-contract information, digital-content cancellation consent where applicable, durable confirmation, support/complaints and ICO assessment.
- Corrected the internal README: the live homepage scrape does not expose a visible email/contact/feedback route, despite an older repository note claiming a public Gmail link. The live FAQ says the feedback route is still being developed.
- No legal compliance claim is made; no legal draft has been published.

### CI retry
- The failing PR #25 site-check run was retried through GitHub Actions.
- The rerun again failed before exposing any workflow steps. The latest job response had steps=null, no logs_url, and the logs endpoint returned a 404 BlobNotFound.
- This points to a runner/job initialisation or hosted Actions diagnostics problem, not a demonstrated failure in the calculator assertions. It remains unresolved; do not report CI as passing.
- PR #25 remains draft and unmerged. No production deployment occurred.

### Current evidence counts
- New outreach invitations sent in this batch: 2.
- Confirmed replies from this batch: 0.
- Completed interviews from this batch: 0.
- New practitioner discussions reviewed: 2.
- New product builds approved: 0.


## Failure workaround and portfolio expansion — 9 December 2026

### Website/CI workaround
- Pinned the PR #25 GitHub Actions runner to ubuntu-22.04 and added an initial diagnostic step with runner, Node and Python version output.
- The push run 48302994775 and PR run 48303009104 both failed before any step appeared. A further run 48303262491 after website metadata updates did the same. All returned steps=null and logs_url=null.
- No test assertion output exists. The exact cause is still unconfirmed. A dedicated runbook is now in this PR. The Netlify build command remains a second independent gate, but no deploy-preview build has yet verified it.
- Added a branded SVG favicon and Twitter summary metadata plus Open Graph site name to the PR #25 homepage. Root and publish copies were checked byte-for-byte identical; source checks confirmed one canonical URL and no old hostname. This is not a live deployment.

### More customer discovery candidates
- Added West Yorkshire Handyman, Mow & Glow and Yorkshire Property Works as fresh, individually checked research candidates, each with a public business contact route.
- The new list deliberately distinguishes a small mixed-trade provider, a Batley exterior-cleaning operation and a multi-person maintenance team. Team size is not inferred where the site does not establish it.
- No additional messages were sent. The two previously approved research invitations remain the only new messages sent in this batch.

### Product evidence counter-check
- Added counter-evidence from Window Cleaning Forums (26 February 2020): one operator preferred spreadsheets for a three-van business, another kept a paper diary, while others preferred cloud software.
- The product hypothesis must account for both adoption preferences. A replacement CRM is not justified; a small workflow bridge is only worth testing if operators repeatedly identify the same friction.


### Calculator QA workaround — completed
- The exact committed `scripts/test-calculator.cjs` was executed in an isolated V8 environment using minimal shims for its Node built-ins. The actual inline calculator JavaScript was extracted from the current PR #25 homepage and executed.
- **29/29 tests passed**, including seven new invalid-input, range, precision, maximum-boundary and reset cases.
- A separate source/configuration audit passed 12/12 checks for homepage copy parity, favicon/social metadata, canonical URL, robots/sitemap and Netlify test gate.
- This is an in-memory V8 execution workaround, not a Node CLI run, Netlify build, hosted CI success or real-browser acceptance. Exact limitations are recorded in PR #25's execution review.
- Pinning the hosted runner to ubuntu-22.04 did not resolve the pre-step failure, so it has been reverted to ubuntu-latest. The diagnostic startup step and timeout remain. No further blind runner-image changes are planned.


### Commercial economics
- Researched current public Netlify and Stripe UK pricing and added an initial unit-economics model.
- The model shows the effect of Stripe's fixed 20p fee on low-value transactions and provides contribution/break-even formulas. It does not set a product price or assume VAT status.
- Netlify's free tier currently has a hard monthly credit limit; Calderform's actual account plan/usage/auto-recharge still needs checking in the Netlify dashboard.
- No payment account, billing or checkout settings were changed.


## Live production and outreach verification — 9 December 2026

### Fresh read-only production check

A live fetch of https://calderform.netlify.app/ returned HTTP 200. The production page is still the older version and exposes these unresolved issues:

- The Open Graph URL still points to https://update-package.netlify.app/ rather than the Calderform hostname.
- The calculator's live field label still says “Products, travel and other costs” and does not include the overhead wording added on the candidate branch.
- https://calderform.netlify.app/robots.txt returns HTTP 404.
- https://calderform.netlify.app/sitemap.xml returns HTTP 404.
- The live FAQ still says the feedback route is being developed; the page does not expose a usable public feedback route in the extracted content.

The draft PR #25 source contains the canonical/OG correction and crawler files, but they are not live. No production change or deployment was made. The mobile screenshot endpoint returned a signed image URL, but the image could not be retrieved for visual inspection; mobile visual acceptance therefore remains unverified.

### Latest hosted CI evidence

The latest PR #25 workflow run visible at this checkpoint is 48303587616. Its job completed as failure and the jobs endpoint returned steps=null. No usable job logs were exposed. This still does not establish whether the test command itself passed or failed. Do not retry the same runner-image experiment without new diagnostic evidence.

### Gmail outreach check

Read-only Gmail search confirmed the three existing contacts received follow-ups on 9 December 2026: Fine Finish Auto Detailing, The Kept Home and Daz Valeting. No replies from those contacts were found. No further follow-up should be sent because each message stated that no further chasing would take place.

### Release and customer-discovery implications

- Keep PR #25 draft/unmerged until a real preview build and browser review can be completed.
- Do not merge or deploy production without explicit owner approval.
- Keep JobDesk private HOLD.
- Pause repeat contact with the three existing prospects; pursue alternative consent-based routes to interviews rather than sending more reminders.
- The next evidence milestone remains five completed conversations across at least two segments and three observed calculator usability sessions. Neither milestone is met.
