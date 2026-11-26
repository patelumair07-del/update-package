# Calderform — Portfolio and Product Development Plan
**Prepared:** 26 November 2026  
**Status:** Internal working strategy; not a public promise or approved release plan.

## Executive decision

Calderform should become a small portfolio of focused, low-friction business tools for independent UK service operators. JobDesk remains the first product and the test bed for the company's product standards.

Do not build several unrelated products at once. The portfolio should expand only where customer discovery reveals adjacent, repeated problems among a reachable customer segment. Reuse shared components where sensible (pricing maths, cost capture, estimates, local data export, accessibility and documentation), but do not force every niche into one generic product.

Current commercial position:
- No confirmed sales, paying customers, interviews or validated willingness to pay.
- JobDesk's £9.99 one-off price is a hypothesis, not a tested price.
- JobDesk v0.10 is a private release candidate; the public website is beta 0.11 and says the paid toolkit is not yet available.
- The Payhip listing is not currently open for public purchases; payout bank setup and legal/support information remain prerequisites.
- Do not make live product changes or open sales until the relevant compatibility, privacy, support, delivery and refund checks are complete.

## Market evidence reviewed on 26 November 2026

### Competitor pressure: cleaning

The category is crowded:
- Cadi advertises a free tier with a pricing calculator, estimates and manual income/expense tracking: https://www.cadi.cleaning/
- Opso advertises a free tier and paid plans from £49/month, including quotes, scheduling, invoicing and per-job margin: https://opsohq.com/uk/pricing
- Cleenie advertises solo plans from £12/month, with scheduling, quotes and reporting: https://cleenie.co.uk/pricing
- CleanerNest advertises a £9/month solo plan with scheduling, customer records and invoicing: https://www.cleanernest.co.uk/
- CleanQuote UK is a close one-off/offline alternative listed at £29: https://hotmart.com/en/marketplace/products/hagsxd-cleanquote-z3rdi/V108352492L
- Spreadsheet and template alternatives are abundant.

Implication: a generic cleaning quote calculator or offline estimate tool is not enough to differentiate JobDesk. Free products already overlap with its headline features.

### Competitor pressure: mobile detailing

Search results surfaced multiple mobile-detailing pricing and job templates on Etsy, with examples covering vehicle size/condition, travel, labour, consumables, quotations and job tracking. This is evidence of a competitive template category, not proof of sales or unmet demand. No reliable, comprehensive competitor map for UK mobile detailers has yet been completed.

### UK small-business digital behaviour

The 2025 Longitudinal Small Business Survey reports that 55% of businesses with no employees used technology or web-based software to sell to customers or manage the business. Paper records (54%) and spreadsheets (52%) remained common. Among no-employee businesses using such technology, accountancy software was most common (56%), followed by e-invoicing (43%) and AI (42%). This suggests a mixed environment: digital tools are used, but manual workflows remain common. It does not establish demand for JobDesk.
Source: https://www.gov.uk/government/statistics/small-business-survey-2025-businesses-with-no-employees/longitudinal-small-business-survey-2025-businesses-with-no-employees

The 2025 survey of SME employers reports 74% use technology/web-based software to sell or manage, rising to 72% among micro businesses. Accountancy software, payroll and e-invoicing dominate usage. This employer sample is not interchangeable with sole traders/no-employee businesses.
Source: https://www.gov.uk/government/statistics/small-business-survey-2025-businesses-with-employees/longitudinal-small-business-survey-2025-sme-employers-businesses-with-1-to-249-employees

## Strategic positioning

Working direction:
**Calderform makes straightforward, fairly priced tools that help independent service businesses price work, understand costs and run repeatable admin without needing a large business-management platform.**

This is a positioning hypothesis. It must be tested with real owners. Do not claim "built with industry experts", "trusted by hundreds", or any other proof not obtained.

Brand architecture:
- Calderform = umbrella software studio and customer-support identity.
- JobDesk = first product, focused on job estimates and job-level financial visibility.
- Future products = separate, clearly named products for distinct workflows or verticals, only after validation.
- Keep shared technology and visual design consistent, but each product page must explain exactly who it is for and what it does.

## JobDesk development direction

### Product goal

Move from "calculator + saved job records" toward a dependable job-level workflow that helps an owner understand:
1. what they expected to charge and spend;
2. what actually happened;
3. why the result differed;
4. which jobs or job types repeatedly underperform.

This is a product hypothesis, not a committed feature list. Confirm the problem with owner interviews before building the next major feature.

### Current known foundation

