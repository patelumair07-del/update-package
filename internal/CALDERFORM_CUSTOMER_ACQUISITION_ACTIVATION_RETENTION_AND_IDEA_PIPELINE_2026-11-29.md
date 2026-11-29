# Calderform — Customer Acquisition, Activation & Retention Operating System
**Prepared:** 29 November 2026  
**Status:** Internal operating plan; no production changes or outreach authorised  
**Business:** Calderform, UK sole trader  
**Purpose:** Turn the current product portfolio into a measurable customer journey rather than a collection of isolated tools.

## 1. Commercial diagnosis

Calderform's immediate constraint is not a shortage of product ideas. It is a shortage of verified evidence across four linked questions:

1. Can a target customer discover the free calculator?
2. Can they understand and complete its main task without help?
3. Does that experience create a reason to trust and try a paid product?
4. Does the paid product solve a recurring problem well enough that the customer uses it again or recommends it?

There is not yet evidence of a repeatable acquisition channel, confirmed paid-customer base, validated willingness to pay, or retention rate. The system below is designed to generate that evidence without paid advertising or premature public launch.

## 2. Pick one initial customer segment

**Working beachhead:** solo service operators who price individual jobs and do not want a full field-service platform.

Start with one primary segment for testing, rather than treating cleaners, mobile detailers and every trade as interchangeable. Cleaning operators are a reasonable first hypothesis because JobDesk's existing sample workflow is service-job oriented, but this is not a proven best segment.

Selection criteria:
- They price jobs frequently enough to experience the problem.
- Labour time and direct costs materially affect the price.
- They can describe their current process and show a non-sensitive example.
- They are not already satisfied with a full platform's costing workflow.
- They can make or influence a small software purchase.

Do not target everyone at once. If five interviews reveal materially different needs, split the segment and test each separately.

## 3. The customer journey

| Stage | Customer question | Calderform asset | Evidence to collect |
|---|---|---|---|
| Discovery | Can this help with a problem I recognise? | Free Job Pricing Calculator; short educational content | Qualified visits, source, search intent |
| First value | Can I get a sensible estimate quickly? | Calculator with clear input explanations and worked example | Task completion, time, errors, exits |
| Trust | Do I understand the calculation and data handling? | Plain-language methodology, limitations and privacy explanation | Questions, incorrect assumptions, trust objections |
| Consideration | Is there a reason to use a paid tool? | JobDesk walkthrough using fictional data | Demo completion, feature comprehension, objections |
| Purchase | Is the price and scope clear? | Existing Payhip listing only after release approval | Purchase conversion, refunds, payment issues |
| Activation | Can I get value from it immediately? | First-run guide, test-job workflow, backup setup | First saved job, successful reopen, first backup |
| Retention | Does it help me make better decisions repeatedly? | Estimate-to-actual review habit; periodic user-requested improvements | Repeat use, completed actuals, support burden |
| Advocacy | Would I recommend it? | Useful support and transparent update history | Voluntary referrals, reviews, testimonials with consent |

The funnel must not be considered healthy because page views rise. The key measure is whether an appropriate user completes a real task and returns to use the product.

## 4. Minimum measurement plan

Do not activate analytics or introduce new tracking until the existing privacy assessment and legal requirements are resolved. Start with manual, aggregate counts from sources that are already available and lawful to use.

Record these measures when evidence exists:

### Acquisition
- Number of relevant people reached through each channel.
- Visits to the calculator page, where reliable privacy-compliant counts are available.
- Referral/source category.
- Proportion of visitors who start the calculator task, if this can be measured without unapproved tracking.

### Activation
- Can the user complete an estimate without assistance?
- Time to first completed estimate.
- Number and type of input errors.
- Can they explain labour value, direct costs, contingency and margin correctly?
- For JobDesk after release approval: successful save, reopen and backup test.

### Retention and value
- Whether the user returns to use the tool for another job.
- Whether they record actuals after work is complete.
- Whether they can identify a useful estimate-versus-actual lesson.
- Whether the tool changes a decision or saves a concrete step.
- Whether they recommend it without prompting.

### Commercial health
- Product-page visits and completed purchases, when public sales are authorised.
- Purchase-to-activation rate.
- Refunds and reasons.
- Support requests per active customer.
- Repeat purchase or bundle uptake only where genuinely relevant.
- Customer-reported value and willingness to continue using the product.

**Do not invent targets before a baseline exists.** First establish a clean baseline from real use. Then set improvement targets from observed drop-off and customer feedback.

## 5. Low-cost acquisition experiments

Run one experiment at a time so the result is interpretable. No paid ads or mass unsolicited messages.

