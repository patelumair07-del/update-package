# Calderform — Calculator & JobDesk Competitive Positioning Review
**Date:** 29 November 2026
**Status:** Internal product decision note; no production changes.

## Executive decision
The free Job Pricing Calculator is useful as an entry point, but it is not a defensible moat. A direct alternative, MMD Solutions' free Trade Job Profit Calculator, already advertises a no-signup flow, target-margin and quoted-price calculations, own-time pay allowance, distinct on-site/travel/admin time fields, and no storage or transmission of entered figures. Calderform should not add features just to match it.

The stronger hypothesis is JobDesk's workflow: **estimate → save → record actual hours/costs → compare variance → improve the next estimate**. This is the workflow to validate with operators, not a claim of superiority.

## What the current Calderform calculator does
Reviewed source: root `index.html`, Git blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- Inputs: time on job, value of time per hour, products/travel/other costs, target profit margin, contingency percentage.
- Uses BigInt integer-pence arithmetic and rounds costs/price up to a penny.
- Compares a proposed price with estimated costs and target price.
- Has three illustrative presets, copy and print summary actions.
- Does not save job details; does not calculate VAT or tax.
- Current time field is on-job time only. Travel and other costs are grouped in one cost input. Quoting/admin time and overhead allocation are not separate inputs.

## Competitive evidence

| Alternative | What its public page/search result says | Competitive implication |
|---|---|---|
| MMD Solutions Trade Job Profit Calculator | Free, no signup; quote comparison and margin; separate own-time allowance, on-site, travel/collection and quoting/admin time; says figures stay in browser tab and are not saved/sent. | Directly challenges a generic free calculator. Need to win through comprehension and user preference, not privacy/free claims alone. |
| Cleenie | Provider pricing result: £12/month Solo; £20/month Solo + invoicing; scheduling, quotes, mobile access, invoicing in higher tier. | Broader monthly management suite, not a direct like-for-like product. |
| Knockround | Provider-authored page: £19.99/month or £199/year; unlimited clients, quotes/invoices, diary and payments. Vendor-authored comparison—treat as self-reported. | Full operations platform, not same scope. |
| CleanFlo | Provider page: £19.99/month; advertises unlimited staff/clients/locations, offline operation, scheduling, invoicing and compliance. | Offline claim alone does not differentiate local browser tools. |
| ServiceM8 | Official UK pricing reviewed previously; free limited tier and paid job-volume tiers with broader scheduling, quote/invoice and payment workflows. | JobDesk should not compete on feature count. |

Sources:
- MMD Solutions: https://mmd-solutions.co.uk/tools/trade-job-profit-calculator/
- Cleenie: https://cleenie.co.uk/pricing
- Knockround: https://knockround.co.uk/cleaning-business-software/
- CleanFlo: https://cleanflo.io/
- ServiceM8: https://www.servicem8.com/uk/pricing

Prices/features change; provider claims must be rechecked before any public comparison. Knockround is a vendor-authored competitor comparison and should not be treated as independent.

## Product decisions
1. Keep the quick calculator simple. Do not immediately add a large advanced form.
2. Test whether users understand “value of your time” as an allowance for their own labour/time, not a charge-out rate.
3. Test whether users forget travel, quoting/admin time or overheads. If they do, first improve explanatory copy and consider a clearly optional extra-time field.
4. Make overhead handling explicit if ever added. Avoid double-counting overhead already included in the hourly allowance.
5. Keep VAT/tax exclusions visible; do not drift into tax calculation or advice.
6. Treat the calculator as acquisition utility. The potential differentiator is JobDesk's estimate-to-actual variance loop.

## Five-person validation plan
Recruit five voluntary solo operators, ideally cleaners and mobile detailers. Use fictional data only. Do not collect customer records.

Observe each person completing these tasks without coaching:
- Enter job time, hourly value, direct costs, reserve and target margin.
- Explain in their own words what the hourly input represents.
- Identify whether travel, admin and overhead are included or omitted.
- Interpret the suggested price and estimated margin.
- Compare a proposed quote.
- For JobDesk (once real-browser QA passes), save a job, reopen it, enter actuals, explain the variance, and export/restore a backup.

Measure task completion, time, errors, questions, incorrect assumptions, and whether they want to use the workflow again. Compliments are not demand evidence. Ask about current alternatives and current spending before discussing Calderform pricing.

## JobDesk acceptance gate
Before commercial release, test exact release candidate in a supported real browser and document browser/OS/version:
- save, edit, delete and reopen jobs;
- persistence after closing/restarting browser;
- CSV export contents and formula-injection protection;
- JSON backup, malformed backup rejection, merge and restore;
- multi-tab conflict handling;
- printing and mobile layout;
- clear explanation of local storage, browser/device boundaries and data-loss risk.

Current status: archive integrity, source identity, syntax and direct function tests have passed. Real-browser persistence/download/restore/print/mobile testing has not passed. Release remains HOLD.

## Live-site verification limitation
Public-page fetch did not return the live Netlify pages in this review. Browser automation was attempted but did not start because the provider's separate usage wallet was negative. No wallet top-up was made. Live version, interactive calculator UI and mobile browser behaviour remain unverified.

## Next actions
1. Obtain access to an approved real-browser test environment without bypassing managed security controls or incurring unapproved costs.
2. Run the five-person calculator comprehension study before changing inputs or copy.
3. Finish JobDesk's real-browser release gate.
4. Only then revise product page copy and decide whether a £9.99 one-off purchase proposition is credible.