The private v0.10 release candidate has estimates, print, local saved jobs, actual total revenue/cost, CSV export, JSON backup/restore and local storage diagnostics. It is not a cloud CRM, scheduling system, payment system or accounting package.

### Candidate roadmap — prioritised by evidence, not feature count

**P0 — Release quality and trust (required before paid launch)**
- Re-run browser compatibility tests on the exact v0.10 ZIP, including the older Chromium environment previously used.
- Verify local storage persistence across browser restart, saved-job rendering, edit/delete flows, CSV export, JSON backup/restore and printing.
- Check empty states, malformed backup files, duplicate imports, storage quota failures, currency rounding and date handling.
- Ensure all calculations have clear labels: estimated cost, actual cost, revenue, surplus/profit and margin must not be conflated.
- Publish accurate compatibility requirements, data-storage explanation, backup guidance, support contact, purchase/delivery terms and refund process.
- Resolve the legal identity/controller information and ICO obligations before enabling non-essential analytics or opening sales.
- Do not claim cloud backup, multi-device sync, accounting, tax compliance or guaranteed profitability.

**P1 — Validate before implementation**
Interview at least five independent owners/operators, ideally across cleaning and mobile detailing. For each, record their actual current process, one recent example, frequency, impact, workaround and any money/time already spent solving it.
Test these questions:
- Do owners compare the original estimate with actual labour, consumables, travel and revenue after completion?
- How often do they discover a job was less profitable than expected?
- What do they do with that information?
- Is the current workaround genuinely painful, or merely imperfect?
- Would they use JobDesk in a real workflow and pay for the outcome?

**P2 — Candidate differentiator if confirmed**
A quoted-vs-actual review:
- retain original quoted amount and estimated labour/cost;
- record actual time, materials/consumables, travel and other costs;
- show variance in pounds and percentages;
- identify which cost category drove the variance;
- compare repeat jobs or job types over time;
- export a useful report without requiring a cloud account.

Do not add overhead allocation, staff wages, VAT logic or complex dashboards until owners show that they need them and can provide reliable inputs. A misleading "profit" figure is worse than a clearly labelled estimate.

**P3 — Only if customers request it**
Potential extensions: job templates, recurring-job comparison, configurable cost categories, customer-facing estimate layouts, and optional product-specific workflows. Avoid building a full CRM, calendar, payment processing or accounting suite; those create a much larger support, security and compliance burden and compete directly with established platforms.

## Potential product portfolio

Ranked hypotheses, not approved builds:

| Product concept | Target user | Problem hypothesis | Reuse from JobDesk | Decision |
|---|---|---|---|---|
| JobDesk: Quoted-vs-actual | Independent cleaners and mobile detailers | Owners cannot easily see which jobs underperform against the original estimate | Core cost model, records, exports | Validate first; only next build candidate |
| DetailDesk (working name) | Solo mobile detailers | Vehicle condition, size, service scope, travel and consumables make quotes inconsistent | Estimate engine, templates, quote output | Do not build until at least 5 detailer interviews identify a distinct unmet need |
| CleanDesk (working name) | Solo domestic cleaners | Different property sizes, task scope, frequency and travel make pricing inconsistent | Estimate engine, repeat-job model | Do not build as a clone of existing all-in-one cleaning software |
| Service Margin Review (working name) | Independent trades/service operators | Owners do not know which job types or customers produce weak contribution | Variance reporting, cost model, exports | Explore only if interviews reveal a cross-sector pattern |
| AdminPack (working name) | Micro service businesses | Repeated paperwork (checklists, handover sheets, job summaries) is time-consuming | Document generation and templates | Low priority; templates are easy to copy and price-sensitive |

Do not launch all these names. A portfolio is a sequence of validated products, not a list of unfinished prototypes.

## Company development workstreams

### A. Customer discovery
- Complete five genuine interviews before major feature development.
- Keep a dated evidence log; distinguish invitation, reply, interview, trial and purchase.
- Ask permission before recording or quoting anyone.
- Never scrape private groups, send unsolicited DMs, or misrepresent the founder as a service operator.
- Seek both positive and negative evidence.

### B. Commercial readiness
- Keep the Payhip listing private until the exact paid ZIP is verified.
- Confirm payout bank details and a real support route.
- Publish legal trader identity and required business information only after confirming what must be disclosed; do not expose personal details unnecessarily or omit legally required disclosures.
- Publish accurate privacy, digital delivery, refund and support terms.
- Confirm current platform/payment fees before setting final price.
- No paid advertising until conversion and demand are demonstrated.

