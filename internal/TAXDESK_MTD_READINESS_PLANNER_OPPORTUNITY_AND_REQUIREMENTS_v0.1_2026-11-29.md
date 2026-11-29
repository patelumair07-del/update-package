# TaxDesk MTD Readiness Planner — Opportunity & Requirements v0.1
**Date:** 29 November 2026  
**Status:** Discovery-stage product brief; not approved for production build  
**Owner:** Calderform

## 1. Executive decision

Explore a free, privacy-first **MTD Readiness Planner** as a Calderform acquisition utility. It should help a sole trader or landlord understand the published start-date thresholds, prepare questions for an accountant/software provider, and identify what they need to organise before using compatible software.

Do not build a substitute for HMRC-compatible software. Do not describe this planner as MTD-compliant, compatible, tax advice or an HMRC service.

A paid accountant handover pack may be considered later, but only after interviews demonstrate a recurring gap that existing accounting products and free HMRC guidance do not already solve.

## 2. Why this opportunity exists now

HMRC's current guidance sets the staged start dates by qualifying income (gross income from self-employment and property before expenses):
- More than £50,000 in the 2024–25 tax year: from 6 April 2026.
- More than £30,000 in the 2025–26 tax year: from 6 April 2027.
- More than £20,000 in the 2026–27 tax year: from 6 April 2028.

HMRC may review submitted Self Assessment returns and contact people who need to join. The user remains responsible for checking their position and following current guidance. Exemptions and individual circumstances can affect the result.

Official sources:
- HMRC, first-time MTD guidance (updated 18 November 2026): https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-the-first-time
- HMRC, find out if and when you need to use MTD: https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax
- HMRC, check what to do if HMRC has signed you up (updated 11 September 2026): https://www.gov.uk/guidance/check-what-to-do-if-hmrc-has-signed-you-up-for-making-tax-digital-for-income-tax
- HMRC, digital record-keeping direction: https://www.gov.uk/government/publications/digital-record-keeping-notice-for-making-tax-digital-for-income-tax

This brief is dated 29 November 2026. Re-check all HMRC pages before any public release because requirements and dates may change.

## 3. Customer problem hypothesis

Some sole traders and landlords may understand that MTD is approaching but remain uncertain about:
- which income counts towards qualifying income;
- which tax year HMRC uses to determine their start date;
- whether they have received a notice or are exempt;
- what records and categories they currently maintain;
- what questions to ask an accountant or software provider;
- how to move from informal records into a suitable compatible software workflow.

These are hypotheses, not validated customer findings. Existing HMRC guidance, free checkers and software-provider onboarding may already solve the problem adequately.

## 4. Proposed free product

### Name
**TaxDesk MTD Readiness Planner** (working title).

### Intended user
UK sole trader or landlord who wants to understand their preparation tasks before speaking to an accountant or choosing compatible software.

### Core flow
1. Plain-language explanation of qualifying income, explicitly distinguishing turnover from profit.
2. User selects their business/property income situation and relevant tax year.
3. Show the official staged threshold table and explain that this is a general guide, not a personal eligibility decision.
4. Checklist: check HMRC correspondence/account, confirm income sources, identify accounting period, list current record sources, list questions for accountant/software provider.
5. Download or print a user-generated preparation checklist with no sensitive data.
6. Link directly to current GOV.UK guidance and HMRC's software-finder service.

### Data minimisation
- Prefer no account, no analytics by default, no server storage and no collection of NI number, UTR, login credentials, bank details or tax return figures.
- If user input is needed, keep it in-session and make it clear whether it is retained. Avoid storing tax/financial data.
- Do not send user-entered data to Calderform.
- Any later analytics or tracking requires a separate privacy/legal review and approval.

### Clear product boundary
The planner:
- does not determine an individual's legal obligation or exemption;
- does not create or maintain statutory digital records;
- does not submit quarterly updates or tax returns;
- does not connect to HMRC APIs;
- does not calculate tax, VAT, payments on account or tax liability;
- does not replace HMRC guidance, compatible software or professional advice.

