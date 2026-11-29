# TaxDesk MTD Readiness Planner — Paper Prototype v0.1

**Date:** 29 November 2026  
**Status:** Internal discovery prototype; not a public product, tax checker or compatibility claim  
**Purpose:** Test whether a neutral preparation checklist solves a real user problem before any software is built.

## 1. Prototype hypothesis

A UK sole trader or landlord who is unsure how to prepare for Making Tax Digital for Income Tax may benefit from a short, neutral workflow that:
- explains the staged dates and qualifying-income concept in plain English;
- helps them identify which questions and records to check;
- gives them a concise checklist to discuss with an accountant or software provider;
- points to current HMRC guidance and HMRC's recognised software finder.

The prototype deliberately does not calculate tax, determine personal eligibility, store financial details or recommend software.

## 2. Research-only usage rules

- Use this document in moderated discovery sessions only.
- Use fictional examples. Do not ask participants to disclose UTR, National Insurance number, HMRC login, exact income, bank data or tax documents.
- If a participant volunteers personal figures, stop them and return to a fictional scenario.
- Do not tell a participant that they are or are not legally required to join MTD.
- Do not imply that Calderform is HMRC, HMRC-approved, MTD-compatible or an accounting/tax adviser.
- No analytics, data collection, accounts, cloud storage or public deployment.

## 3. Prototype flow

### Screen 1 — Start

**Heading:** Get organised for Making Tax Digital for Income Tax

**Intro:** This planner helps you prepare questions and records before checking your position with HMRC, an accountant or a software provider.

**Boundary notice:** This is a preparation checklist only. It does not decide whether you must use MTD, provide tax advice, keep statutory digital records or submit updates. Check current HMRC guidance.

**Actions:** Start checklist | Read HMRC guidance

**Observation:** Does the user understand the tool's limited purpose before continuing?

### Screen 2 — What kind of income do you have?

Prompt: Which of these apply to the fictional or general situation you want to prepare for?

Options:
- Self-employment income
- Property/rental income
- Both self-employment and property income
- Neither / not sure

Helper text: HMRC's qualifying-income test can combine gross income from self-employment and property. Employment wages, pension income and other income types are not simply added to this qualifying-income total. Your circumstances may need checking.

**Do not request amounts on this screen.**

**Observation:** Can the user distinguish qualifying-income sources from profit, wages and other income?

### Screen 3 — Understand the staged dates

Show the official published reference table:

| Qualifying income in tax year | General MTD start date |
|---|---|
| More than £50,000 in 2024–25 | 6 April 2026 |
| More than £30,000 in 2025–26 | 6 April 2027 |
| More than £20,000 in 2026–27 | 6 April 2028 |

Helper text:
- Qualifying income means gross self-employment and property income before expenses, not profit.
- These are general thresholds and dates, not a personal decision.
- Exemptions, HMRC's records and individual circumstances can affect what happens.
- HMRC may contact people based on their Self Assessment information. Check your HMRC account and current guidance.
- Threshold wording uses **more than**, not equal to.

**Actions:** Open HMRC start-date guidance | Continue

**Observation:** Ask the user to explain in their own words what “gross income before expenses” means. Correct misunderstandings neutrally; record whether the screen alone was sufficient.

### Screen 4 — What should I check?

Checklist with no mandatory data entry:
- [ ] Check HMRC correspondence and your HMRC online account.
- [ ] Confirm which income sources HMRC has recorded for you.
- [ ] Check whether an exemption or special circumstance may apply.
- [ ] Identify the relevant tax year and accounting period.
- [ ] List where you currently record sales and expenses.
- [ ] Check how you store evidence such as invoices, receipts and bank records.
- [ ] Note whether you use spreadsheets, accounting software or a combination.
- [ ] Check whether your chosen software covers all relevant income sources.
- [ ] Ask whether any spreadsheet workflow needs compatible bridging software.
- [ ] Ask how digital records, quarterly updates and the tax return will be handled.

Helper text: HMRC says spreadsheets may continue to be used, but compatible software is needed for quarterly updates and tax return submissions. Quarterly updates are summaries, not tax returns. Check the latest HMRC guidance and software finder.

**Observation:** Which checklist items are new, confusing, unnecessary or missing?

### Screen 5 — Choose what to ask

Select prompts for an accountant/software provider:
- Does HMRC show all my income sources correctly?
- Which start date or rules should I check for my circumstances?
- Could an exemption apply, and how do I confirm it?
- Does my current spreadsheet/software workflow meet the requirements?
- If I keep spreadsheets, what compatible bridging software would I need?
- Does the software cover both property and self-employment income, if relevant?
- How do I handle corrections, missing records and late updates?
- What will the accountant do, and what remains my responsibility?
- What will the software cost, including add-ons or bridging tools?

Optional blank prompt: “Other question I want to ask” — in a real digital prototype this would remain in-session and not be transmitted.

**Observation:** Does the user select questions they genuinely intend to ask, or simply tick everything?

### Screen 6 — Preparation summary

Output is a simple checklist, not an eligibility result:
- Income types to confirm.
- HMRC account/correspondence check.
- Records and software workflow to review.
- Questions selected for the accountant/software provider.
- Official HMRC links and date of the guidance snapshot.

Footer: “This summary is not proof of MTD eligibility, exemption or compliance. It does not create statutory digital records or submit anything to HMRC.”