### Experiment A — educational calculator demonstration
- Audience: the chosen solo service-operator segment.
- Asset: a short worked example showing how labour, direct costs, contingency and margin affect a quote.
- Call to action: try the free calculator.
- Success evidence: a participant completes the task and can explain the result, not merely clicks.
- Risk: the content may attract general curiosity rather than actual operators.

### Experiment B — problem-led search content
Create one useful article for a specific query, such as “how to price a cleaning job when travel and materials vary”.
- Include a transparent worked example.
- Explain margin versus markup.
- State what the calculator does not include.
- Link to the calculator only after the article gives standalone value.
- Review search impressions/clicks only through approved, privacy-compliant tools.

### Experiment C — partner/peer feedback
Identify relevant local business groups, trade communities or independent advisers. First check group rules and ask permission before sharing anything. Offer a useful calculator demonstration or research conversation, not a disguised sales pitch.
- No scraping member lists.
- No automated direct messages.
- No claims of endorsement.
- Do not publish feedback or logos without permission.

### Experiment D — post-use feedback
After a person voluntarily tests a product, ask a short set of neutral questions:
- What task were you trying to complete?
- Where did you hesitate?
- What did you do next?
- What would you use instead?
- Would you use this on your next job?
Do not treat compliments as purchase intent.

## 6. Activation and retention design

### Free calculator
The user should reach a useful estimate with minimal friction. Improve explanations before adding more inputs. Explicitly distinguish:
- value of the operator's time;
- direct job costs;
- contingency;
- target margin on selling price;
- costs not included, such as overheads or tax unless the user has included them.

A clear result should explain the calculation rather than simply output a number. Keep the tool useful without requiring registration.

### JobDesk (after release gate)
First-use path:
1. Read the local-storage warning.
2. Run the temporary storage check.
3. Save a clearly labelled test job.
4. Close and reopen the same file in the same browser/profile.
5. Verify the saved job.
6. Create a JSON backup and test restoration.
7. Remove the test record.
8. Enter real records only after the checks pass.

First-value moment: the user successfully reopens a saved job and can record actual figures after completing it. A download or a page visit is not activation.

Retention loop:
**Estimate → Save → Complete job → Record actuals → Review variance → Adjust next estimate.**

Do not add reminders, cloud accounts or automatic messaging before there is evidence they are wanted and a privacy/security design is approved.

## 7. Support system

Create a simple support issue register with these categories:
- Calculation or pricing interpretation.
- Setup and browser compatibility.
- Saving and persistence.
- Backup and restore.
- CSV/export.
- Printing.
- Accessibility.
- Billing and purchase.
- Product limitation.
- Feature request.
- Data loss or suspected security issue.

For each issue record: date, product/version, browser/device where relevant, severity, reproducibility, customer impact, workaround, owner, resolution and whether a regression test was added.

Never ask customers to send customer records or sensitive business data. Ask for fictional reproductions, redacted screenshots or a concise description instead.

### Severity
- **Critical:** data loss, data corruption, security/privacy incident, or a calculation error likely to cause material harm. Stop release or suspend affected workflow.
- **High:** core workflow blocked for a supported environment.
- **Medium:** important task has a workaround or confusing behaviour.
- **Low:** cosmetic issue or minor improvement.

Support quality is part of the product. Do not promise response times until Calderform can consistently meet them.

## 8. New product ideas — ranked hypotheses, not build commitments

### Idea 1: Job Reality Review (strongest adjacent opportunity)
A guided end-of-job review that asks what was estimated, what was actually spent, what changed and what should be adjusted next time. This could become a JobDesk workflow or companion report, not necessarily a separate product.
- Why it may matter: turns saved records into a practical learning loop.
- Evidence needed: operators currently fail to review job outcomes; at least three of five describe a concrete example; two agree to test a prototype.
- Guardrail: avoid calling it accounting or complete net-profit analysis.

### Idea 2: Quote Change Log
A lightweight record of the original quote, requested change, added cost/time, customer approval status and revised total.
- Why it may matter: scope changes can erase margin and create disagreements.
- Evidence needed: trades/service operators demonstrate recurring variation disputes or manual message trails.
- Guardrail: not a legal contract, electronic-signature service or guarantee of enforceability.

### Idea 3: Repeat-Job Price Memory
A small library of anonymised job templates showing prior estimated and actual time/cost ranges, so an operator can start a repeat quote from evidence rather than memory.
- Why it may matter: repeat work is easier to estimate when past experience is accessible.
- Evidence needed: repeated job types and meaningful variance in current estimates.
- Guardrail: no automatic price recommendations until data quality and confidence are understood.

