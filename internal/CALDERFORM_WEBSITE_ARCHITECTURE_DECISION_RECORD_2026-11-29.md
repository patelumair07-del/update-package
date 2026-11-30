# Calderform Website Architecture Decision Record
Date: 30 November 2026
Status: Internal decision; no merge or deployment authorised.

## Decision

Keep the production branch, Netlify production configuration, domain and published content unchanged.

Use PR #11 as the current working candidate for the next round of one-page catalogue and Calculator QA because it is based directly on current `main` and preserves the existing production build configuration. This is a working preference only; it is not a release approval.

Do not merge PR #9, PR #10 or PR #11 at this stage. Do not close the older PRs without an explicit repository housekeeping decision.

## Evidence reviewed

### Current production baseline
- Default branch `main` still has `netlify.toml` configured to publish `public/` and run `cp index.html public/index.html`.
- Root `index.html` and `public/index.html` on `main` have the same blob SHA, `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- The live site was previously fetched at `https://calderform.netlify.app/`; its canonical and Open Graph URLs point to the legacy `https://update-package.netlify.app/` hostname, which returns 404. The live page still has older margin wording. This mismatch must be resolved deliberately, not by deploying an untested branch.
- Authenticated Netlify site settings, latest production deploy commit, build availability and deploy logs have not been independently established in this review.

### PR #9 — multi-page isolated preview
- Branch: `calderform/storefront-preview-2026-11-28`.
- Open, draft, unmerged; 14 commits ahead and 63 behind current `main` at the 30 November comparison.
- Its `netlify.toml` preserves production publishing from `public/` and the existing copy command, while adding a Deploy Preview context that publishes `preview/`.
- It is structurally lower-risk than PR #10 for isolated preview testing, but its substantial divergence means it is not a current release candidate without a careful rebase/reconciliation.
- The PR's intended Deploy Preview has not been successfully browser-verified. The latest preview URL evidence available in the project concerned PR #10 and returned HTTP 401; PR #9 preview accessibility remains to be checked separately.

### PR #10 — multi-page production release candidate
- Branch: `calderform/storefront-release-candidate-2026-11-28`.
- Open, draft, unmerged; 21 commits ahead and 63 behind current `main` at the 30 November comparison.
- It changes the production publish directory from `public/` to `preview/`, removing the existing copy command. This is a production build-path change.
- Its own PR description records exhausted Netlify build credits and missing browser/mobile verification.
- The preview returned HTTP 401 in the earlier read-only fetch. Do not merge or deploy this branch.

### PR #11 — current one-page catalogue and Calculator work
- Branch: `calderform/customer-facing-catalogue-2026-11-29`.
- Open, draft, unmerged; now 28 commits ahead and 0 behind current `main`, across 16 changed files.
- It retains the current production `netlify.toml` behaviour because the branch is based on `main` and its changed-file list does not include `netlify.toml`.
- It corrects the Calculator's target-margin terminology and print-summary CSS in the isolated candidate, updates canonical/OG URLs and retains one `noindex,nofollow` directive.
- A cross-PR review found PR #8's existing contrast fixes were absent from PR #11. Relevant CSS-only improvements were selectively ported into PR #11, including field-help/eyebrow/availability colours, focus visibility for textareas and context-appropriate focus outlines on dark sections. The old PR #8 print stylesheet was not copied.
- Source-level colour calculations now pass the specific normal-text contrast pairs recorded in the Calculator QA addendum. Rendered browser/accessibility checks remain outstanding.
- GitHub reports no workflow runs and no commit status checks for the previously checked PR #11 revision; rerun checks against the latest head before any release decision.
- PR #11 is the preferred working branch for current content and QA only. It remains noindex and must not be merged or deployed without release approval.

## Why this decision

PR #9 is the safer *original architecture* for testing the multi-page concept because it isolates the preview directory from production publishing, but it is now significantly behind current `main`. PR #10 changes production publishing before operational and browser prerequisites are satisfied. PR #11 is the only candidate directly based on current `main`, has a simpler one-page structure and keeps production build configuration unchanged; it is therefore the least complicated working branch for completing current Calculator and catalogue QA.

