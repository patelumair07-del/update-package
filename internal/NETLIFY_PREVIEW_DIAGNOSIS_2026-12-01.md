# Netlify preview diagnosis — 1 December 2026

**Scope:** Read-only diagnosis of why PR #15 does not have an accessible Deploy Preview.  
**Status:** Likely configuration blocker identified; Netlify dashboard state not independently rechecked in this pass.  
**Safety:** No Netlify settings, billing, deploys, production site, branch targets or PR merge state changed.

## Evidence checked

- Repository: `patelumair07-del/update-package`
- PR: #15, `calderform/multipage-site-revision-2026-12-01`
- PR base: `calderform/customer-facing-catalogue-2026-11-29`
- PR head at time of review: `39ad29935e23d865124585ea36b17c9433170be9`
- PR remains open, draft and unmerged.
- `netlify.toml` sets production publish to `public` and the `deploy-preview` context publish directory to `multipage`, with an empty build command. This is intended to keep production unchanged while previews use the new site.
- The expected URL `https://deploy-preview-15--calderform.netlify.app/` was previously checked and returned HTTP 404.
- GitHub's combined status endpoint returned no statuses for the reviewed head SHA. The available workflow-run connector also returned no PR-triggered runs for that SHA. This is **CI unconfirmed**, not a pass or failure.
- Project history records that Netlify deploys were previously paused because of operational-credit limits. That historical account state may still be relevant, but was not rechecked in the Netlify dashboard during this pass.

## Likely Netlify configuration issue

Netlify's current Deploy Previews documentation says a pull request's base branch must either be the site's production branch or a branch with branch deploys enabled. PR #15 currently targets the non-production feature branch `calderform/customer-facing-catalogue-2026-11-29`.

This is a concrete potential blocker: if branch deploys are not enabled for that base branch, Netlify will not create the PR Deploy Preview under its normal Git workflow. The 404 is consistent with no initial preview deploy having been created, but does not alone prove the precise cause.

References:
- https://docs.netlify.com/deploy/deploy-types/deploy-previews/
- https://docs.netlify.com/deploy/deploy-overview/

## Safe resolution order

1. In Netlify's read-only Deploys view, check whether PR #15 has any deploy record and inspect the latest status/log if present.
2. Check whether Deploy Previews are enabled and whether branch deploys are enabled for `calderform/customer-facing-catalogue-2026-11-29`.
3. Check whether the site's deploy queue is paused or blocked by operational credits.
4. Only after the account owner reviews the result, choose an approved path:
   - enable branch deploys for the PR base branch (a Netlify setting change); or
   - construct a clean preview branch based on the production branch, after a full dependency/diff review; or
   - use a separately approved free static preview host.
5. Keep the current production publish directory, production domain and production deployment untouched until explicit approval.

## Do not do

- Do not retarget PR #15 directly to `main`: the current branch is stacked on a feature branch and carries a larger dependency history.
- Do not merge, rebase or cherry-pick the stack automatically.
- Do not trigger a production deploy.
- Do not change billing or add credits.
- Do not treat the old PR #10 preview as evidence for PR #15.
- Do not remove `noindex,nofollow` from the candidate pages.
