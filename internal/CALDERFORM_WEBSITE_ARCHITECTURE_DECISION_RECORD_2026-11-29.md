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