### C. Product quality
- Maintain a single source of truth for version, build date, test results and SHA-256 hash.
- Test the exact package that customers will receive, not only a development copy.
- Maintain a regression checklist and release notes.
- Prioritise accessibility, clear wording, recoverability and data portability over decorative features.

### D. Distribution
- Start with direct, respectful conversations and permission-based communities.
- Build useful public educational material around pricing and cost calculation, but do not pretend it is independent research if it promotes Calderform.
- Do not buy ads, memberships or lead lists before a repeatable conversion path exists.

## 30-day execution sequence

**Days 1–3**
- Finish competitor matrix for cleaning and mobile detailing.
- Prepare interview script and one-page product demo.
- Review live site against product reality and legal/commercial blockers.
- Check for genuine replies to the existing outreach; do not send premature follow-ups.

**Days 4–10**
- Conduct first two or three interviews if owners agree.
- Test the demo with fictional examples, then observe whether owners can complete a task without coaching.
- Capture objections, alternatives and price reactions without treating polite interest as demand.

**Days 11–20**
- Complete five interviews.
- Summarise patterns and contradictions.
- Decide whether JobDesk's differentiator is quoted-vs-actual, a niche workflow, or no compelling gap.

**Days 21–30**
- If evidence supports the problem, build one narrow improvement and test it with the same owners.
- If evidence does not support the problem, stop feature work and pivot the segment/problem.
- Only open paid sales after release quality and commercial readiness gates pass.

## Stop/go gates

Do not call the product validated based on compliments, page views, downloads, community likes or hypothetical willingness to pay.

Minimum directional evidence before a major JobDesk build:
- five interviews with genuine target owners;
- at least three independently describe the same recurring, consequential problem;
- at least two agree to test a real workflow with anonymised data;
- at least one shows meaningful commitment (for example, a paid pilot, deposit, or concrete purchase-intent step after seeing the actual product and price).

These are internal decision thresholds, not statistical proof of market demand.

## Source notes and caveats

Competitor feature/pricing claims are taken from public vendor pages and can change. Recheck them before any customer-facing comparison. Vendor testimonials, waitlist counts and claimed customer numbers are not independently verified here. Market statistics describe broad populations and do not estimate JobDesk's addressable market.

Last reviewed: 26 November 2026.


### Competitor pressure: mobile valeting and detailing — expanded scan

A second scan found several established or emerging products with substantial overlap:
- **Buff CRM** advertises a UK-detailer-focused CRM with customer/vehicle records, jobs, diary, quotes, invoices and reminders. Its published Lite price is £12.50/month plus VAT; Pro £25/month plus VAT; Max £50/month plus VAT. https://buffcrm.co.uk/ and https://buffcrm.co.uk/pricing/
- **AutoBook** advertises a free tier (limited quotes/jobs/clients), a Solo tier at £25/month and Business at £75/month, including quoting, bookings, deposits, invoicing and accounting features. https://www.autobook.pro/
- **HiveSuite** advertises a mobile-valeting platform with quotes, scheduling, invoicing, payments, routes, customer portal and reporting; published Solo price is £34.99/month including VAT. https://www.hivesuite.co.uk/mobile-valeting-software
- **ValetOS** advertises booking/diary, CRM, quotes and payment status from £39/month, with higher tiers at £49 and £64/month. https://www.valetos.co.uk/mobile-valeting-software
- **DetailPro** advertises booking, CRM, email reminders and invoices from £22.99/month; Pro is £44.99/month. https://www.mydetailpro.app/
- **Detailer Setup** publishes a free mobile-detailing job-profit calculator with price, labour, chemical, fuel/travel, card-fee and other-cost inputs. https://detailersetup.com/calculators/job-profit

Implication: a dedicated "DetailDesk" that simply quotes jobs, records customers, schedules bookings or calculates job profit would enter a crowded category. A cheaper one-off/offline approach might appeal to a narrow group, but this is unproven and not enough to justify a separate product.

### Updated portfolio decision

Do not currently split JobDesk into CleanDesk and DetailDesk. First identify one specific user group and one recurring workflow that competitors do not handle well. If the same core need appears in both cleaning and detailing, a configurable JobDesk may be more efficient than two separate products. If the needs differ materially, separate products may make sense later.

A credible potential wedge to test is not "another calculator" but **offline-first, exportable, low-admin job cost variance analysis for solo operators**. However, Detailer Setup already offers a free profit calculator and the all-in-one vendors advertise reporting. The proposed wedge therefore needs evidence of a concrete gap (for example, transparent actual-vs-quoted variance without subscriptions, account creation or a full CRM). Do not claim this gap exists until owners confirm it.

