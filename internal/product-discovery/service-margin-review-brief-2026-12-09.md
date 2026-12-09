# Calderform product 02 — Service Margin Review discovery brief

**Date:** 9 December 2026  
**Status:** Discovery brief only. No build or public product commitment.

## Purpose

Explore whether independent service operators need a lightweight way to compare the performance of repeat job types over time, using records they already keep. This is a possible adjacent product/workflow, not an assumption that the market wants another dashboard.

## Hypothesis to test

Some sole traders can price an individual job but struggle to see whether a category of work, service package or repeat job consistently produces the expected contribution after labour and direct costs.

The hypothesis is only worth pursuing if operators can show a recent example where comparing multiple jobs would have changed a decision.

## Intended user

A solo or very small service operator who completes repeatable jobs and already records at least some of:
- quoted or received revenue;
- labour time or labour value;
- materials/consumables;
- travel and other direct costs.

Do not assume every business records these fields consistently.

## Candidate outcome

A simple review that helps an operator:
1. group completed jobs by service type or template;
2. compare recorded revenue and entered costs;
3. identify recurring cost overruns or weak recorded surplus;
4. export the underlying figures for their own review.

The product must call results “recorded surplus” or “contribution after entered costs” unless the data model captures all relevant costs. It must not imply net profit or tax accuracy.

## Competitive and product boundary

- Do not reproduce a full accounting package, CRM, booking diary or invoicing system.
- Do not create a second calculator with a new name.
- Reuse JobDesk's local-first and exportable approach only if users value it.
- Keep all calculations transparent and allow users to inspect/export the source records.

## Discovery questions

Ask owners to describe:
- the last time they reviewed several completed jobs together;
- how they group jobs or service types today;
- which cost categories they can reliably record;
- what decision they made from the comparison;
- what their spreadsheet/accounting tool already does;
- where they still have to calculate manually;
- how often the gap occurs and what it costs them;
- what would make a separate tool unnecessary.

Do not ask whether they like this concept or whether they would buy it before establishing an actual recent problem.

## Go/no-go gate

Do not implement a separate product unless:
- at least five relevant owners have been interviewed;
- at least three independently describe the same recurring cross-job review problem;
- at least two can demonstrate their current workaround with anonymised examples;
- existing tools do not already solve the problem adequately;
- a narrow workflow can be tested without duplicating JobDesk or expanding into accounting.

If the evidence points to a feature inside JobDesk, keep it inside JobDesk instead of fragmenting the portfolio.

## Current decision

**Explore through interviews; do not build yet.** JobDesk remains the main product engineering priority. The existing Job Cost Review worksheet is a prototype/preview, not proof of demand or a released product.