### Idea 4: Parcel Recovery Ledger
A seller-side log for postage cost, returns, lost/damaged parcels, claim evidence, refunds and replacement cost.
- Why it may matter: shipping platforms focus on dispatch; a seller may still reconcile the financial consequences manually.
- Evidence needed: five small sellers; three show the same recurring reconciliation gap; two demonstrate a current workaround and agree to test.
- Guardrail: no carrier API or automated claim submission in the first prototype.

### Idea 5: Sole-Trader Evidence Handover
A structured folder/index and checklist that helps a sole trader organise receipts, mileage notes, income evidence and accountant questions for a period.
- Why it may matter: reduces preparation friction without building another bookkeeping platform.
- Evidence needed: accountants and sole traders independently confirm that handover organisation is a recurring unsolved problem.
- Guardrail: not tax calculation, MTD software, tax filing or accounting advice.

### Idea 6: Home-Worker Admin Boundary
A private weekly planner for self-employed/home-based workers to separate client work, admin, breaks and personal commitments.
- Why it may matter: general productivity tools may be too broad or employer-centric.
- Evidence needed: identify one narrow recurring job-to-be-done that existing calendars/tasks do not solve.
- Guardrail: do not build employee surveillance, keystroke monitoring or employer productivity scoring.

### Idea 7: Microbusiness Handover Pack
A repeatable end-of-job pack: work completed, exclusions, customer-approved changes, outstanding actions and maintenance/revisit notes.
- Why it may matter: improves customer communication and reduces forgotten follow-up.
- Evidence needed: operators currently assemble this manually and customers value receiving it.
- Guardrail: no legal or safety certification claims.

**Idea rule:** no standalone build until the problem is independently evidenced. Prefer a small workflow inside an existing product when it solves the same customer job.

## 9. 30-day execution sequence

### Days 1–7: Remove uncertainty
- Resolve the approved real-browser access route for JobDesk without bypassing device policy.
- Complete calculator task-comprehension testing with fictional scenarios.
- Choose one primary customer segment.
- Prepare a concise research invitation and consent wording; do not send without approval.
- Verify current support/contact and privacy information before collecting any personal data.

### Days 8–14: Observe real workflows
- Complete five interviews in the chosen segment.
- Record current alternatives, frequency, consequence and workarounds.
- Run an uncoached calculator usability task.
- Reject or revise hypotheses that do not recur.

### Days 15–21: Improve the narrowest friction
- Fix only observed usability or reliability problems.
- Re-run regression and manual tests.
- Draft a focused demonstration using the verified build.
- Test the proposed Job Reality Review workflow on paper or a non-production prototype.

### Days 22–30: Decide commercially
- Assess the evidence scorecard.
- Decide whether JobDesk deserves continued release work, repositioning or a pause.
- Decide whether Job Reality Review belongs inside JobDesk.
- Run one permission-based acquisition experiment if the public/privacy gates allow it.
- Set the next month's targets from measured baseline, not arbitrary vanity numbers.

This sequence is a plan, not a claim that interviews, tests or publication have already happened.

## 10. Stop / continue rules

Continue a product only when:
- a specific user and recurring problem are clear;
- people demonstrate an existing workaround or cost;
- the proposed workflow is materially easier or more useful;
- the product can be supported safely within Calderform's capacity;
- at least two relevant users agree to test a working version.

Pause or stop when:
- the problem is rare or low consequence;
- a current tool already solves it adequately;
- users like the concept but will not use a prototype;
- the required compliance/support burden exceeds the value;
- the product duplicates another Calderform product without a clear reason.

## 11. Decisions and restrictions

- JobDesk remains HOLD until the exact release candidate passes real-browser tests.
- Keep the free calculator as a simple, trustworthy entry point; do not inflate it into a complicated suite.
- Treat Job Reality Review as the leading new product hypothesis, preferably as a JobDesk workflow.
- Keep TaxDesk and ParcelDesk in discovery, not production development.
- Do not activate analytics until the existing privacy/legal checklist is complete.
- No paid advertising, unsolicited bulk outreach, public sales activation, Payhip changes, banking changes or production deployment without explicit approval.
- Do not invent customer counts, conversion rates, testimonials, revenue or validation outcomes.

## 12. Definition of progress

A useful week should produce at least one of:
- a verified product defect fixed with regression evidence;
- a real customer workflow observed;
- a user completing a task with measured friction;
- a release blocker removed lawfully;
- a clear go/no-go decision based on evidence;
- a product asset made easier to understand and support.

More ideas, more pages and more features are not progress unless they improve customer outcomes or reduce business risk.