A future multi-page design can still be chosen, but it should be rebuilt or reconciled against current `main` rather than merging an old divergent branch unchanged.

## Required gates before selecting a release candidate

1. Confirm the actual Netlify site, linked repository, production branch, build command, publish directory, latest deployed commit and deploy logs from authenticated Netlify settings.
2. Confirm whether a PR #9 Deploy Preview is accessible; do not treat an HTTP 401 preview as a visual QA pass.
3. Resolve Netlify build-credit availability without purchasing credits or changing billing unless separately authorised.
4. Test the selected page(s) in an allowed real browser on desktop and physical mobile.
5. Test navigation, Calculator calculations and validation, keyboard operation, clipboard fallback, print preview, responsive layout, zoom, reduced motion, forced colours where available and assistive-technology announcements.
6. Re-run source contrast calculations and verify the rendered text/focus states.
7. Confirm canonical and Open Graph URLs, robots meta/header behaviour, `robots.txt`, sitemap policy and the intended indexing date.
8. Review privacy, terms, trader identity/contact route and product availability wording.
9. Reconcile the multi-page catalogue with PR #11's current product stages and copy.
10. Obtain explicit approval before merging or deploying.

## Explicit non-actions

No PR was merged or closed. No production setting, domain, billing, Payhip listing, payment route or bank setting was changed. No public release or recruitment was initiated.


## Consolidation update — 30 November 2026

This section supersedes the earlier PR-count and housekeeping snapshot above.

### Single active storefront candidate
- PR #11 has been fast-forwarded from head `4e8ac260dccc4db7adcb32b15108ef8b63c51a74` to `1085c55d0359e5b877b80e17019a805d190ac46f`.
- This preserves PR #11's 43-commit history and adds the seven sequential commits from PR #13 followed by the one reset-state commit from PR #14. The compare API confirmed each ancestry relationship; no force update was used.
- PR #11 now contains the catalogue, internal readiness documents, Calculator accessibility/help associations and reset-state correction. It is 51 commits ahead and 0 behind `main`, with 19 changed files.
- PR #11 is open, draft, unmerged and reported mergeable. Its title is now “Calderform single-page release candidate — catalogue and calculator QA”.
- PRs #9, #10, #12, #13 and #14 were closed as superseded. Their branches and commit history were not deleted. PR #10's unsafe production publish-directory change is therefore kept out of the active release path.
- PR #11 remains the only active storefront candidate. It is not approved for merge or deployment.

### Consolidated-source checks
Exact `index.html` fetched from the updated PR #11 branch has blob SHA `5700e00c3ab98bf69fce66113a92ac834bab81d0`. Checks run against that exact fetched source:
- one inline script; JavaScript syntax compilation passed;
- no duplicate HTML IDs;
- no missing label targets;
- no missing `aria-describedby` targets;
- exactly one canonical URL, `https://calderform.netlify.app/`;
- exactly one `noindex,nofollow` directive;
- no legacy `update-package.netlify.app` hostname reference;
- Cleaning preset initially selected;
- Reset restores Cleaning selected state, clears the quote and recalculates;
- estimated total cost result is present;
- BigInt arithmetic remains in the Calculator source.

The root and `public/index.html` blobs are not identical in this branch. This is expected to be reconciled by the unchanged Netlify build command, which copies root `index.html` into `public/index.html` before publishing. The actual Netlify build has not been observed, so this is a configuration-level expectation, not a verified deployment result.

### Current release and preview position
- `netlify.toml` remains unchanged from `main`: publish `public/` and run `cp index.html public/index.html`.
- PR #11 retains the canonical URL and noindex safeguard for the intended Calderform domain.
- The default branch `main` still contains the legacy canonical `https://update-package.netlify.app/`; do not deploy from `main` without a deliberate correction.
- Netlify's authenticated project settings, linked repository, production deploy commit, build-credit availability and deploy logs remain unverified.
- A successful, accessible visual Deploy Preview has not been verified. An HTTP 401 Login Redirect is an access-protection response, not proof of a failed build or a successful visual QA pass.
- No production deployment, merge, Netlify setting change, billing change, Payhip change or public release occurred.