Actions: Print checklist | Save a local copy (future concept only; not implemented in this paper prototype) | Return to HMRC guidance

**Observation:** Can the user describe what this output is for and what it cannot be used for?

## 4. Fictional scenario cards

Use one scenario at a time. Do not collect the participant's real figures.

### Scenario A — Sole trader only
A fictional sole trader has gross self-employment income of £34,000 in 2025–26 and no property income. They have £9,000 of expenses.

Expected comprehension:
- The qualifying-income reference is gross income, not £25,000 profit.
- The published £30,000 threshold is exceeded for the 2025–26 reference year.
- The table indicates a general start date of 6 April 2027, subject to checking current HMRC guidance and individual circumstances.
- The prototype must not pronounce a personal legal decision.

### Scenario B — Property only
A fictional landlord has gross property income of £22,000 in 2026–27 and no self-employment income.

Expected comprehension:
- Property income is included in the qualifying-income concept.
- The published £20,000 threshold is exceeded for the 2026–27 reference year.
- The table indicates a general start date of 6 April 2028, subject to current guidance and circumstances.

### Scenario C — Combined sources
A fictional person has £18,000 gross self-employment income and £14,000 gross property income in 2025–26.

Expected comprehension:
- The two qualifying sources are considered together for the £30,000 threshold reference.
- The combined gross qualifying income is £32,000, not the net profit after expenses.
- The table indicates the general 6 April 2027 start date, subject to current guidance and circumstances.

### Scenario D — Exact threshold
A fictional sole trader has exactly £30,000 gross qualifying income in 2025–26.

Expected comprehension:
- “More than £30,000” does not mean “£30,000 or more”.
- Do not infer that the participant is exempt or permanently outside MTD; explain that later-year thresholds, changes in income, HMRC guidance and individual circumstances still matter.

## 5. Neutral moderated test script (15–20 minutes)

1. Explain that this is a paper concept, not a working tax tool. Ask permission to take anonymous notes.
2. Ask: “Before seeing this, what have you heard about MTD for Income Tax?”
3. Ask: “What have you already done to prepare, if anything?”
4. Give one fictional scenario card. Ask the participant to talk through the prototype without coaching.
5. Ask them to explain qualifying income, the relevant tax-year reference and why the tool avoids deciding personal eligibility.
6. Ask them to select the questions they would actually take to an accountant/software provider.
7. Ask: “What would you do next after receiving this checklist?”
8. Ask: “What do you currently use that already solves this?”
9. Ask: “Would this create duplicate work? What would make you ignore it?”
10. Ask for a concrete next action: would they use a revised prototype in a follow-up session, share the checklist with an accountant, or neither?

Do not ask “Do you like it?” as the main validation question. Observe task success and existing alternatives.

## 6. Scorecard

Record per participant:
- Participant segment (sole trader / landlord / both / other; no identifying details).
- Prior MTD awareness (none / low / moderate / high).
- Existing method (HMRC guidance / accountant / accounting software / spreadsheet / none / other).
- Task completion unaided (yes / partly / no).
- Correctly distinguishes gross income from profit (yes / no).
- Correctly identifies qualifying sources (yes / no).
- Correctly interprets “more than” threshold (yes / no).
- Understands no personal eligibility decision is provided (yes / no).
- Checklist usefulness (specific task they would perform).
- Duplicate-work objection or existing adequate solution.
- Concrete follow-up commitment (yes / no; describe).
- Confusions, omissions and observed workarounds.

Separate reported interest from observed completion and actual commitment.

## 7. Decision gate

Run five voluntary discovery sessions across different user segments if feasible.

Proceed to a low-fidelity interactive prototype only if:
- at least three of five independently describe a specific preparation problem not already resolved by HMRC guidance, their accountant or existing software;
- at least two complete the paper flow without substantial assistance;
- at least two identify a concrete next use and agree to test a revised prototype;
- no critical misunderstanding remains about gross income, qualifying sources, the threshold wording or the tool's non-advisory boundary.

Stop or redesign if:
- HMRC's existing guidance fully solves the task;
- the concept duplicates existing accounting software without a clear gap;
- users expect a personal eligibility checker or tax advice that Calderform should not provide;
- the output does not change what they do next.

Five sessions are exploratory evidence, not statistically representative market validation.

## 8. Accuracy and release controls

- Thresholds and dates are a 29 November 2026 snapshot. Verify directly against current HMRC guidance before every external use.
- Do not hard-code a future date without a visible “last checked” date and maintenance owner.
- Link to HMRC's start-date guidance, first-time MTD guidance, signed-up guidance and software finder.
- Never use “HMRC approved”, “HMRC certified”, “MTD compatible” or “compliant” to describe this planner.
- No tax calculations, exemption determinations, tax-return generation, quarterly submissions, HMRC API integration or statutory record keeping.
- Obtain qualified review of regulatory wording before any public release.
- Any future digital build must pass the Calderform Shared Product Quality Standard, including accessibility, mobile, privacy, data minimisation and exact-artifact testing.

## 9. Prototype outcome

**Current decision: PAPER PROTOTYPE READY FOR INTERNAL REVIEW; CUSTOMER VALIDATION NOT STARTED.**

No code has been built. No participants have been recruited or contacted. No external promotion or production changes have occurred.
