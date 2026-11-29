# JobDesk — Job Reality Review Paper Prototype v0.1

**Date:** 29 November 2026  
**Status:** Internal customer-discovery material; not a shipped feature or approved build specification  
**Parent concept:** JobDesk estimate → job record → actual time/cost review → better next estimate  
**Purpose:** Test the workflow and data-entry burden before changing JobDesk.

## 1. Hypothesis

Some independent service operators want a simple way to compare what they quoted with the time and direct costs a job actually consumed, then carry one useful learning into the next similar quote.

This is not yet validated. The key risk is that operators may understand the result but refuse the extra work of recording actuals, or their existing spreadsheet/accounting workflow already handles it.

## 2. Design principles

- Start from a job the operator already quoted; do not ask them to create a second record.
- Make actual-time and direct-cost entry quick, optional fields clearly labelled, and missing values visible.
- Compare estimate and actual side by side.
- Separate facts from interpretations and suggestions.
- Never label a partial calculation “net profit”.
- Never imply the result includes tax, VAT, insurance, fixed overhead, depreciation, unpaid admin, owner drawings or every business cost unless those values are explicitly included.
- Do not collect customer names or addresses for the review.
- The paper prototype uses fictional figures only.

## 3. Paper flow

### Screen 1 — Select a completed job

**Heading:** Review a completed job

Prompt: Choose a job you have already priced and recorded.

For the paper test, use this fictional job:
- Reference: JOB-104
- Description: One-off domestic service visit
- Quoted amount: £120.00
- Estimated total time: 3 hours

Actions: Review this job | Not enough information

Research question: Does the operator expect this information to already exist, and what would they do if the original estimate is missing?

### Screen 2 — Record what actually happened

**Heading:** What happened on the job?

Fields:
- Actual on-job time (hours/minutes)
- Actual travel time (optional, separate from on-job time)
- Materials/products cost
- Travel/parking cost
- Other direct job costs
- Optional private note

Fictional test values:
- Actual on-job time: 4 hours
- Actual travel time: not supplied
- Materials: £14.00
- Travel/parking: £6.00
- Other direct costs: £0.00

Prompt: “Enter only what you know. Leave unknown values blank; do not treat blank as zero.”

Research questions:
- Which fields are easy to provide from memory?
- Which fields require looking something up?
- Would they record travel time separately?
- What is the smallest useful set of fields?

### Screen 3 — Compare estimate with actual

**Heading:** How did this job compare?

| Measure | Original estimate | Actual recorded |
|---|---:|---:|
| Quoted amount | £120.00 | £120.00 |
| On-job time | 3h | 4h |
| Materials | Not supplied | £14.00 |
| Travel/parking cost | Not supplied | £6.00 |
| Other direct costs | Not supplied | £0.00 |

**Observed differences**
- On-job time: 1 hour longer than estimated (+33.3%).
- Actual listed direct costs: £20.00.
- Quoted amount less listed actual direct costs: £100.00.
- £100.00 divided by 4 recorded on-job hours: £25.00 per recorded on-job hour, before all unrecorded time and costs.

**Mandatory explanation:** These are partial operational figures, not profit or net earnings. The example excludes any unrecorded travel/preparation/admin time, fixed overheads, tax, VAT, insurance, equipment depreciation, payment fees and other costs. The original estimated direct costs were not supplied, so a direct-cost variance cannot be calculated.

Research questions:
- Can the operator explain the difference without help?
- Do they understand what is excluded?
- Which comparison matters most: time, direct costs, hourly yield, or another measure?
- Is the display too complex or too cautious?

### Screen 4 — Explain the difference

**Heading:** What caused the difference?

Prompt: “What do you think made this job take longer or cost more?”

Optional reason tags for research discussion only:
- Job took longer than expected
- Extra work or scope changed
- Travel/access delay
- Materials cost more than expected
- Preparation or administration was missed
- Customer requirements changed
- Estimate was based on incomplete information
- Other / not sure

Do not preselect a reason or automatically attribute blame. The operator chooses whether a reason applies.

Research questions:
- Are these categories natural language for the operator?
- Are important reasons missing?
- Would selecting a reason feel useful or like extra admin?

### Screen 5 — Carry one learning into the next quote

**Heading:** What, if anything, would you change next time?

Prompt: “Choose one action you would genuinely consider.”

Options for discussion:
- Allow more time for this job type.
- Review the materials allowance.
- Include travel/preparation/admin time in the estimate.
- Clarify what is included in the scope.
- Ask a question before quoting.
- Keep the estimate unchanged.
- Not sure yet.

