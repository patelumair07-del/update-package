> **HISTORICAL WORKING RECORD — READ THE CURRENT DECISION BELOW (17 December 2026).** The opening 10 December product order (“JobDesk first”, “TaxDesk second”, “ParcelDesk third”) is superseded. Do not treat it as an active build queue. Current approved portfolio: free Job Pricing Calculator only public product; JobDesk private HOLD; TaxDesk and ParcelDesk discovery-only; no paid offer selected or approved. No customer interviews, cold outreach, surveys, recruitment or follow-up. No product expansion or promotion is authorised by this historical record. Later red-team and commercial-decision sections in this document record why JobDesk and adjacent paid-product concepts remain on hold; the current controlling operating policy is in `internal/business-readiness/README.md`.

---

## Calderform product and go-to-market execution

Owner priority from 10 December 2026: actively progress JobDesk, TaxDesk, ParcelDesk and the wider product portfolio while completing business readiness and validating demand.

### Product order
1. **JobDesk — first priority.** Keep the existing prototype private. Use existing prototype QA, internal scenario testing, public competitor evidence and genuine unsolicited inbound signals to decide what to harden. No interviews, cold outreach, sales or customer access.
2. **TaxDesk — second priority, discovery first.** Define the exact user, jurisdiction, tax problem and boundary between record-keeping/estimation and regulated tax advice. Do not generate tax calculations or compliance claims until requirements are researched and independently checked.
3. **ParcelDesk — third priority, discovery first.** Identify the specific parcel workflow and customer segment (e.g. small online sellers, local retailers, or dispatch operators) before choosing features. Validate shipment tracking, label/admin or returns pain points rather than assuming a generic parcel dashboard is wanted.
4. **Other products — evidence-led pipeline.** Keep the free Job Pricing Calculator as the only public product. Treat quote follow-up, reusable quote line items, scope/change records and A4 job sheets as hypotheses until observed workflows support them.

### JobDesk execution gates
- Inspect the current private prototype and preserve its existing data model and local-first/privacy posture.
- Test estimate accuracy, job editing, actual-cost variance, backup/restore, CSV export and formula-injection safety.
- Test scope/change records for clear inclusions, exclusions, assumptions, revisions and print output.
- Test keyboard-only, narrow mobile viewport, print preview and clipboard fallback.
- Run Build → Test → Review → Fix → Retest → Re-review; record exactly which checks are real-browser vs isolated harness checks.
- Do not claim legal contract, invoice, tax or customer-acceptance functionality.
- Do not merge PR #27, expose the prototype to customers or sell it without explicit owner approval.

### Commercial evidence — no-interview approach

The owner has decided not to conduct customer interviews or cold outreach. Do not schedule interviews, recruit participants, ask operators to demonstrate workflows, or use interview counts as release gates.

Use evidence that arrives through existing channels or is publicly available:
1. **Genuine inbound signals:** review messages sent to the Calderform mailbox. Classify them as support requests, product questions, feature requests, explicit purchase enquiries or general comments. Do not treat praise or curiosity as buying intent.
2. **Existing product behaviour:** use privacy-safe aggregate usage only if it already exists and is accessible. Do not add analytics, tracking or personal-data collection merely to create demand metrics.
3. **Public market evidence:** compare current competitor pricing, feature scope, independent reviews and repeated complaints. Separate vendor claims, individual anecdotes and stronger independent evidence.
4. **Organic distribution:** once Calderform-owned accounts are separately connected, review platform-native reach, saves, meaningful replies, profile visits and link clicks. These are distribution signals, not proof of willingness to pay.
5. **Low-friction product feedback:** use a feedback route only after it is deployed and tested. Do not require contact details; collect an email only when someone asks for a reply.

For each signal, record its source, date, product, problem described, existing alternative, whether the person explicitly requested a paid solution, and any follow-up needed. Avoid storing unnecessary personal or sensitive information.

Desk research can reject weak ideas and identify competitive constraints; it cannot prove willingness to pay. Do not approve a paid build from likes, views, hypothetical survey answers, isolated praise or a single anecdote. Require repeated independent evidence of the same costly problem, or a genuine unsolicited request for a paid solution, before considering a narrowly scoped offer. This is an evidence threshold, not a claim that demand has been validated.

### Website and business readiness
- Obtain an authenticated Netlify Deploy Preview URL and build log; do not guess preview URLs.
- Verify canonical/OG metadata, robots.txt and sitemap.xml in the preview, then mobile/desktop/keyboard/print acceptance.
- Resolve GitHub Actions runner failure from runner/account diagnostics rather than blind reruns.
- Confirm actual operator identity, suitable geographical business address, a realistic support-mailbox checking routine, hosting/log retention, ICO fee self-assessment and final legal review.
- Keep PRs #25–#27 draft/unmerged; no production deployment or public policy publication without explicit approval.

### Metricool operating model
- Use Metricool as the planning, scheduling and analytics workspace once the Calderform-owned social profiles are confirmed.
- The existing connected Metricool brand is separate from Calderform. The owner has explicitly clarified that Calderform will use separate accounts. Do not access, edit, schedule or publish to the existing personal brand. Do not assume any account handles, IDs or ownership until the separate Calderform profiles are created and connected.
- Prepare content drafts only: product education, calculator demonstrations, behind-the-scenes development, customer-problem questions and release notes.
- No fake testimonials, customer counts, savings, guarantees, compliance claims or claims that private products are available.
- Measure reach, saves, meaningful replies, profile/link clicks and qualified enquiries; use format-specific metrics and compare like-for-like periods.
- Start with a manageable cadence and learn from performance; do not chase vanity metrics or post every product as if it were launched.

### Initial marketing content pillars
1. Practical business operations and pricing education.
2. Free Job Pricing Calculator walkthroughs and limitations.
3. JobDesk development updates, clearly labelled private prototype / research.
4. TaxDesk and ParcelDesk problem discovery questions, clearly labelled concepts under research.
5. Calderform principles: practical tools, clarity, user control and exportability.

### Metricool-ready draft captions (not scheduled or published)

**Draft 1 — Calderform introduction**
> Calderform is building practical digital tools for better business. The aim is simple: make everyday work clearer, easier to manage and easier to make decisions about. We're starting with a free Job Pricing Calculator and researching what independent businesses actually need next. Follow along as we build, test and improve.

