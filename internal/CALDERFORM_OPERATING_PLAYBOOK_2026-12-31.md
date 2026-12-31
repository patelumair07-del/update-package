# Calderform operating playbook — 31 December 2026

**Status:** Internal operating standard for a solo, zero-spend development phase.  
**Product boundary:** The free Job Pricing Calculator is the only public product. JobDesk remains private HOLD. TaxDesk and ParcelDesk remain discovery-only.  
**Release boundary:** PR 33 is draft and unmerged. Production is not to be changed without explicit owner approval.

## 1. Purpose

This playbook turns Calderform's current decisions into repeatable operating rules. It is deliberately small-business appropriate: no invented team, no assumed customer base, no paid software stack, no unnecessary admin system and no process that requires someone to pretend the business is further along than it is.

The current objective is to move from a technically credible website candidate to a legally and operationally ready public business presence, without spending money or creating commitments.

## 2. Operating principles

1. **Evidence before claims.** Distinguish source facts, automated test results, external public evidence, owner decisions and unresolved assumptions.
2. **One public product.** Only the free Job Pricing Calculator may be described as available.
3. **Preserve production.** Candidate work stays isolated. Do not merge, deploy, change DNS/Netlify, alter billing or modify production settings without explicit approval.
4. **Zero spend by default.** No paid provider, domain, hosting tier, address service, legal service, advertising or subscription without explicit approval.
5. **No unsolicited customer contact.** Do not conduct interviews, recruit testers, send cold outreach, post publicly, schedule calls or use personal social accounts as a research channel.
6. **No invented traction.** Never imply customer numbers, downloads, active users, traffic, sales, revenue, conversion, savings, testimonials or willingness to pay without reliable evidence.
7. **Minimise data.** Do not add analytics, tracking, accounts, form submissions, customer databases or uploads merely to create metrics.
8. **No sensitive publication.** Do not publish a residential address, private legal identity details or personal contact information without explicit approval.
9. **Test before claiming.** Record the exact commit, environment, command, outcome and known limits for every release claim.
10. **No feature expansion without a problem.** Avoid building a generic CRM, invoicing system, scheduler, all-in-one dashboard or a new SKU without verified need and approval.

## 3. Product operating boundary

### Public Job Pricing Calculator

The calculator accepts:
- Working time in hours.
- Hourly value of time.
- Other job costs.
- Target profit margin.
- Contingency allowance.
- Optional proposed selling price for comparison.

It displays:
- Estimated labour allowance.
- Other costs and contingency reserve.
- Suggested selling price.
- Estimated surplus before tax and unlisted costs.
- Estimated margin after reserve.
- Proposed-price comparison.
- Copyable and printable estimate summary.

It does not:
- Determine whether VAT applies or calculate VAT/tax.
- Calculate annual overhead allocation as a separate accounting process.
- Separately model staff, subcontractor, material or equipment ledgers.
- Save jobs, customer records or calculation history.
- Create invoices, binding quotes, payment requests or contracts.
- Replace accounting, tax, CRM, scheduling or job-management software.

### Private products

- JobDesk v0.10: private HOLD; no customer access, public deployment, sale, paid pilot or launch.
- TaxDesk and ParcelDesk: discovery-only; do not start implementation from this playbook.
- Do not add product cards, prices, waitlists or signup forms for concepts that are not approved.

## 4. Weekly solo operating cycle

Use this cycle when development resumes. It is a prioritisation guide, not a promise to complete every item every week.

### Block A — product integrity
- Read the current PR head and branch before editing.
- Confirm the only public product is still the calculator.
- Run the deterministic calculator suite.
- Review formula boundaries, rounding, input validation and stale-result behaviour.
- Check copy for scope, VAT/tax and surplus wording.
- Avoid feature changes unless a concrete defect is reproducible.

### Block B — technical release quality
- Run the SEO/crawler/publish-output checks.
- Run Playwright/Chromium hosted CI.
- Review all failed or skipped steps, not just the overall badge.
- Record exact commit SHA and run links.
- Inspect desktop, tablet and mobile layouts; do not claim manual visual review based on headless tests.
- Keep screen-reader testing distinct from keyboard and automated accessibility checks.

### Block C — business and legal readiness
- Advance one unresolved evidence item at a time.
- Keep provider settings, contracts and retention assumptions unverified until direct evidence is available.
- Do not write a privacy notice from generic assumptions.
- Do not publish a legal address until the operator/address decision is verified and approved.
- Do not pay an ICO fee or provider invoice without explicit approval.

### Block D — commercial evidence
- Review genuine inbound messages only if they exist and are available through an authorised source.
- Classify evidence without contacting people.
- Recheck public competitor pages only when the information affects a real decision.
- Do not translate desk research into claims about Calderform demand.
- Keep the product roadmap narrow.

## 5. Inbound enquiry and feedback handling

No response-time commitment is currently promised. The public mailbox is the approved route for enquiries, support, feedback, privacy questions and complaints.

When a genuine message arrives:

1. **Classify:** general enquiry, calculator feedback, product support, privacy request, complaint, legal notice or spam.
2. **Minimise:** do not request customer records, passwords, payment details or sensitive data unless it is genuinely necessary.
3. **Acknowledge carefully:** use plain language; do not promise a delivery date, fix, refund, outcome or response SLA that has not been agreed.
4. **Separate fact from opinion:** record the exact problem, browser/device if voluntarily supplied, steps to reproduce and whether the issue is blocking.
5. **Reproduce safely:** use synthetic example values; never copy another person's confidential customer/job data into development.
6. **Decide:** fix a reproducible defect, document a usability suggestion, explain an existing limitation or escalate a privacy/legal concern.
7. **Close:** state what was actually done; do not claim resolution until retested.
8. **Retain minimally:** do not create a customer database. Retention and deletion rules remain a legal/privacy blocker and must be confirmed before a formal policy is published.

