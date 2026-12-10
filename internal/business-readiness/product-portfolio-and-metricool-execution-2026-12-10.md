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
- The connected Metricool brand currently returned is labelled `um41r_p4t3l_213` and contains Instagram, Facebook, LinkedIn personal profile, TikTok and YouTube connections. This does not establish that it is a Calderform-owned brand. Do not publish, schedule or edit posts to it until account ownership and intended brand are confirmed.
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