**Draft 2 — pricing education / calculator**
> A job price should account for more than materials. Your time, travel, other costs and a sensible contingency all matter. Calderform's free Job Pricing Calculator helps you work through an estimate in your browser. It is a planning aid, not accounting or tax advice. Try it at calderform.netlify.app.

**Draft 3 — JobDesk research update**
> We're researching better ways for independent service businesses to keep track of jobs, estimates and actual costs. JobDesk is currently a private prototype, not an available product. We're testing the workflow before deciding what belongs in a real release. What part of managing a job creates the most admin for you?

**Draft 4 — TaxDesk discovery**
> Small businesses handle tax-related records in different ways. Before building anything, we want to understand the real workflow: what records are hardest to keep organised, what gets missed, and which tools are already working well? TaxDesk is a concept under research, not a tax service or available product.

**Draft 5 — ParcelDesk discovery**
> For small sellers and businesses that send parcels, where does the process become frustrating: preparing shipments, tracking deliveries, handling returns or keeping customers updated? We're researching the problem before deciding whether ParcelDesk should exist. Share the part that takes up the most time.

**Draft 6 — product principles**
> Useful software should make work clearer, not trap your information. We're prioritising straightforward workflows, clear calculations, user control and practical ways to keep your own records. That's the standard we're using while researching Calderform's next tools.

Publishing checklist for every draft: confirm the correct Calderform-owned social profile, verify the destination link, check the current product availability and wording, add suitable original media/alt text, preview each network's formatting, then obtain explicit approval before scheduling or publishing.

### Definition of progress
A product moves from concept to build only after repeated, independent non-interview evidence supports a specific recurring problem. A product moves from private test to public launch only after product QA, support/legal readiness, a tested website path and explicit owner approval. Marketing posts remain drafts until separately approved for publication.


### Product research findings — 10 December 2026

