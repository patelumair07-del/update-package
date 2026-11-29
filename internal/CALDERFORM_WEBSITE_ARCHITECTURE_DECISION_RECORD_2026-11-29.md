# Calderform Website Architecture Decision Record
Date: 2026-11-29
Status: Internal decision; no merge or deployment authorised.

## Decision
Keep the current production branch and Netlify production configuration unchanged while the storefront options are evaluated. Use the PR #9 branch as the preferred isolated preview candidate for the multi-page storefront. Do not merge PR #10 or PR #11 at this stage.

## Evidence reviewed
- Default branch `main` still has `netlify.toml` configured to publish `public/` and run `cp index.html public/index.html`.
- PR #9 branch `calderform/storefront-preview-2026-11-28` retains that production build configuration and adds a `deploy-preview` context publishing `preview/`.
- PR #9 static audit fetched all six HTML pages (home, products, approach, who-its-for, FAQ and calculator). Each contained a `noindex,nofollow` robots meta directive. All referenced local pages and assets resolved in the repository. This is source-level evidence only; it is not a browser, accessibility, runtime or deployment test.
- PR #10 branch `calderform/storefront-release-candidate-2026-11-28` is seven commits ahead of PR #9. The branch comparison shows seven changed files: `netlify.toml` and canonical URL changes on the six HTML pages.
- PR #10 changes the production publish directory to `preview/`. Its own description records exhausted Netlify build credits and missing browser/mobile verification. It must remain on hold until these blockers are resolved and the preview is tested.
- PR #11 is a separate one-page catalogue branch based on the current root-page architecture. Its corrected canonical/OG URLs and noindex safeguard are branch-only; they are not live.
- Current live-site production source and authenticated Netlify settings have not been independently established in this review.

## Why this decision
PR #9 is the lowest-risk way to evaluate the redesigned multi-page experience because it preserves the production build configuration and confines the new site to Deploy Previews. PR #10 changes production publishing before its preview and operational prerequisites have been verified. PR #11 offers a simpler catalogue but should not be combined with the multi-page architecture without a deliberate content and navigation decision.

## Required gates before selecting a release candidate
1. Confirm the actual Netlify site, linked repository, production branch, build command, publish directory, latest deployed commit and deploy logs from authenticated Netlify settings.
2. Resolve Netlify build-credit availability without purchasing credits or changing billing unless separately authorised.
3. Obtain a functioning, authorised preview URL and test all six pages on desktop and mobile.
4. Test navigation, calculator calculations and validation, keyboard operation, clipboard fallback, print behaviour, responsive layout and accessibility.
5. Confirm canonical and Open Graph URLs, robots meta/header behaviour, `robots.txt`, sitemap policy and the intended indexing date.
6. Review privacy, terms, contact route and product availability wording.
7. Reconcile the multi-page catalogue with PR #11's current product stages and copy.
8. Obtain explicit approval before merging or deploying.

## Explicit non-actions
No PR was merged or closed. No production setting, domain, billing, Payhip listing, payment route or bank setting was changed. No public release or recruitment was initiated.