Prominent notice: “This is a preparation checklist, not MTD-compatible software or tax advice. Check your circumstances against current HMRC guidance and use compatible software if required.”

## 5. Potential paid companion: Sole-Trader Accountant Handover Pack

Do not build until the free planner and interviews demonstrate unmet demand.

Potential scope:
- checklist of records to gather;
- income and expense category mapping worksheet;
- list of unresolved questions and missing evidence;
- period-end handover summary;
- evidence index and notes for accountant review.

It must not claim that the pack makes a user MTD-compliant or substitutes for digital records in compatible software. Avoid tax calculations and advice. Any templates need professional review and clear version dates.

## 6. Competitive and substitution risks

- HMRC provides extensive free guidance, a start-date checker and a software finder.
- Many accounting products already provide onboarding, record keeping, quarterly updates and tax return submission.
- Accountants may provide readiness assistance as part of existing engagements.
- A free checklist is easy to copy and has limited defensibility.

Therefore Calderform should compete on clarity, neutrality, low friction and a useful handover output—not on regulatory functionality or broad accounting features.

## 7. Validation plan

Before coding:
1. Conduct five voluntary conversations with sole traders/landlords in different qualifying-income bands, recording segment separately.
2. Ask what they understand about MTD, what they currently use, what remains confusing and what they have already done.
3. Ask them to complete a paper prototype of the readiness flow using fictional data.
4. Observe whether the official guidance links and checklist resolve the task without explanation.
5. Ask whether they would use or share the output with their accountant; do not treat compliments as purchase intent.
6. Check whether existing free HMRC tools and accounting software already meet the need.

Continue only if at least three of five independently report a specific unresolved preparation problem and at least two complete the prototype without substantial assistance. If HMRC's free guidance fully resolves the task, do not build.

## 8. Release and legal gates

Before any public release:
- verify current HMRC rules, threshold wording, dates, exemptions and official links;
- obtain qualified review of all regulatory wording;
- ensure no output could reasonably be mistaken for a personal tax determination;
- accessibility-test keyboard, screen reader, mobile and print;
- verify no unintended persistence or network transmission;
- complete privacy notice and data-protection review;
- ensure the site makes clear Calderform is independent and not affiliated with HMRC;
- version and date all regulatory content and define a review cadence.

## 9. Decision

**Recommendation: proceed to discovery only.** A free MTD Readiness Planner is worth testing because the staged rollout creates a time-bound preparation question. It is not yet a product commitment. Do not build an MTD record-keeping or submission engine. Do not claim compliance. Do not spend money or activate public promotion.

## 10. Sources and freshness

Research checked on 29 November 2026. Primary sources are HMRC GOV.UK pages listed in section 2. Reconfirm them before implementation or publication.


## 11. Additional HMRC workflow findings — checked 29 November 2026

The HMRC first-time guide (updated 18 November 2026) adds important details that the planner must explain accurately:
- A user can continue using spreadsheets for records, but must also use compatible bridging software to send quarterly updates and submit the tax return.
- HMRC says software listed in its finder has been through its recognition process; it includes free and paid options.
- Digital records in compatible software must include the amount, date and income/expense category.
- Quarterly updates are summaries of the digital records, not tax returns.
- Users may choose an all-in-one product or more than one compatible product, and must check that the chosen software covers all income sources and their accounting period.

Official source: https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/using-making-tax-digital-for-the-first-time

HMRC's signed-up guidance (updated 11 September 2026) says users should confirm HMRC's records of their income sources, check whether they may be exempt, choose compatible software, catch up on digital records and overdue updates where relevant, and check their accounting period.

Official source: https://www.gov.uk/guidance/check-what-to-do-if-hmrc-has-signed-you-up-for-making-tax-digital-for-income-tax

**Product implication:** The planner's most useful output may be a neutral software-selection and accountant-question checklist, not another expense spreadsheet. It should point users to HMRC's recognised software finder rather than recommend a provider or imply that Calderform has evaluated compatibility. Do not create a feature that encourages people to rely on a non-compatible Calderform file as their statutory MTD record system.
