# JobDesk Job Reality Review — Customer Validation Protocol v0.1
**Date:** 29 November 2026  
**Status:** Internal research protocol; not a release specification  
**Decision owner:** Calderform

## 1. Purpose

Test whether independent service operators have a recurring, valuable problem after a job is completed: the quoted amount looked profitable, but actual time and costs produced a different result. Determine whether JobDesk can help them understand that difference and improve the next estimate.

This protocol tests a problem and workflow. It does not assume that customers want a new dashboard, accounting system or standalone product.

## 2. Hypothesis to test

For some solo service operators, a lightweight record linking an original estimate to actual time and costs may make underpriced work visible and improve future pricing decisions.

**Not yet established:** frequency of the problem, willingness to record actuals, usefulness of variance explanations, willingness to pay, or whether existing spreadsheets/accounting tools already solve it adequately.

## 3. Target participants

Recruit voluntarily from one narrow segment at a time. Initial candidate: independent domestic cleaners or mobile detailers. Do not combine results across segments without labelling them.

A suitable participant:
- personally prices or quotes at least some jobs;
- has completed several paid jobs recently;
- can describe how they currently record time and costs;
- is not asked to disclose customer identities, invoices, bank statements or confidential business records.

Aim for five completed sessions before making a segment-level decision. Five is an exploratory sample, not statistical proof.

## 4. Session rules

- 20–25 minutes, with explicit permission before taking notes or recording.
- Use fictional names, addresses, job values and costs.
- Do not ask for passwords, customer data, tax records or account access.
- Do not promise product features, savings or future availability.
- Do not steer participants toward positive answers.
- Do not count a compliment, click or hypothetical “yes” as purchase intent.
- If a participant has no relevant problem, record that result rather than trying to persuade them.

## 5. Interview sequence

### A. Understand current behaviour (5 minutes)

Ask, in order:
1. “Talk me through how you decide what to charge for a typical job.”
2. “After the job is finished, what do you record, if anything?”
3. “Tell me about the last time a job took longer or cost more than you expected.”
4. “How did you notice, and what did you do differently afterwards?”
5. “What do you currently use for quotes, job records and bookkeeping?”

Probe for a specific recent example. Avoid asking “Would this tool be useful?” before understanding the current workaround.

### B. Observe a realistic task (8–10 minutes)

Give the participant this fictional job:

| Item | Example |
|---|---:|
| Quoted price | £120.00 |
| Estimated total time | 3.0 hours |
| Actual total time | 4.0 hours |
| Materials | £14.00 |
| Travel | £6.00 |
| Other direct costs | £0.00 |

Ask them to explain:
- whether the job went as expected;
- what information they would need to judge its result;
- what they would change before quoting a similar job.

Do not teach the intended answer first. Observe where they hesitate, what they calculate unaided and which missing inputs they identify.

### C. Test the proposed review concept (5 minutes)

Show a paper/wireframe concept only, not a claim that the current JobDesk build already includes a polished review screen.

The concept should answer four questions:
1. What did I quote?
2. What actually happened to time and direct costs?
3. What is the difference between estimate and actual?
4. What should I consider changing next time?

Ask:
- “What is unclear or missing?”
- “Which part would you use again?”
- “What would make you stop using this?”
- “How do you handle this today, and why is that better or worse?”

### D. Test commitment (2–3 minutes)

Ask for a concrete next step, not a hypothetical purchase:
- Would they voluntarily test a working prototype using fictional or self-entered non-customer data?
- Would they spend 10 minutes entering actuals for one completed job?
- What would they need to see before paying a one-off £9.99 for JobDesk?

Record the exact condition. Do not treat interest in a free test as willingness to pay.

## 6. Observation scorecard

Score each item 0–2: 0 = absent/failed, 1 = partial/with help, 2 = clear/independent.

| Measure | 0 | 1 | 2 |
|---|---|---|---|
| Recognises estimate-vs-actual problem | No relevant problem | Understands after prompting | Describes recent example unaided |
| Has a current workaround | None / not needed | Informal or inconsistent | Repeatable process |
| Completes fictional review | Cannot interpret | Completes with help | Explains result independently |
| Identifies a useful next action | None | Vague | Specific pricing/process change |
| Willingness to enter actuals | Refuses / no reason | Maybe, with friction | Agrees to a defined low-effort test |
| Existing tools insufficient | Existing tool already solves it | Some gaps | Clear recurring unmet need |

Keep the six scores separate. Do not turn them into a misleading “product-market fit score”.

Also record:
- segment and participant code (P01–P05);
- date and session duration;
- current tools/workaround;
- exact recent pain example;
- participant's own words (short notes, no identifying details);
- task errors, hesitations and questions;
- strongest objection;
- agreed next action, if any.

## 7. Decision gates

After five completed sessions in one segment:

**Continue discovery** if at least three participants independently describe a recent recurring estimate/actual problem, at least two demonstrate an inadequate workaround, and at least two agree to test a working workflow.

**Redesign the concept** if the problem is real but participants mainly need a different output (for example, simpler time capture or a repeat-job comparison) rather than a variance dashboard.

**Stop or park** if fewer than three describe the problem without prompting, existing tools already solve it adequately, or participants consistently refuse the data-entry burden.

These are exploratory internal thresholds, not claims of statistical significance.

A standalone product requires a separate decision. First test whether the workflow belongs inside JobDesk. Do not split it into a new paid product merely to create another SKU.

## 8. Product boundary and safety

The concept is an operational review aid, not accounting, tax, payroll, legal or profitability assurance software. Any profit/margin language must define included costs and exclusions. Do not imply that direct-cost variance equals net profit.

Potential minimum data model for a later prototype:
- job reference chosen by the operator;
- original quoted amount;
- estimated time and direct-cost categories;
- actual time and direct-cost categories;
- variance amounts and clear calculation definitions;
- optional private note and next-quote adjustment note.

Do not collect customer names, addresses or other personal data unless a separately reviewed requirement makes it necessary. Default to local processing and user-controlled export where technically appropriate.

## 9. Current readiness and next actions

- JobDesk v0.10 remains **HOLD** pending real-browser storage, restart, rendering, CSV, JSON restore, print, multi-tab and device/accessibility testing.
- This protocol does not authorise changes to the current JobDesk release candidate.
- No participant recruitment, interviews or external outreach have been performed by creating this document.
- Next internal step: create a neutral, non-promotional paper prototype and blank scorecard; then seek owner approval before any recruitment or outreach.
- Do not publish this protocol or describe the concept as a shipped feature.

## 10. Evidence discipline

For every session, distinguish:
- **Observed:** what the participant actually did.
- **Reported:** what they said they do.
- **Hypothetical:** what they think they might do.
- **Committed:** a specific agreed action.
- **Commercial evidence:** actual purchase or paid pilot, not a stated intention.

A conclusion must state sample size, segment, method and limitations. Never generalise five exploratory sessions to all UK small businesses.


## 11. Additional neutral probes from public operator discussions

Use these only when relevant to the participant's own workflow:
- “Which costs do you include in a quote every time, and which do you sometimes miss?”
- “How do you account for travel and unpaid preparation or administration time?”
- “When a job takes longer than expected, how do you decide whether to absorb it, charge more, or change the scope?”
- “Do you compare actual time and costs with your original estimate? Show me how, using fictional or anonymised examples.”
- “What do you already have in a spreadsheet or app that you would not want to give up?”
- “Would recording actuals after a job be worth the effort? What is the maximum effort you would tolerate?”

Do not assume these issues apply to every participant. Record “not relevant” where appropriate.
