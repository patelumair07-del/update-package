# Product 03 — Scope & Change Record

**Date:** 9 December 2026  
**Status:** Private discovery prototype v0.1. Not a public product or launch commitment.

## Product hypothesis

Some small service operators may lose time or create disagreement when the original job scope, exclusions and later customer-requested changes are recorded across messages, notes and quote documents. A narrow scope/change record may help them produce a clearer written summary without adopting a full CRM or project-management platform.

This remains unvalidated. Do not claim that scope disputes are common or that this prototype prevents them.

## Prototype built

Source: `internal/prototypes/scope-change-record-v0.1.html`

The prototype currently supports:
- A short job label and original quoted amount.
- Original work included, exclusions and assumptions/access requirements.
- Up to 20 separately described changes.
- Positive price additions and negative credits.
- Automatic revised-amount calculation using integer pence.
- Print-ready record and copy-to-clipboard summary.
- Responsive layout and print stylesheet.
- No account, server, network request, local storage or persistent record.

The product is intentionally a single-workflow tool. It is not a quoting CRM, contract generator, invoice, payment service or legal document.

## Data and trust boundaries

- Inputs remain in the current page session; reload clears them.
- No customer names, addresses, phone numbers, payment details or other personal data are needed.
- User-entered content is rendered with `textContent`, not HTML injection.
- The prototype does not write to localStorage/sessionStorage or transmit information.
- The output explicitly says it is not a contract or proof of customer acceptance.
- Users must confirm scope, price, taxes and any required customer approval separately.

## Verification performed

Test file: `tests/scope-change-record.test.cjs`

- 25/25 tests passed in an isolated V8 execution using minimal Node built-in shims.
- Tests cover decimal-to-pence conversion, invalid precision, negative credits, zero/negative revised totals, amount ceilings, malformed change rows, aggregate limits, no-persistence/no-network static checks, safe text rendering and responsive/print stylesheet presence.
- The complete inline JavaScript passed syntax compilation in the same harness.

This is not a Node CLI run, real browser acceptance, mobile visual test, print-preview test or accessibility audit. Those remain unverified.

## Relationship to Calderform's other products

- **Free Job Pricing Calculator:** estimates a starting price from entered time and costs.
- **JobDesk:** private HOLD product for saved estimates and actual-cost recording.
- **Scope & Change Record:** separate document workflow for clarifying scope and recording variations.
- **Service Margin Review:** separate research hypothesis about reviewing repeat job types; do not duplicate JobDesk reporting.

The prototype should not be merged into JobDesk until user evidence demonstrates that the workflows are naturally used together. Do not fragment the product portfolio without evidence either.

## Evidence gate under the current no-contact decision

Customer interviews, observation sessions, surveys, recruitment and outreach are not authorised. Do not use the historical interview targets as active tasks.

Before reconsidering this prototype, use only permitted evidence:
1. Find multiple independent public examples describing a recent scope-change or exclusion problem, not generic opinions about the idea.
2. Record the actual workaround and the stated consequence where the source provides one.
3. Compare the workflow with free quote templates, spreadsheet tools and existing job-management products.
4. Separate independent operator accounts from vendor marketing, affiliate content and self-promotion.
5. Record negative evidence and cases where an existing tool already handles the task.
6. Treat unsolicited inbound feedback as optional evidence; do not prompt for personal or customer data.

A few anecdotes do not establish prevalence or willingness to pay. Do not build further, publish or offer this prototype unless a narrow, repeated gap is evidenced and the owner separately approves the next step.

## Current decision

Keep v0.1 private and use it only as a research artifact. No public download, customer access, pilot, payment or launch is authorised by this brief. JobDesk remains private HOLD.
