# Live website content drift — 20 December 2026

Status: internal, read-only production observation. No production files or settings changed.

## Retrieval method and limits

- Public URL inspected: https://calderform.netlify.app/
- Retrieved with a fresh page scrape (maxAge: 0) on 20 December 2026.
- HTTP status: 200; content type: text/html; charset=UTF-8.
- The page was requested in a 390 × 844 mobile viewport. The extracted content and metadata were reviewed; no interactive browser testing, keyboard testing, or manual visual screenshot review is claimed.
- This is evidence of what the public page returned at the time of retrieval, not identification of the Git commit, Netlify deploy, or source branch that produced it.

## Confirmed public-page discrepancies

### P1 — Product availability and status are misleading

The live homepage's “Useful tools” section publicly lists:
- JobDesk as “Private testing”, describing estimates, saved job records and estimated-versus-actual tracking.
- Job Scope & Change Pack as a research prototype.
- Quote Follow-up Tracker as a concept under evaluation.
- Job Cost Review Sheet as private testing / not publicly available.

The page also says the company is developing a range of tools. This conflicts with the current approved operating decision: the free Job Pricing Calculator is the only public product; JobDesk remains private HOLD with no customer access, promotion or launch; the other concepts are discovery-only/private research and are not an active public product roadmap. Quote follow-up has specifically been rejected as a first-offer direction. The public page should not advertise internal concepts or imply they are part of a customer-facing product catalogue.

### P1 — Public privacy contact exposes an outdated personal mailbox

The footer's “Privacy contact” mailto points to the older personal Gmail address, not the owner-confirmed Calderform business mailbox. This conflicts with the approved contact route in the current website candidate and internal operating records. Do not repeat or promote the personal address in new public copy. The current candidate's business mailbox is not live merely because it exists in a draft branch.

### P2 — Canonical and Open Graph metadata point to the wrong hostname

The page's extracted metadata reports:
- Canonical URL: https://update-package.netlify.app/
- Open Graph URL: https://update-package.netlify.app/
- Retrieved source URL: https://calderform.netlify.app/

This is a live metadata mismatch. It is consistent with the earlier recorded production drift but was freshly observed on 20 December.

### P2 — Feedback wording is stale and conflicts with the live contact link

The FAQ says the best feedback route is still being developed and warns users not to submit customer records, personal data or confidential financial information through informal channels. The footer simultaneously exposes a privacy mailto address. The page therefore has no clear, accurate route for general product feedback and support. Do not promise a monitored mailbox or response time until the checking routine is agreed.

### Additional observations

- The live page continues to describe the calculator as free, browser-based and not saving or sending entered job figures. The retrieved page also correctly says the calculator does not determine VAT or tax obligations and that example prices are illustrative.
- The footer includes a Netlify promotional badge. This may be default platform branding, but it is visible public content and should be considered in the next authorised design/release review.
- No public privacy-notice or website-terms page link appeared in the extracted footer navigation. Internal drafts remain unapproved; this remains a release blocker.

## Required corrective sequence (not authorised actions)

1. Identify the actual Netlify production deploy and source commit. Do not assume main is live.
2. Prepare a corrected public candidate that presents only the free Job Pricing Calculator and removes all internal/private concept listings.
3. Replace the outdated privacy mailto with the approved Calderform business contact only after the release candidate and mailbox operation are confirmed.
4. Correct canonical and Open Graph metadata to the intended Calderform hostname.
5. Resolve the feedback wording and add approved privacy/terms links only after the legal operator, geographical establishment address, processing facts and ICO fee self-assessment are resolved.
6. Obtain an authorised Deploy Preview and perform actual browser/mobile/keyboard/clipboard/print acceptance.
7. Require explicit owner approval before merge, deployment or any public change.

## Release decision

**NO-GO — keep production unchanged.** The current live page contains material product-status, contact and metadata inconsistencies. The candidate branches are not a safe shortcut until production provenance and the existing legal/privacy release blockers are resolved. No customer access, paid offer, public publication, merge or deployment is authorised by this observation.