Optional note: “What would you change?”

**Important:** The tool should not automatically increase a future price or suggest a universal percentage. The operator decides whether the result reflects a repeatable pattern or a one-off event.

Research questions:
- Does this step create a useful decision?
- Would the operator use the learning when pricing the next similar job?
- Would they prefer a repeat-job comparison instead of a written note?

### Screen 6 — Review saved learning

**Heading:** Your job review

A concise record containing:
- job reference;
- original quote and estimated time;
- actual time and listed actual direct costs;
- missing/unrecorded values;
- selected explanation;
- operator's next-quote learning;
- date reviewed.

Actions in a future product: Save review | Return to job | Export

The paper prototype does not save data. No feature is represented as shipped.

Research question: Would the operator return to this review when quoting a similar job weeks later?

## 4. Alternative lightweight flow to compare

If the full six-screen flow feels too heavy, test a reduced version:
1. Open completed job.
2. Enter actual time and one total direct-cost figure.
3. See estimate vs actual.
4. Add one optional “next time” note.

Ask the participant which version they would actually use after a busy workday. Do not assume the more detailed version is better.

## 5. Moderated test (20–25 minutes)

1. Ask the participant to describe the last job that took longer or cost more than expected.
2. Ask how they noticed and what they did next.
3. Give the fictional JOB-104 scenario and ask them to work through the paper flow without instruction.
4. Observe where they hesitate, which fields they skip and what they try to calculate.
5. Ask them to explain the displayed £100 and £25/hour figures and list what they exclude.
6. Ask what they would change on the next similar quote.
7. Ask how they currently remember or compare completed jobs.
8. Ask whether the extra data entry is worth the insight and what the maximum tolerable effort is.
9. Ask for a concrete commitment: would they test a working prototype on one fictional job or one job with no customer-identifying data?
10. Record objections and negative evidence as carefully as positive evidence.

Do not lead with the proposed feature. Establish the existing problem and workaround first.

## 6. Observation scorecard

Score each item 0–2 (0 = absent/failed, 1 = partial/with help, 2 = clear/independent). Keep scores separate.

| Measure | Evidence |
|---|---|
| Recent estimate/actual pain | Participant independently describes a recent example |
| Existing workaround | A repeatable process exists and its limits are observable |
| Estimate retrieval | Participant expects the original quote/time to be available |
| Actuals entry burden | Fields completed unaided; missing values handled correctly |
| Variance comprehension | Participant explains estimate vs actual accurately |
| Exclusion comprehension | Participant does not confuse partial remainder with profit |
| Next action | Participant identifies a specific realistic change |
| Repeat-use intent | Participant names a real trigger for using it again |
| Data-entry tolerance | Participant agrees to a defined effort level |
| Existing product sufficiency | Current tools already solve the problem or leave a clear gap |

Also record segment, session length, current tools, exact friction, workarounds, missing fields, strongest objection and any concrete follow-up commitment.

## 7. Decision gate

Run five sessions in one narrow segment before making a segment-level decision.

Continue to a low-fidelity interactive prototype only if:
- at least three participants independently describe a recurring recent estimate/actual problem;
- at least two demonstrate that their current workaround is inadequate;
- at least two can complete the core comparison without substantial assistance;
- at least two agree to test a working workflow with a defined low-effort task;
- participants understand that partial direct-cost remainder is not net profit.

Redesign if the pain is real but the workflow should be shorter, capture a different metric or fit an existing tool.

Stop/park if the problem is infrequent, existing tools are sufficient, users will not record actuals, or the result does not change a real decision.

Five sessions are exploratory evidence, not statistically representative proof or product-market fit.

## 8. Data and product safeguards for any later implementation

- Use an internal job ID rather than customer identity wherever possible.
- Do not silently treat blank cost/time fields as zero.
- Label estimates, actuals and derived values distinctly.
- Define rounding, units and calculation scope.
- Keep “remainder before excluded costs” separate from profit and margin.
- Make it possible to correct an entry without corrupting the original estimate history.
- Preserve a clear audit trail if a quote or scope is edited after the job.
- Explain local storage, backup and deletion behaviour.
- Test CSV/JSON export, restore, multi-tab behaviour, accessibility and mobile use.
- Do not change JobDesk v0.10 release candidate until this workflow has evidence and a separate approved specification.

## 9. Current status

**Paper prototype prepared for internal review. Customer validation has not started.**

No code has been written, no participant has been recruited or contacted, and no claim is made that Job Reality Review exists in JobDesk today.