### Remaining gates
All real-browser, physical-mobile, keyboard, screen-reader, clipboard, print, responsive/zoom, forced-colours and reduced-motion checks remain outstanding. Customer-trust/legal/sales disclosures remain incomplete. JobDesk remains HOLD with JD-21 and full browser QA outstanding. Customer outreach remains paused.


## Local staging and production comparison — 30 November 2026

### Latest source state
- Zero-cost margin edge case fixed in root `index.html`: zero suggested price now reports margin as not applicable rather than `NaN%`. Pricing arithmetic unchanged.
- Exact root Calculator blob: `9f7a54da9b0959eccde1ffcc95b7c3b0fc3701f8`.
- Tracked `public/index.html` was stale (blob `2e42d035006bccf1a21856263d2cf1f4187233d9`). It has now been replaced with the exact root HTML, so root and publish-directory source blobs are identical (`9f7a54da9b0959eccde1ffcc95b7c3b0fc3701f8`). The existing Netlify build copy remains in place as a harmless consistency step.
- PR #11 latest known source update commit: `54954b150b0ccb8bce0807b861f16b3c618b2123` (followed by this architecture-record update).

### Chromebook staging and test evidence
- Connected Chromebook workspace: `/home/patelumzino/Calderform/release-candidate-pr11`.
- Exact root and public source were staged from GitHub, not copied from the stale `worktree/` snapshot.
- Netlify build-copy command executed locally; root and public files compared byte-for-byte successfully.
- Inline JavaScript syntax, duplicate IDs, label targets and `aria-describedby` targets passed static checks.
- A candidate-specific simulated-DOM harness passed 18/18 interaction/boundary tests and 50,000/50,000 deterministic BigInt reference vectors, including the zero-cost regression.
- Local HTTP preview is running at `http://localhost:8767/`; GET returned HTTP 200 and served the expected canonical, noindex, estimated-cost, accessibility and zero-cost-fix content.
- No Chromium/Chrome/Firefox binary or Playwright/Puppeteer/jsdom/happy-dom package is installed in the Linux container, so this is not real-browser QA.

### Live production comparison and deployment block
- Production `https://calderform.netlify.app/` returned HTTP 200 on 30 November 2026.
- Production response is 46,083 bytes; candidate is 46,709 bytes. They are not byte-identical.
- Production has the correct canonical and `noindex,nofollow`, but does not yet contain the new `estimated-cost` output, input `aria-describedby` associations, or the zero-cost margin correction. Therefore production is behind the candidate.
- PR #11 Deploy Preview still returns HTTP 401 (Netlify access protection). It cannot be visually verified through this session.
- Chromebook terminal has no Git, no Netlify CLI, and no `NETLIFY_AUTH_TOKEN` or `NETLIFY_SITE_ID`. No Netlify deployment was attempted. Do not install CLI, alter billing or deploy production without user approval and appropriate access.

### Release status
PR #11 remains open, draft and unmerged. Static and simulated tests are improved, but visual browser QA, preview access, authenticated Netlify settings/deploy verification, legal/support disclosures and explicit production approval remain gates. Production is unchanged. JobDesk remains HOLD and customer outreach remains paused.


## JobDesk scope-copy correction — 30 November 2026

A catalogue wording audit identified that “profit-tracking toolkit” could overstate JobDesk's scope. The product records job-level estimates and actual costs; this does not by itself establish complete net business profit after all overheads and tax. The customer-facing catalogue now says “estimate-to-actual cost tracking toolkit” and explicitly says JobDesk does not calculate complete business profit or provide cloud accounting. The FAQ now explains the same limitation and refers to the current single catalogue page rather than nonexistent separate product pages.

Latest root/public `index.html` Git blob: `84a5ad8e31fbd31eea36dea59202092b1ec0c697`.

Post-change validation on the exact staged source: 18/18 simulated-DOM checks; 50,000/50,000 BigInt reference vectors; JavaScript syntax; duplicate-ID, label and ARIA reference checks; forced-colours and reduced-motion presence; root/public byte identity; local HTTP preview content byte-identical to staged files. No real browser test. Production unchanged. PR #11 remains draft/unmerged; no deployment or sales activation.