### Feedback evidence scale

| Level | Evidence | How to use it |
|---|---|---|
| E0 | Assumption or developer intuition | A question to investigate, not a product requirement. |
| E1 | One unsolicited comment or one reproducible friction observation | Worth recording; not proof of a widespread need. |
| E2 | Multiple independent inbound reports with the same issue | Supports prioritising investigation; still not market-size evidence. |
| E3 | Repeated, independently corroborated issue plus reproducible workflow evidence | May justify a scoped improvement proposal. |
| E4 | Reliable behavioural or commercial evidence with clear provenance and permission | May support a business decision, subject to privacy and owner approval. |

Compliments, email opens, one-off suggestions and public competitor claims are not purchase intent.

## 6. Issue prioritisation

Use the following order:

1. Security, privacy, legal accuracy or risk of misleading visitors.
2. Broken calculator arithmetic or loss of a valid estimate.
3. Accessibility barriers and mobile layout failures.
4. Broken navigation, contact route, crawler metadata or publishing output.
5. Confusing product-scope or tax/VAT wording.
6. Reproducible usability friction.
7. Cosmetic refinement.

A feature request should not jump the queue merely because it is easy or interesting.

## 7. Change-control and quality loop

Every meaningful code change follows:

1. **Inspect:** read current source, tests, configuration and the relevant history.
2. **Baseline:** identify exact starting commit and existing behaviour.
3. **Define:** state the defect or user problem and the smallest safe change.
4. **Implement:** isolate work on the candidate branch; preserve unrelated behaviour.
5. **Test:** run targeted tests, full deterministic regression, publishing checks and hosted browser suite.
6. **Review:** inspect the diff, security implications, mobile layout and user-facing wording.
7. **Fix:** address every discovered regression.
8. **Retest:** repeat affected tests and the full suite when the change affects shared logic.
9. **Record:** document exact commit, evidence, limitations and remaining issues.
10. **Gate:** no merge or deployment without explicit approval.

Do not use a green CI run as proof of legal compliance, production deployment or manual accessibility acceptance.

## 8. Privacy and security incident handling

If a suspected disclosure, unauthorised access, unexpected data transmission, malicious page change or security defect is found:

- Stop the affected change or release activity.
- Preserve relevant evidence and exact timestamps/commit IDs.
- Do not delete logs or rewrite history to hide the issue.
- Identify what information may be involved, where it went and who could access it.
- Do not send the affected data into unrelated tools or public issue threads.
- Do not make a public notification or legal conclusion from incomplete facts.
- Escalate for appropriate legal/privacy advice when the facts warrant it.
- Do not claim the calculator is fully private merely because its own source does not store entered figures.

## 9. Commercial decision rules

A new product or paid offer requires all of the following before implementation or publication:
- A clearly described problem supported by evidence stronger than an assumption.
- A defined audience and workflow.
- A reason the existing free calculator or established alternatives do not already solve it.
- A narrow scope and measurable acceptance criteria.
- A support and privacy impact assessment.
- A credible free/low-cost delivery path.
- An explicit owner decision to proceed.

A product idea does not become approved because a prototype exists.

## 10. Current release gates

| Gate | Current state | Required proof |
|---|---|---|
| Calculator arithmetic | Automated regression and 10,000 deterministic cases pass on prior candidate revisions | Fresh run on exact latest commit. |
| Headless browser acceptance | 10/10 checks passed on earlier candidate revisions; latest expanded suite is being verified | Fresh push and PR CI on exact latest head. |
| Manual visual review | Not recorded as complete | Inspect authorised candidate preview at desktop/tablet/mobile sizes. |
| Screen-reader acceptance | Not recorded as complete | Manual assistive-technology review; automated checks are not a substitute. |
| Preview access | Conventional PR 33 URL previously returned 404 | Authorised, working preview URL and access. |
| Production provenance | Live content strongly matches main, exact deployed commit/config unverified | Authorised Netlify deploy record and production branch setting. |
| Legal operator/address | Blocked | Verified legal operator and approved establishment address. |
| Privacy notice | Blocked | Verified hosting/mailbox data map, purposes, lawful bases, retention, rights and contact route. |
| ICO fee | Not assessed | Complete official self-assessment from actual processing facts; owner approval before any payment. |
| Support/complaints | Contact route exists; internal process and retention need confirmation | Approved operating process and privacy-compatible retention. |
| Owner release approval | Not granted | Explicit approval before merge/deployment or public commitments. |

## 11. Current priority order

1. Verify the 60-check deterministic suite on the exact latest candidate commit.
2. Record fresh push and pull-request CI outcomes, including the 11-check browser suite.
3. Reconcile README, PR description and internal QA records with the latest exact commit.
4. Continue the legal/privacy evidence map without inventing missing facts.
5. Obtain authorised Netlify access and a working candidate preview when the owner is ready to provide access.
6. Complete manual visual and screen-reader review only against an inspectable preview.
7. Keep the calculator as the only public product; do not expand JobDesk or introduce paid services.
8. Seek explicit release approval only after all mandatory gates have evidence.

## 12. Current status snapshot

As of 31 December 2026:
- Repository visibility is public.
- PR 33 is open, draft and unmerged.
- The latest recorded application-code head at the time of this update is 2c935b498e14c8e409ecc346c295b71a6fe1e136; it passed 60 deterministic checks and 11 hosted browser checks in both push and PR CI.
- The candidate remains separate from production.
- No deployment, merge, payment, customer access, customer outreach or public commitment is authorised by this playbook.
- The exact latest expanded-test CI result must be read from GitHub Actions before claiming it passed.

This document is an internal working standard, not a customer policy, legal opinion or compliance certificate.
