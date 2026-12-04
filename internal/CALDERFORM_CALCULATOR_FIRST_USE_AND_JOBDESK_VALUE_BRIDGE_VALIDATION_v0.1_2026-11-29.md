# Calderform — Calculator First-Use & JobDesk Value-Bridge Validation Protocol v0.1

**Date:** 29 November 2026  
**State:** Internal research protocol only — not executed  
**Applies to:** Free Job Pricing Calculator and the proposed JobDesk estimate-to-actual workflow  
**Purpose:** Test whether independent operators can use the calculator without coaching, correctly interpret its figures, and see a credible reason to use a job-history tool later.

This document is a test plan, not evidence of customer demand or proof that the current interface is usable. No participants have been recruited and no sessions have been run.

## 1. Research questions

1. Can a first-time user complete a realistic estimate without being taught the interface?
2. Do they know what to enter for working time, their hourly allowance, direct costs, reserve and target margin?
3. Can they explain the difference between a margin on entered costs and actual business profit?
4. Do they understand that overheads, VAT and tax are not calculated?
5. Does the estimate-to-actual comparison solve a recurring problem they already experience, or is it merely an attractive-sounding idea?
6. Would they willingly record actual time and costs after a job, and what would make that effort worthwhile?

## 2. Participant and session design

- Start with five independent operators in one clearly defined service-business segment.
- Prefer people who have priced and completed real jobs recently; do not recruit only friends or people already interested in Calderform.
- Run one 20–25 minute moderated session per participant.
- Use fictional job details. Do not request customer names, client records, tax identifiers, bank statements or confidential financial information.
- Ask about the participant's most recent real pricing process, but do not collect the underlying sensitive figures.
- Do not pitch, persuade, lead answers or imply that a feature is already available.

Five sessions are exploratory, not statistically representative. Record the participant's role and segment only at a broad level.

## 3. Session tasks

### Task A — First-use calculator task

Give the participant this fictional brief:

> A small service job is expected to take 3 hours. The operator wants to allow £22 per hour for their own working time. Products and other direct job expenses are estimated at £18. They want to aim for a 20% margin on the costs entered and add a 5% reserve for uncertainty. They are considering quoting £110.

Ask them to use the calculator and talk through what they are doing. Do not explain the fields unless they are genuinely blocked; record any help given.

Observe:
- Whether they understand that working time can include setup, travel time and job administration.
- Whether they distinguish the hourly allowance for their own work from guaranteed wages or take-home pay.
- Whether they enter direct expenses without counting the same cost twice.
- Whether they understand the reserve is added to estimated costs.
- Whether they can explain that the target margin is calculated against entered costs.
- Whether they understand that the displayed surplus is before overheads, tax and other unentered costs.
- Whether they can compare the proposed £110 price and interpret the result.

Do not coach the participant toward a correct answer during the task. After completion, ask them to explain the output in their own words.

### Task B — Meaning and trust check

Ask, in this order:
1. “What do you think the suggested price includes?”
2. “What does the surplus figure mean?”
3. “What costs might still need to come out of that amount?”
4. “Would you use this number directly as a quote? Why or why not?”
5. “What, if anything, would you double-check before relying on it?”

A participant passes comprehension only if they independently recognise that the result is based on entered costs and is not guaranteed net profit. Note partial understanding separately; do not turn a prompted answer into an unprompted pass.

### Task C — Current-workflow interview

Ask:
- “Think about the last job where your estimate was wrong. What happened?”
- “How did you work out what the job actually cost you?”
- “Which details did you record at the time, if any?”
- “How did you compare the time and costs you expected with what happened?”
- “What did you change on the next similar job?”
- “What do you currently use for this: memory, notebook, spreadsheet, accounting software or something else?”
- “What is frustrating about that process, if anything?”

Ask for concrete examples of behaviour, not general opinions about software.

### Task D — JobDesk value-bridge concept

Only after Tasks A–C, show this neutral concept:

> A job record could keep the original estimate alongside the actual working time and direct costs after the work is complete. It could then show the differences, leave missing figures clearly marked, and help the operator carry one learning into the next similar estimate.

Ask:
- “What would you expect this to show?”
- “Which part would be useful or not useful?”
- “How do you currently solve this?”
- “What would make recording actuals too much effort?”
- “What would you need to trust the figures?”
- “Would you try this with a fictional job or a future real job when a tested version is available? What would need to be true first?”

Do not describe JobDesk as launched, cloud-synchronised or independently verified. The current candidate remains in private release testing.

## 4. Scorecard

For each participant, record:

| Measure | Evidence to capture |
|---|---|
| Task completion | Completed independently / completed with help / unable |
| Time to first result | Minutes and any hesitation |
| Field comprehension | Correct / partial / incorrect for each field |
| Margin comprehension | Explains margin on entered costs without confusing it with markup or net profit |
| Surplus comprehension | Identifies overheads, tax and other unentered costs as exclusions |
| Quote comparison | Correctly explains below-cost / below-target / meets-target outcome |
| Trust concerns | Exact concern and what evidence would resolve it |
| Existing workaround | Observed or described current method |
| Actual-vs-estimate pain | Specific recent example or no example |
| Recording burden | What they would or would not record after a job |
| Concept relevance | Relevant to a current recurring task / occasional / not relevant |
| Commitment | Specific voluntary next step, if any; hypothetical interest is not commitment |

Keep verbatim notes short and anonymised. Separate what the participant did, what they said, what the moderator inferred and what remains unknown.

## 5. Decision gates

### Calculator wording and usability
- If two or more participants misunderstand the same field or output, revise that wording before wider promotion.
- If any participant interprets the surplus as guaranteed net profit, inspect whether the warning is visible and understandable; do not dismiss the issue as user error.
- If participants repeatedly omit travel, setup or administration time, test a clearer prompt or a separate time breakdown before adding more features.
- Do not add fields merely because a participant suggests them. Confirm that they address a repeated problem and do not create disproportionate entry burden.

### JobDesk value hypothesis
Continue to a limited prototype test only if, within the same segment:
- At least three of five independently describe a recurring estimate-versus-actual problem;
- At least two demonstrate that their current workaround is inadequate;
- At least two agree to test a clearly scoped prototype when available; and
- The workflow can be completed with a tolerable amount of post-job data entry.

If these conditions are not met, revise the problem definition or stop the proposed workflow. Do not treat compliments, hypothetical interest or a request for more features as demand evidence.

## 6. Reporting format

After each session, record:
- Participant code and broad business segment.
- Date and test version.
- Task outcomes and any moderator assistance.
- Exact misunderstanding or friction observed.
- Evidence of existing behaviour and current workaround.
- Participant's own words about value and burden.
- Any voluntary next step.
- Researcher interpretation, clearly separated from observation.
- Follow-up change proposed and the reason for it.

After five sessions, produce a synthesis with:
- Repeated patterns and counterexamples.
- Count of independent comprehension failures by field/output.
- Existing-workflow evidence.
- Evidence against the hypothesis.
- Decision: continue / revise / stop.
- What remains unverified.

## 7. Current status and boundaries

- Protocol drafted: **complete**.
- Participant recruitment: **not started**.
- Sessions: **not run**.
- Calculator first-use comprehension: **not verified**.
- JobDesk value hypothesis: **not validated**.
- JobDesk implementation: unchanged; private release testing remains on HOLD.
- Website production: unchanged.
- Payhip listings and settings: unchanged.

**Research principle:** Ask people to demonstrate what they do and understand. Do not count what they say they might do as proof that they will.