**TaxDesk — opportunity and risk**
- HMRC says Making Tax Digital for Income Tax began from 6 April 2026 for qualifying income over £50,000; the threshold reduces to over £30,000 from 6 April 2027 and over £20,000 from 6 April 2028. Qualifying income is gross self-employment and property income, not profit. Sources: [HMRC software guidance](https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax), [HMRC first-use timetable](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-income-tax-for-the-first-time).
- Compatible MTD software must create/store/correct digital records, send quarterly updates and support the annual tax return. HMRC has a software finder listing recognised products; a generic calculator or CSV export must not be marketed as MTD-compatible. Source: [HMRC software finder](https://www.gov.uk/guidance/find-software-that-works-with-making-tax-digital-for-income-tax).
- Strategic recommendation: do **not** begin by building an HMRC submission product. Explore a narrow tax-record preparation/organisation workflow for a defined UK sole-trader segment, with transparent exports and no tax advice, tax-return filing or MTD compatibility claims. Before any MTD route, assess API/recognition requirements, digital-link rules, security, retention, support and specialist tax review.

**ParcelDesk — opportunity and competition**
- Ofcom's 2025/26 SME research reports that, among surveyed Royal Mail business users, 93% considered delivery to the recipient's door important, 92% proof of receipt/delivery, 91% proof of postage/dispatch, 90% tracking, 89% consistent UK pricing, 88% on-time guarantees and 84% low cost. Source: [Ofcom SME Postal Users Survey 2025/26](https://www.ofcom.org.uk/siteassets/resources/documents/postal-services/monitoring-reports/2025-26/post-monitoring-report-2026-sme-business-research-report.pdf).
- There are already established carrier portals and multi-carrier products. Royal Mail itself offers Click & Drop and third-party integrations; market listings include Sendcloud, Shiptheory, Veeqo and Linnworks. Sources: [Royal Mail shipping solutions](https://www.royalmail.com/business/parcels/shipping-solutions), [Royal Mail partners](https://www.royalmail.com/business/parcels/shipping-solutions/third-party-partners).
- Strategic recommendation: avoid building another label-buying/carrier-aggregation platform as the first version. Investigate whether a narrow dispatch register, proof-of-postage archive, delivery-exception follow-up or returns tracker solves a gap for small sellers who do not need a full order-management suite. Do not select one until repeated independent public evidence or genuine unsolicited inbound requests support a recurring workflow and a plausible paid need.

**Implication for the portfolio**
- JobDesk remains the clear first build because there is already a private working prototype and an identifiable workflow to test.
- TaxDesk and ParcelDesk remain discovery tracks, not approved build commitments. The market evidence confirms important regulatory and competitive constraints, not product-market fit.
- The free Job Pricing Calculator remains the only public product. Do not present TaxDesk, ParcelDesk or JobDesk as available products.


### Separate Calderform social-account launch pack — 10 December 2026

**Account structure:** create and connect five distinct Calderform-owned profiles in Metricool: Instagram, Facebook, TikTok, LinkedIn and YouTube. These are separate from the existing personal-account brand. Do not reuse its connections, credentials, audience or analytics. No handles or account IDs have been assumed.

**Profile copy — drafts only**

- **Instagram bio:** Practical digital tools for better business. Starting with a free job pricing calculator. Building around real business needs.
- **Facebook about:** Calderform builds practical digital tools to help independent businesses manage everyday work and make clearer decisions. Try the free Job Pricing Calculator. Other products remain in research or private testing until they are genuinely ready.
- **TikTok bio:** Practical business tools. Real workflows. Free job pricing calculator.
- **LinkedIn company description:** Calderform develops practical digital products for independent businesses. We focus on clear, useful workflows that help operators price work, understand costs and manage everyday tasks. Our current public product is a free browser-based Job Pricing Calculator; other products are being researched or privately tested.
- **YouTube channel description:** Practical digital tools for better business. Follow product walkthroughs, pricing explainers and honest development updates from Calderform. The free Job Pricing Calculator is currently available; other products will be announced only when ready.

**Two-week starter calendar — relative days, not scheduled**

| Day | Core idea | Instagram | Facebook | TikTok | LinkedIn | YouTube |
|---|---|---|---|---|---|---|
| 1 | Introduce Calderform | Brand carousel | Intro post | 20-sec founder/brand explainer | Company introduction | Short channel trailer |
| 3 | Explain margin vs markup | 4-slide explainer | Plain-language post | Whiteboard-style short | Practical pricing post | 2–3 min explainer |
| 5 | Demonstrate free calculator | Screen-record Reel | Calculator walkthrough | Fast screen-record demo | Product walkthrough | 60–90 sec demo |
| 8 | Explain how to include overheads | Saveable checklist | Checklist post | One practical example | Costing explainer | Short tutorial |
| 10 | JobDesk research transparency | Prototype status graphic | Research update + question | “What creates job admin?” prompt | Private-prototype update | Short development update |
| 12 | TaxDesk / ParcelDesk discovery | Poll-style question slides | Ask one workflow question | Short question-led video | Discovery post for small operators | Community post / short |

**Channel adaptation rules**
- Instagram: concise visuals, carousels and short demonstrations; use alt text and avoid tiny on-image text.
- Facebook: plain-language explanations, useful context and genuine discussion prompts.
- TikTok: hook quickly, demonstrate one point and use captions; do not imply unreleased products can be used.
- LinkedIn: explain the business problem, the practical insight and what is being tested; avoid exaggerated startup language.
- YouTube: prioritise searchable tutorials and clear demonstrations; title videos around the task being solved, not hype.

**Metricool setup and measurement**
1. Create each Calderform profile separately on its platform and confirm the business owns the login/recovery route.
2. Connect only those five Calderform profiles to a new Calderform Metricool brand.
3. Check each connection by confirming the displayed profile name, avatar and platform before scheduling anything.
4. Add approved destination links and profile descriptions; do not use placeholder handles.
5. Keep all six initial captions as drafts until the corresponding product status and destination are rechecked.
6. Review reach, watch time/completion where available, saves, meaningful comments, profile visits, link clicks and qualified enquiries after the first two weeks. Compare each platform against its own baseline; do not combine unlike metrics.

**Publication gate:** this calendar and profile copy are internal drafts. No social account has been created or connected by this work, and nothing has been scheduled or published. The owner must confirm the separate accounts and approve each post before scheduling.


### JobDesk competitive and customer-problem recheck — 10 December 2026

**Decision:** keep JobDesk private HOLD. Do not expand it into a general job-management suite or set a price from desk research. The current category is more crowded than the earlier product brief made explicit.

**Independent operator evidence (qualitative only)**
- A UK phone/electronics repair side-business owner described a concrete quoting workflow: paper/email quote, then spreadsheet entry, parts-price lookup in another spreadsheet, and a phone calculator for labour + parts. They said the process took around five minutes and some job-management options felt too expensive or unsuitable for a sole trader. Source: [DIYnot forum discussion, 20 August 2026](https://www.diynot.com/diy/threads/quoting-on-site-what-do-you-actually-use.660164/).
- The same discussion contains competing explanations: some operators regard a few minutes per quote as acceptable; others say a reusable parts list plus labour rate removes repeated lookup. One respondent promoted their own product, so that recommendation is not independent validation.
- A UK self-employed carpenter described evening admin (quotes, invoices, ordering and research) as a burden and described using a spreadsheet for repeat-job materials and profit/loss. A different business described using printed quick-quote prompts for office time, fuel and other forgotten costs. Source: [UK Workshop discussion, February 2022](https://www.ukworkshop.co.uk/threads/how-do-you-do-it-your-business.135355/). This is older, qualitative evidence, not proof of current demand.
- These examples support investigating repeated quote setup and after-job cost visibility, but they do not prove that the current JobDesk feature set solves either problem well enough to earn payment.

**Competitor reality**
- Tract Base publicly describes a UK £4.99/month Android product with customers, quotes, scheduling, job tracking, labour/materials, expenses, invoices, payments, reminders, PDF templates, backup/export and on-device/offline records. Source: [Tract Base official site](https://tractbase.app/).
- The market also includes fuller suites with job costing, quotes, invoices, offline operation and exports. The previous scan found Jobivo, ServiceM8, Estimark, FESK, Gafferly and others; features and prices vary, so do not present this as an exhaustive or independently tested competitor ranking.
- A very low-priced local-first competitor weakens the idea that “simple, offline and affordable” alone is a defensible differentiator. Competing on feature count or lowest price is not recommended.

**Revised JobDesk evidence hypothesis — no interviews**

1. Use the existing private prototype and its documented QA results to identify what the product demonstrably does and what remains untested. Internal tests establish reliability, not market demand.
2. Compare the estimate-to-actual review workflow with current competitor products, spreadsheet templates and public operator discussions. Treat forum posts as anecdotes and vendor feature lists as claims, not independent proof.
3. Monitor genuine unsolicited inbound messages and product feedback for repeated requests about comparing estimated and actual job costs. Separate explicit purchase enquiries from general questions or praise.
4. If the same problem does not recur across independent sources, do not add features to manufacture a market. Keep JobDesk on HOLD or narrow the concept further.
5. Do not expose the private prototype, invite pilot users, sell access or collect customer records without separate explicit approval.

**Evidence capture rubric**

For each relevant signal, record the source and date, product area, exact problem described, current workaround or paid alternative, how often the source says it occurs, practical consequence, whether a paid solution was explicitly requested, and confidence/limitations. Keep personal information out of the research log unless strictly necessary.

**Evidence limitations**
Forum posts are self-selected and anecdotal; the 2026 DIYnot thread includes self-promotional replies. Official competitor pages describe vendor-claimed features, not independent product testing. No market size, conversion rate, willingness-to-pay figure or product-market fit is established. The next valid evidence must come from repeated independent inbound signals, existing privacy-safe product behaviour, and credible public competitor/customer evidence.


### TaxDesk and ParcelDesk discovery recheck — 10 December 2026

**TaxDesk — fresh HMRC evidence**
- HMRC published a baseline survey report on 9 December 2026 for customers with qualifying income between £30,000 and £50,000. In its sample (n=1,525), 32% said they collated income/expense records only at year end or before the tax deadline. Among respondents with self-employment income, 36% mainly used spreadsheets, 34% paper and 25% software. Across the wider sample, 45% used digital tools to store receipts/invoices, while 29% used none of the listed digital tools. Source: [HMRC MTD baseline survey findings](https://www.gov.uk/government/publications/mtd-for-income-tax-baseline-survey-30000-to-50000/evaluation-of-making-tax-digital-for-income-tax-baseline-survey-findings-report-for-customers-with-qualifying-income-between-30000-and-50000).
- This is strong official evidence of a record-keeping transition problem in the surveyed population, but it does not prove demand for another product. It also does not establish that the people using paper/spreadsheets want to replace them with a standalone tool.
- A January 2026 UK plumbing forum post describes Excel CIS tracking, paper receipts and concern about subscription costs; another respondent describes a spreadsheet-bridging tool already used for quarterly submissions. Treat this as anecdotal and unverified, not market-size evidence. Source: [UK Plumbers Forums discussion](https://ukplumbersforums.co.uk/threads/td-software-for-sole-traders-recommendations.137078/).
- Official HMRC developer guidance states that it is no longer accepting production credential access requests for new 2026–27 quarterly-update products because the market window for those products has closed (developer guide updated 15 September 2026). Source: [HMRC MTD for Income Tax end-to-end service guide](https://developer.service.hmrc.gov.uk/guides/income-tax-mtd-end-to-end-service-guide/).
- Strategic decision: **do not build a new MTD submission product for the 2026–27 cycle**. TaxDesk remains discovery-only. A possible future direction is a carefully scoped record organisation / accountant hand-off workflow, but only if repeated independent inbound or public evidence points to a gap not already served by spreadsheets, bridging products, bookkeeping software or accountants. No tax calculations, tax advice, submission or MTD compatibility claims.

**ParcelDesk — recurring pain is evidence and exception handling, not simply labels**
- eBay seller discussions describe non-delivery disputes, tracking not updating, proof-of-postage problems, claims rejected despite evidence, platform-controlled courier options and difficulty reconciling combined orders/dispatch. Sources: [eBay UK seller discussion on lost/late Royal Mail parcels](https://community.ebay.co.uk/forum/seller-central-14/topic/royal-mail-losing-packages-and-late-deliveries-its-crazy-28010/), [eBay Simple Delivery discussion](https://community.ebay.co.uk/forum/seller-central-14/topic/simple-delivery-is-awful-17288/), [eBay seller board discussion, 2 November 2026](https://community.ebay.co.uk/forum/business-seller-board-12/topic/postage-delays-item-not-received-cases-ebays-response-57558/).
- Another seller describes the practical friction of obtaining proof of postage for low-value items and the delay of queueing at a Post Office; the eBay forum thread also includes explanations that proof depends on whether each item was actually scanned/booked for collection. Source: [eBay UK collection-service discussion](https://community.ebay.co.uk/t5/Postage/Royal-Mail-collection-service/td-p/7573362).
- These are self-selected complaints and do not establish that a third-party app can solve carrier or marketplace policy failures. The platforms/carriers already own label creation, shipment events and parts of the claim workflow.
- Strategic decision: **do not build another label-buying or tracking aggregator**. Test a narrow seller-owned dispatch evidence log: order reference, carrier/service, dispatch date, proof-of-postage file/reference, tracking link/number, exception status, customer contact and claim outcome. Its value would be helping a seller retrieve their own evidence and follow up unresolved exceptions, not promising delivery or overriding a marketplace.
- Before any build, require repeated independent public evidence or genuine unsolicited inbound requests from repeat sellers. Check whether the described evidence is scattered across email, platform pages, receipts and spreadsheets, and whether a separate log would reduce effort rather than duplicate the seller's existing platform. Public anecdotes alone are insufficient.
- Keep ParcelDesk discovery-only. No API integrations, carrier partnerships, delivery guarantees or paid product scope are approved.

**Updated portfolio decision**
- JobDesk: private HOLD; validate estimate-to-actual review as a narrow workflow, not a full suite.
- TaxDesk: discovery-only; new MTD submission route is not a viable immediate build path given HMRC's stated closure of production credential requests for new 2026–27 quarterly update products.
- ParcelDesk: discovery-only; investigate dispatch evidence and exception follow-up, not label purchasing/tracking aggregation.
- These are research-led hypotheses, not launch commitments or validated product-market fit.


### Red-team commercial review — 11 December 2026

**Decision:** keep JobDesk as the first product candidate, but narrow its commercial hypothesis to one workflow: compare an estimated job's cost with the actual cost after completion, then make the variance understandable. This is a candidate wedge, not validated demand.

#### What the tracked prototype actually does

Static review of `internal/jobdesk/jobdesk-v0.10.html` on branch `calderform/jobdesk-v010-source-baseline-2026-12-09` (blob SHA `5ac305602bed16cad46f3ad90bb8aec9febb031b`) confirms the private prototype includes:
- Job estimates from labour, materials, travel/other costs, contingency and target margin.
- Local browser job records with edit/delete and actual revenue/cost entry.
- Job-level estimated-versus-actual cost variance, plus summary performance metrics.
- CSV export, JSON backup, validated merge/replace restore and a printable customer-facing estimate.
- No account, cloud sync, CRM, calendar, payment or server submission flow in this source.

This is source inspection, not browser acceptance or production security certification. JobDesk remains private HOLD.

#### Red-team weaknesses and risks

1. **Not differentiated by feature count.** Job estimates, records, exports and printable quotes are common in existing job-management tools. A longer feature list is not a moat.
2. **The narrow value proposition is still unproven.** Estimate-to-actual cost variance is a plausible reason to return after each job, but no verified evidence yet shows a defined segment repeatedly needs this enough to pay.
3. **Local-first creates both value and risk.** No account or cloud sync lowers setup friction and limits server-side data collection, but records depend on the browser/device and can be lost if storage is cleared or the user changes environment. Backups and recovery must be exceptionally clear.
4. **Actuals can be misleading if entered inconsistently.** The prototype tells users to include labour consistently, but it cannot verify that their actual-cost inputs are complete or comparable with estimates. Performance summaries are only as reliable as the data entered.
5. **Print estimates can be mistaken for formal quotes.** The prototype labels them indicative and excludes internal costs, but the wording and layout still need real-browser/print review. Do not market them as contracts, invoices or legal documents.
6. **The current evidence is not launch evidence.** Isolated regression passes and static inspection do not prove storage persistence, backup round-trips, responsive usability, accessibility or willingness to pay.

#### Scope decision

- Keep the existing estimate → save job → record actuals → review variance loop.
- Do not expand into CRM, customer databases, scheduling, invoicing, payment collection, team accounts, cloud sync or carrier/tax integrations without repeated evidence that one is essential to the chosen workflow.
- Do not merge separate scope/change or margin-review prototypes into JobDesk merely because they exist. Treat overlap as a product-scope risk, not a reason to bundle features.
- Do not begin TaxDesk or ParcelDesk implementation in parallel. TaxDesk remains regulatory discovery; ParcelDesk remains problem/competition discovery.
- Keep the free Job Pricing Calculator public and separate from JobDesk.

#### Evidence threshold without interviews

Advance the JobDesk commercial hypothesis only when one of these appears:
- Multiple independent inbound requests describing the same estimate-to-actual tracking problem; or
- Repeated, privacy-safe use of the existing workflow alongside unsolicited requests for a paid capability; or
- Strong public evidence of a recurring, costly gap in existing products, supported by more than isolated anecdotes.

Record source, date, problem, current workaround and whether the signal explicitly indicates purchase intent. Do not infer purchase intent from likes, views, general praise or competitor feature lists. Desk research can justify a small experiment; it cannot establish product-market fit.

#### Immediate execution order

1. Preserve v0.10 and its saves; make no runtime changes unless a reproducible test or browser review exposes a real defect.
2. Close the highest-risk QA gaps: real browser storage lifecycle, JSON backup/restore round-trip, CSV opening/formula safety, mobile layout, keyboard access and print output.
3. Only after QA, decide whether the estimate-to-actual workflow is clear enough for a tightly controlled future test. Any external pilot still requires separate owner approval and privacy/support readiness.
4. Do not add payment integration or publish pricing before there is a specific paid outcome to offer.

**Truth check:** JobDesk has a substantial prototype and passing isolated regression evidence. It does not yet have verified product-market fit, a validated target segment, proven willingness to pay, browser acceptance or approval to launch.


### Commercial opportunity reassessment — 11 December 2026

**Decision under consideration:** prioritise one small, one-off paid experiment adjacent to the free Job Pricing Calculator before authorising more JobDesk software development. This supersedes the earlier sequencing that treated JobDesk as the automatic first commercial build. It does not approve a launch, price publication or checkout.

#### What the market check changed

A multi-angle public-source assessment reviewed competitor product/pricing pages, app-store reviews, practitioner discussions, official platform/carrier policies and UK regulatory guidance. Findings are a desk-research snapshot dated 11 December 2026; they are not Calderform customer evidence.

- Free job-costing workbooks already offer planned-versus-actual comparisons, cost breakdowns and margin/markup calculations: [Joqiva](https://www.joqiva.co.uk/resources/job-costing-spreadsheet) and [SoloDesks](https://solodesks.com/templates/job-costing-spreadsheet). Therefore, estimate-versus-actual, simple and low-cost are not defensible differentiators on their own.
- Paid suites offer broader job-management workflows: [Tradify UK pricing](https://www.tradifyhq.com/uk/pricing) and [Powered Now pricing](https://www.powerednow.com/pricing). This confirms available alternatives, not that users are dissatisfied or that a separate Calderform product is wanted.
- Tax record preparation is a recognisable workflow, but [FreeAgent](https://www.freeagent.com/pricing/), [Coconut](https://www.getcoconut.com/pricing/) and [QuickFile](https://www.quickfile.co.uk/home/pricing) already provide low-cost or free bookkeeping alternatives. The potential accountant hand-off gap remains unproven.
- Parcel evidence requirements are real, but official [Royal Mail proof-of-postage guidance](https://help.parcel.royalmail.com/hc/en-gb/articles/360000577953-Generating-proof-of-postage-documents) and [eBay seller-protection policy](https://www.ebay.co.uk/help/policies/selling-policies/payment-dispute-seller-protections?id=5293) show that a seller-created log cannot replace carrier/marketplace evidence or guarantee an outcome.

#### Revised portfolio order

1. **Free Job Pricing Calculator:** retain as the only public product and the entry point.
2. **Job review workbook — proposed first paid experiment:** a narrow, one-off downloadable tool to compare estimated and actual labour/costs, explain variances, flag missing inputs and help adjust the next estimate. It must be materially easier to use than the free alternatives to justify payment. It is not yet built, priced, approved or available.
3. **JobDesk:** remain private HOLD. Do not restart or expand software development to chase a feature category already served by free spreadsheets and established suites. Reconsider only if paid use of the narrow review workflow shows repeat demand that a workbook cannot serve.
4. **TaxDesk:** discovery-only. Do not build tax filing, MTD submission or tax-advice functionality. A record-index / accountant hand-off concept may be reconsidered later, but only after the first offer decision.
5. **ParcelDesk:** discovery-only. Do not build labels, tracking aggregation or integrations. Evidence organisation alone has not shown a sufficiently strong paid gap.

#### Proposed smallest paid offer (not approved)

**Working name:** Job Review Workbook.

**Buyer hypothesis:** UK owner-operators who quote fixed-price service jobs and want to compare what they expected to spend with what the job actually consumed.

**Single outcome:** make one completed job easier to review and use that learning to improve the next estimate.

**Minimum scope:**
- One supported workbook format, with a clear instruction sheet.
- Fictional worked example and editable blank template.
- Planned vs actual labour, materials, travel and other costs.
- Variance shown in pounds and percentage, with clear signs and plain-language interpretation.
- Separate treatment of owner labour and other costs; explicit warning against double-counting.
- Missing-input checks and a short next-quote adjustment section.
- Printable one-page job review.
- No customer database, scheduling, invoicing, tax calculations, bank imports, cloud account, integrations or customisation.

**Price hypothesis:** £15 one-off for a finished downloadable workbook. This is a test price only, not willingness-to-pay evidence. Free alternatives exist, so the offer must demonstrate a materially clearer review process. Do not publish or charge without owner approval and completion of the consumer digital-content, privacy, support, payment and tax checks.

#### 90-day transaction experiment — proposed gates

**Days 1–15 — constrain and verify**
- Limit preparation to two founder-days, excluding necessary checkout/legal setup.
- Build and test only the workbook scope above using synthetic data.
- Test zero hours, zero/negative profit, missing costs, unusually high contingency, owner labour, rounding, VAT-basis consistency and double-counting.
- Calculate contribution after actual payment fees, applicable taxes, refunds and realistic support time.
- Stop if the workbook cannot be made clearly more useful than the free substitutes within the time cap.

**Days 16–45 — offer only if approved**
- Place one owner-approved offer beside the existing calculator or in one relevant marketplace.
- No interviews, cold outreach, participant recruitment or paid advertising at this stage.
- Measure only the minimum needed: relevant offer-page visits, completed payments, refunds and support minutes. Do not add invasive tracking or collect customer job records.
- Exclude founder/friend purchases from commercial evidence.

**Days 46–90 — decide**
- Initial continuation gate: five independent paying buyers, positive variable contribution, no recurring calculation defect and no dependence on excluded custom services.
- Expansion gate: ten independent paying buyers by day 90, no more than one refund and average support of 15 minutes or less per buyer.
- These are small learning gates, not market benchmarks or proof of a sustainable business.
- If two genuine offer attempts to comparable traffic fail, stop or narrow the offer. If fewer than 100 relevant offer-page visits occur, classify the outcome as distribution-inconclusive, not proof of no demand.
- Do not start TaxDesk or ParcelDesk paid tests in parallel.

#### What this research does not prove

It does not establish Calderform traffic, conversion, willingness to pay, addressable market, acquisition cost, repeat use, buyer satisfaction or profitability. Competitor feature pages are vendor claims; app reviews and forum posts are self-selected anecdotes; official rules establish constraints rather than product demand. No product-market fit is claimed.

**Owner approval required before:** creating a public offer page, publishing a price, enabling checkout, selling or distributing a paid download. Until approval, this remains an internal commercial recommendation. JobDesk remains private HOLD; no PRs merged and no production deployment or public posting.


### Red-team correction — workbook offer paused, 11 December 2026

A direct extraction of the competitor pages changed the recommendation above. The free alternatives are not merely generic spreadsheets:

- [Joqiva's free workbook](https://www.joqiva.co.uk/resources/job-costing-spreadsheet) already includes four sheets, up to 50 cost items, labour/materials/subcontractor/other/overhead costs, markup and margin pricing, a completed example, plan-versus-actual review, and an online calculator with PDF/Excel export.
- [SoloDesks' free workbook](https://solodesks.com/templates/job-costing-spreadsheet) already includes planned-versus-actual job costing, owner time at a target hourly rate, overhead allocation, variance/surplus interpretation, and guidance for adjusting the next quote.

These overlap almost completely with the proposed Calderform Job Review Workbook. The current proposal has no demonstrated differentiation. A £15 price hypothesis is therefore not a sound basis for building or selling it.

**Updated decision: do not build, publish, price or sell the Job Review Workbook at this stage.** The earlier two-founder-day experiment is paused, not authorised. Keep the existing calculator as the only public product; keep JobDesk private HOLD; keep TaxDesk and ParcelDesk discovery-only.

The next commercial task is to identify a distinct, recurring problem that is not already adequately served by free templates or established suites, using public evidence and genuine inbound signals only. If no defensible gap emerges, do not force a paid product into the portfolio. This is a deliberate no-build decision, not a claim that demand is absent.


### Second-pass opportunity search — no-build decision — 11 December 2026

A second public-source research pass reviewed four adjacent workflow candidates: gardener waste-transfer records, domestic-trade scope-change approval, cleaning/property-maintenance photo handover packs, and sole-trader promised-payment follow-up logs.

**None clears the commercial bar.** Each has credible examples of operational friction, but each also has free/manual alternatives or established paid tools, and no evidence establishes a distinct small digital product that Calderform could deliver with low support burden and a defensible reason to pay.

Key examples:
- Gardener waste-transfer records: practitioner discussions describe repeated ticket/form friction, but the official free waste-transfer-note template, invoice route and free QWTN generator exist; QWTN Solo, DayDone and WTNcloud offer saved records, repeat arrangements or offline features. Compliance interpretation and future digital-waste tracking create disproportionate maintenance risk. Sources: [GOV.UK waste transfer notes](https://www.gov.uk/dispose-business-commercial-waste/waste-transfer-notes), [official template](https://www.gov.uk/government/publications/duty-of-care-waste-transfer-note-template), [QWTN pricing](https://www.qwtn.co.uk/pricing).
- Scope-change approval: written/email agreement and generic forms are free substitutes; Jotform and specialist variation tools already cover configurable approval workflows. A defensible hosted approval/audit trail would raise legal expectations and support burden. Sources: [Brighton & Hove Trading Standards](https://www.brighton-hove.gov.uk/business-and-trade/trading-standards/get-advice-if-youre-thinking-having-work-done-home), [Jotform pricing](https://www.jotform.com/pricing/).
- Photo handover packs: CompanyCam and SiteCam already offer photo/report products, including a free SiteCam tier; a local photo-to-PDF tool would inherit device, storage, orientation and privacy support issues. Sources: [SiteCam pricing](https://sitecam.io/pricing/), [CompanyCam UK offer](https://companycam.com/get-started-uk).
- Promised-payment follow-up: late payment is a real business issue, but email/calendar/spreadsheets and bundled accounting tools are strong substitutes; automated chasing is already served by specialist products. Sources: [DBT late-payments research](https://www.gov.uk/government/publications/late-payments-research-impact-on-the-uk-economy), [FreeAgent pricing](https://www.freeagent.com/pricing/), [Chaser pricing](https://www.chaserhq.com/chaser-pricing).

**Decision: no paid product build is justified by current public evidence.** This supersedes the earlier Job Review Workbook hypothesis and all prior suggestions to spend two founder-days preparing it. Do not build, price, publish, pre-sell or enable checkout for the workbook or these four alternatives.

Reopen a candidate only when all three conditions are supported: (1) repeated independent accounts from the specific UK buyer segment describing the same recurring task and why the named free substitute fails; (2) evidence of a workaround cost or actual purchase for substantially that narrow task; and (3) a small product that fixes the failure without hosted sensitive records, continuing legal interpretation or high support burden.

The portfolio stays: free calculator public; JobDesk private HOLD; TaxDesk and ParcelDesk discovery-only. If no defensible gap emerges, keep the portfolio small. This is a deliberate no-build decision, not proof that no market exists.

### Third-pass UK trade-software screening — 14 December 2026

**Question:** does a narrow, trade-specific quoting tool offer a defensible opening for Calderform, despite the crowded general job-management market?

**Evidence reviewed**
- A UK flooring contractor publicly described using Excel for quotes and questioned whether a narrow quoting app at around £12/month would be useful. This is one self-selected Reddit post and a hypothetical price question, not a purchase commitment or evidence of repeated demand: https://www.reddit.com/r/Flooring/comments/1rg4a8r/solo_floor_fitters_what_are_you_using_for_quotes/
- Flooring-specific products already target this exact workflow. PlanIt Flooring advertises room mapping, roll/cut optimisation, branded quotes, CRM, scheduling and profit checks, with its Estimating plan listed at £39 per user/month including VAT: https://planitflooring.com/pricing/
- QuoteFloor advertises material-specific calculations for carpet and sheet vinyl by roll, LVT/laminate/wood by pack, pattern waste, stairs and preparation, at £49.99/month: https://www.quotefloor.co.uk/flooring-estimating-software
- Squaro targets UK contractors pricing from drawings, with plans listed from £49/month: https://squaroai.com/uk
- Other current search results include Esti-Mate, Traddie, ExtraflowDoc and Trade2Base, each describing flooring-specific estimates, quotes or job workflows. Their feature and testimonial claims are vendor-supplied and have not been independently verified: https://www.esti-mateapp.co.uk/ ; https://www.gettraddie.com/for-flooring-fitters ; https://www.extraflowdoc.com/en-gb/estimating-software/flooring ; https://www.trade2base.co.uk/floor-layers
- Broader UK trade-software comparisons list established alternatives such as Tradify and ServiceM8, with materially different pricing bases (per user versus job volume). Treat third-party comparison prices as dated snapshots and verify vendor pages before any future pricing decision: https://softwarefortradespeople.com/field-service-management-software/

**Assessment**
1. The flooring post identifies a real-sounding workaround (Excel) but does not establish frequency, severity, buyer count or willingness to pay.
2. The competitive scan shows that room measurement, material-specific waste/pack/roll calculations, quoting, job tracking and margin checks are already addressed by specialist products.
3. A Calderform generic trade quote tool would be weaker; a flooring-specific version would enter a specialised category with established vendors and significant domain-specific calculation/support requirements.
4. A £12/month idea appearing in a Reddit question is not validated pricing. Do not use it in a business case.

**Decision: no flooring estimator build.** Do not expand the Job Pricing Calculator into a flooring-specific product or create another quoting app based on this evidence. Keep the calculator generic and free. JobDesk remains private HOLD; TaxDesk and ParcelDesk remain discovery-only.

**Reopen condition:** only reconsider a trade-specific quote product if repeated independent public evidence identifies a narrowly defined trade/workflow gap that the named specialist products do not cover, and there is evidence of a practical workaround cost or genuine unsolicited paid-product enquiry. Do not recruit interviewees or conduct cold outreach. Desk research alone does not prove demand.

**Evidence quality:** vendor pages establish what vendors claim to offer and their published prices; they do not establish customer satisfaction or market share. The Reddit post is a single anecdote. No Calderform sales, traffic, conversion or customer demand data was available in this review.


### Fourth-pass competitor review — customer trust and exit friction — 14 December 2026

**Purpose:** identify whether public complaints about incumbent trade/business software reveal a narrow Calderform product opportunity or, more usefully, standards Calderform should follow when it eventually charges customers. This is public desk research only. No interviews, cold outreach or Calderform customer evidence is implied.

#### Evidence reviewed

- **Electricians Forums, July–August 2022:** a sole trader compared job-management systems and described difficult initial data entry, time-consuming setup, limited quote/invoice customisation, vendor branding on outgoing documents, integration/export concerns, and losing access after cancelling a prepaid month. Another participant described using a free combination of FreeAgent, Trello and a calendar instead of paying for a suite. This is one historical discussion with multiple participants, not a representative survey: https://www.electriciansforums.net/threads/anybody-using-job-management-software.202705/page-2 and https://www.electriciansforums.net/threads/anybody-using-job-management-software.202705/page-3.
- **UK Plumbers Forums, June 2024:** a small plumbing business described software that felt slow and complicated, glitched, worked poorly offline and integrated weakly with other tools. The same discussion raised 12-month commitment and a £2,000 setup fee as barriers. This is one business's account, not a category-wide finding: https://ukplumbersforums.co.uk/threads/crm-software-your-opinions-on-the-best-few-brands-please.133042/.
- **Capterra — Powered Now, review dated 12 June 2019:** one director said the product worked well for quoting, invoicing and job records but wanted to record actual costs against an estimate and see profit/loss after completing a job. This is a directly relevant feature request, but it is old, individual and does not establish that current products still lack the capability: https://www.capterra.com/p/148383/Powered-Now/reviews/?page=2.
- **Capterra — ServiceM8, review dated 9 October 2025:** one electrical contractor described a dispute about a changed add-on price after paying a partner to migrate and configure data, alongside dissatisfaction with customer support. Capterra's page reports a 4.5/5 overall rating from 312 reviews, so this complaint must not be presented as the typical customer experience: https://www.capterra.com/p/110711/ServiceM8/reviews/?page=2.
- **Trustpilot — Powered Now, current page reviewed 14 December 2026:** 4.7/5 from 574 reviews, with 78 reviews in the last 12 months and 86% five-star / 5% one-star. Recent positive reviews praise onboarding, support and day-to-day usability. The page also contains selected low-rated complaints about price increases, renewals and access to records after cancellation; Trustpilot states it does not fact-check individual review claims. This is counter-evidence against portraying incumbent software as broadly poor: https://www.trustpilot.com/review/powerednow.com.
- **Trustpilot — QuickBooks UK, current page reviewed 14 December 2026:** the page reports 3.6/5 from 17,019 reviews. Recent individual sole-trader reviews dated 11–13 December 2026 describe a more complicated product transition, difficulty with support and concerns about access to records after cancellation. Trustpilot says it does not fact-check review claims; these are individual experiences, not proof of a universal product defect: https://www.trustpilot.com/review/quickbooks.intuit.com.

#### What the evidence actually supports

1. **Switching and setup costs are real decision factors.** Data migration, template configuration and learning a new system can be more work than the subscription price suggests.
2. **Data access and portability are trust issues.** Practitioners explicitly raise export, backup and post-cancellation access. A product that stores business records should make export and recovery clear before the customer depends on it.
3. **Pricing and cancellation clarity matter.** Some users report surprise renewals, price changes or inflexible terms. These reports are not evidence that all competitors behave this way; they are a reason for Calderform to avoid ambiguity in its own future commercial terms.
4. **Simplicity is contextual.** A full-featured system can be valuable to one operator and burdensome to another. Do not equate a long feature list with customer value.
5. **Estimate-to-actual job costing remains a plausible workflow gap, but not a validated product opportunity.** One older Powered Now review asked for it; that is not enough to claim a widespread unmet need. Current products and free workbooks may already address it.

#### Calderform operating standard — adopt internally now

These are product and commercial principles, not public promises about current functionality:

- Show the full price, billing frequency, renewal basis and cancellation terms before purchase.
- Do not use hidden setup charges, forced annual commitments or misleading introductory pricing.
- For any future recurring service, make cancellation straightforward and state exactly what happens to paid access and customer records.
- For any product that stores user-created business data, provide a tested export/backup path and explain what remains accessible after cancellation. Never imply cloud backup or recovery if it does not exist.
- Keep onboarding proportionate to the product's scope. Do not require lengthy migration or configuration for a small single-purpose tool.
- Provide a working support route and publish a response target only after a real checking routine is agreed and can be met.
- Keep customer data collection to the minimum needed for the service. Do not collect job records simply to create analytics.
- Make no public trust, security, export, cancellation or support promise until the implemented behaviour and operating process have been verified.

#### Portfolio decision

**No new product is approved by this research.** The complaints are useful design constraints, not evidence for a standalone data-export, cancellation or support product.

- Free Job Pricing Calculator remains the only public product.
- JobDesk remains private HOLD. Its local-first approach and CSV/JSON backup work should be tested for reliability, but do not expand scope or claim it solves the wider job-management category.
- TaxDesk and ParcelDesk remain discovery-only.
- Do not build a new CRM, data portability utility, complaints tracker or subscription-management product from these anecdotes.
- Do not publish a price or enable checkout until a distinct paid outcome has stronger evidence and the legal/support gates are complete.

**Evidence limitation:** this review is self-selected public material from forums and review platforms, with dates ranging from 2019 to December 2026. Vendor pages and review-platform aggregates have their own limitations. It does not establish market size, complaint prevalence, Calderform demand, willingness to pay or product-market fit.

### Fifth-pass job-costing substitute review — 14 December 2026

**Question:** does the current JobDesk estimate-to-actual workflow solve a sufficiently distinct problem when compared with free UK job-costing templates and current trade software?

**Newly reviewed public alternatives**

- **OpenSheets — free UK job-costing template:** advertises Excel and PDF downloads without sign-up. Its job tracker records quoted value, actual labour, materials and other costs, calculates total cost, gross profit and margin, and includes job status and invoiced tracking. Its guidance also explains comparing quoted and actual costs across similar jobs. Source: https://opensheets.co.uk/templates/job-costing-template-uk/
- **Aligned.tax — free UK job-costing template:** advertises an Excel/Google Sheets tracker for up to 15 jobs, with quoted value, labour, materials and other costs, total cost, gross profit, margin, status and an invoiced flag. The page says the Excel download is free but requires an email address; a Google Sheets copy is also offered. Source: https://aligned.tax/templates/job-costing-template-uk
- **SME System — UK quote-to-job software:** the vendor advertises estimated profit before quoting, conversion of accepted quotes into jobs, actual labour/material/other cost logging, quoted-versus-recorded cost variance, cost-category reporting and a catalogue. Its page lists £23/month and describes early customer onboarding. It also says invoicing is not yet available and that users should retain their existing invoicing/accounting process. This is vendor-supplied product and pricing information, not independent evidence of adoption, satisfaction or sales. Source: https://smesystem.co.uk/
- **NorthOps Trades Business Toolkit — Excel workbook:** the vendor advertises a connected quote/job/cost/invoice/payment/profit workbook, with actual costs and earned-per-hour review. The page lists a £59 founding price for the first 10 buyers and £99 thereafter, plus a £249 setup service. Importantly, the page explicitly says checkout is not connected yet, so these are advertised prices and not evidence of completed transactions. It requires desktop Excel 2016+ and does not support Google Sheets, Apple Numbers or phone Excel. Source: https://northops.co.uk/toolkit/

**Direct comparison with JobDesk v0.10**

- JobDesk stores estimated labour, materials, travel/other costs, contingency and target margin, then records actual revenue and a single total actual-cost figure.
- JobDesk does not currently split actual costs into labour, materials and other categories; it does not record actual hours, supplier/material usage or per-category variance.
- OpenSheets and Aligned.tax already provide category-level actual-cost tracking and job-level gross profit/margin for free.
- SME System and NorthOps advertise broader workflows that connect estimates/quotes to actual job costs; both are materially broader than JobDesk.
- JobDesk's browser-local storage and manual backup are not a clear advantage over a spreadsheet the operator already controls. They create their own recovery burden and must not be presented as superior without evidence.

**Red-team conclusion**

The earlier estimate-to-actual hypothesis is not a defensible paid-product position by itself. Free templates already cover the basic comparison, and paid competitors advertise richer end-to-end workflows. JobDesk's present actuals model is narrower than several free substitutes, not a differentiated improvement.

**Decision: maintain JobDesk private HOLD and do not expand its scope to catch up feature-for-feature.** Do not price, pre-sell, publish or enable checkout for JobDesk. Do not build a new standalone job-costing workbook or clone the listed alternatives. The correct next step is not more feature development: it is to keep the prototype safe, finish its data-loss/accessibility QA when the local browser environment is stable, and wait for a distinct recurring problem to appear through genuine inbound evidence or stronger independent public evidence.

**Evidence quality and limitations**
- OpenSheets, Aligned.tax, SME System and NorthOps pages establish what each provider currently advertises; they do not independently establish usage, customer satisfaction, revenue or market share.
- NorthOps explicitly says checkout is not connected yet; the displayed prices are not proof of sales.
- SME System describes itself as onboarding early customers, but the page does not provide independently verified customer counts or outcomes.
- The two free template pages provide a concrete substitute that a sole trader can use without buying JobDesk. Aligned.tax's Excel route asks for an email address; OpenSheets says no sign-up is required.
- No customer interviews, cold outreach, Calderform sales data or willingness-to-pay evidence were used. No product-market fit or market-size claim is made.

**Portfolio effect:** free Job Pricing Calculator remains the only public product; JobDesk remains private HOLD; TaxDesk and ParcelDesk remain discovery-only. No production changes, public claims, PR merges or deployments are authorised by this research.
