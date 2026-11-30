# Calderform PR #11 source audit — 30 November 2026

## Scope
Read-only inspection of `index.html` from branch `calderform/customer-facing-catalogue-2026-11-29`. This audit does not certify the deployed production build and does not replace real-browser, accessibility, or end-to-end testing.

## Exact source
- Git blob SHA: `c07b28371c47e77a74a3e02c1a8cbcd806f9e64c`
- Latest content update commit: `5bf393b21e0d6f53323e986d4e335c8177366f02`
- Repository: `patelumair07-del/update-package`
- Branch: `calderform/customer-facing-catalogue-2026-11-29`
- File: `index.html`

## Checks performed
- Exact source re-fetched from the current PR branch on 30 November: blob SHA matches the value above.
- Inline JavaScript parse check using JavaScript function compilation: PASS (one inline script block).
- Duplicate HTML IDs: none found.
- Explicit label targets: all referenced IDs exist.
- Canonical URL: `https://calderform.netlify.app/`.
- Robots directive: exactly one `noindex,nofollow` directive (retaining beta search exclusion).
- Overhead guidance: explicitly tells users to include an appropriate overhead allocation in “other costs” if they want overheads covered, and states that the calculator does not estimate overheads.
- Formula snippets checked after the copy-only update: unchanged.
- Customer feedback route: NOT IMPLEMENTED. FAQ still says the feedback route is being developed.
- Privacy information: NOT IMPLEMENTED as a dedicated notice. Footer currently offers only a mailto privacy enquiry link.

## Findings and priorities

### CF-WEB-01 — No operational customer feedback route (P1, release-readiness)
The public FAQ says the feedback route is still being developed. Customers currently have no clearly defined route to report a Calculator defect or suggest an improvement. Do not add a data-collecting form until the operator has chosen a support mailbox, retention approach, privacy wording and abuse controls. A minimal mailto route with a clear instruction not to include sensitive/customer information is a lower-complexity interim option, but the address must be deliberately confirmed first.

### CF-WEB-02 — No customer-facing privacy notice (P1, legal/trust)
The footer's “Privacy contact” mailto link is not a privacy notice. Before broader promotion or collecting feedback, document the actual data flows: hosting logs, any analytics/cookies, contact email handling, retention, lawful basis, rights and contact route. Do not publish a generic template that asserts unverified practices.

### CF-WEB-03 — Pricing guidance did not explicitly explain overhead entry (P2) — RESOLVED IN CANDIDATE
The guide now tells users to include an appropriate overhead allocation in “other costs” if they want overheads covered, and states that the calculator does not estimate overheads. The underlying pricing formulas were not changed. The revised source passed the repeat JavaScript syntax, duplicate-ID and label-target checks.

## Product and test boundaries
- The Calculator has no account requirement and the source does not submit or persist entered job figures.
- No claim is made here about hosting-provider logs or other infrastructure data beyond the fact that the page is hosted.
- This audit did not run Chrome, keyboard-only testing, screen-reader testing, clipboard permission tests, print preview, mobile-device testing, or a real Netlify deploy.
- This audit did not inspect the exact production deploy commit.
- PR #11 remains draft/unmerged; production must not be changed on the basis of this audit.

## Recommended next actions
1. Keep `noindex,nofollow` while the site is a beta.
2. Confirm a dedicated support contact address before changing the public support copy.
3. Draft the privacy notice from verified infrastructure and business practices.
4. Recheck the revised overhead explanation in real-browser and customer-comprehension testing.
5. Obtain an exact working checkout and complete real-browser, accessibility, clipboard, print and mobile tests before release approval.
