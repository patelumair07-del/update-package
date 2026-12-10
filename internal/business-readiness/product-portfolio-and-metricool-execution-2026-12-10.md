## Calderform product and go-to-market execution

Owner priority from 10 December 2026: actively progress JobDesk, TaxDesk, ParcelDesk and the wider product portfolio while completing business readiness and validating demand.

### Product order
1. **JobDesk — first priority.** Keep the existing prototype private. Run focused usability and workflow tests with independent operators; harden core job records, estimates, actual-cost tracking, backups/exports and scope-change records. No sales or customer access until explicitly approved.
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

### Customer validation
- Complete at least five discovery interviews across two or more service-business segments.
- Observe at least three real workflows.
- Test the free calculator with three people.
- Record problem frequency, current workaround, time/cost impact, urgency, existing alternatives and willingness to pay.
- Do not approve a new paid build unless multiple independent operators describe the same meaningful recurring problem.

### Website and business readiness
- Obtain an authenticated Netlify Deploy Preview URL and build log; do not guess preview URLs.
- Verify canonical/OG metadata, robots.txt and sitemap.xml in the preview, then mobile/desktop/keyboard/print acceptance.
- Resolve GitHub Actions runner failure from runner/account diagnostics rather than blind reruns.
- Confirm actual operator identity, business contact address, monitored support mailbox, hosting/log retention, ICO fee self-assessment and final legal review.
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
A product moves from concept to build only after customer evidence. A product moves from private test to public launch only after product QA, support/legal readiness, a tested website path and explicit owner approval. Marketing posts remain drafts until separately approved for publication.


### Product research findings — 10 December 2026

**TaxDesk — opportunity and risk**
- HMRC says Making Tax Digital for Income Tax began from 6 April 2026 for qualifying income over £50,000; the threshold reduces to over £30,000 from 6 April 2027 and over £20,000 from 6 April 2028. Qualifying income is gross self-employment and property income, not profit. Sources: [HMRC software guidance](https://www.gov.uk/guidance/choose-the-right-software-for-making-tax-digital-for-income-tax), [HMRC first-use timetable](https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-income-tax-for-the-first-time).
- Compatible MTD software must create/store/correct digital records, send quarterly updates and support the annual tax return. HMRC has a software finder listing recognised products; a generic calculator or CSV export must not be marketed as MTD-compatible. Source: [HMRC software finder](https://www.gov.uk/guidance/find-software-that-works-with-making-tax-digital-for-income-tax).
- Strategic recommendation: do **not** begin by building an HMRC submission product. Explore a narrow tax-record preparation/organisation workflow for a defined UK sole-trader segment, with transparent exports and no tax advice, tax-return filing or MTD compatibility claims. Before any MTD route, assess API/recognition requirements, digital-link rules, security, retention, support and specialist tax review.

**ParcelDesk — opportunity and competition**
- Ofcom's 2025/26 SME research reports that, among surveyed Royal Mail business users, 93% considered delivery to the recipient's door important, 92% proof of receipt/delivery, 91% proof of postage/dispatch, 90% tracking, 89% consistent UK pricing, 88% on-time guarantees and 84% low cost. Source: [Ofcom SME Postal Users Survey 2025/26](https://www.ofcom.org.uk/siteassets/resources/documents/postal-services/monitoring-reports/2025-26/post-monitoring-report-2026-sme-business-research-report.pdf).
- There are already established carrier portals and multi-carrier products. Royal Mail itself offers Click & Drop and third-party integrations; market listings include Sendcloud, Shiptheory, Veeqo and Linnworks. Sources: [Royal Mail shipping solutions](https://www.royalmail.com/business/parcels/shipping-solutions), [Royal Mail partners](https://www.royalmail.com/business/parcels/shipping-solutions/third-party-partners).
- Strategic recommendation: avoid building another label-buying/carrier-aggregation platform as the first version. Investigate whether a narrow dispatch register, proof-of-postage archive, delivery-exception follow-up or returns tracker solves a gap for small sellers who do not need a full order-management suite. Do not select one until interviews confirm a recurring workflow and willingness to pay.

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

**Revised JobDesk validation hypothesis**
1. Test whether a narrow operator segment needs a lightweight **estimate-to-actual review** after completing work, without needing a full CRM, diary, customer database or invoicing suite.
2. Ask operators to show the last completed job where estimated costs differed from actual costs. Capture how they reconstructed labour, materials, travel, consumables and revenue, and what decision changed as a result.
3. Test whether the existing one-total actual-cost field is too coarse. Do not add itemised expenses, receipt capture, time tracking or price books until observed workflows show which input is essential.
4. Compare the current local-first prototype with the operator's existing spreadsheet/paper and the product they already pay for. A feature gap matters only if it causes a recurring, costly workaround.
5. If interviewees already solve the problem adequately in spreadsheets or existing suites, stop or reposition JobDesk rather than adding more features.

**Validation questions for the five-interview gate**
- Show me the last job you quoted and completed. Where did the actual figures come from?
- What did you expect to spend, what did you actually spend, and how do you know?
- When did you last discover a job had taken longer or cost more than expected?
- What do you do with that information on the next similar job?
- Which tools or paper records already hold these figures? What do you dislike enough to change?
- Would a standalone review tool fit your workflow, or would it create another place to enter the same information?

**Evidence limitations**
Forum posts are self-selected and anecdotal; the 2026 DIYnot thread includes self-promotional replies. Official competitor pages describe vendor-claimed features, not independent product testing. No market size, conversion rate, willingness-to-pay figure or product-market fit is established. The next valid evidence must come from actual operator interviews and observed workflows.
