# Calderform production drift and candidate build verification — 17 December 2026

**Status: internal read-only audit. No deployment, Netlify setting change, merge or production write was performed.**

## 1. Candidate source verification

Fetched the exact PR #25 head `5d5e7354c258abdef71a5f5f468598daf5b08831` from `calderform/google-search-console-verification-2026-12-07`.

Exact Git blob IDs:
- `index.html`: `fa79112be9e439a3af813e5f740b1b983c5c1e1d`
- `public/index.html`: `fa79112be9e439a3af813e5f740b1b983c5c1e1d`
- `scripts/test-calculator.cjs`: `f4808fe60985fea54dcf60370004002e3e47c9eb`
- `netlify.toml`: `eccf03efc3cc75517b2a30ae09dfbac7f5db172d`
- `public/robots.txt`: `43a767390d1aa8c721e0e2dd1487fb2fe27b7210`
- `public/sitemap.xml`: `25292d5ba9c45b76c8e9d61bdcf89c99f34787e2`

The exact fetched files were copied to a new isolated QA workspace (not the existing project checkout) and run on the connected Linux machine with Node v24.22.3.

Results:
- `node scripts/test-calculator.cjs`: **39/39 passed** under native Node.
- Exact Netlify build command `node scripts/test-calculator.cjs && cp index.html public/index.html`: passed.
- Root and published homepage parity after build: passed.
- 10 additional native Node assertions covering verification metadata, canonical/OG URL, old-hostname removal, robots, sitemap and Netlify config: passed.
- Git blob hashes of the source files before build matched the fetched PR files. After the build, root and publish copies remained identical.

A separate earlier local snapshot contained only 38 cases and was stale; it was not used as the candidate's native 39-case result.

## 2. Live production read-only inspection

Live homepage: `https://calderform.netlify.app/`
- HTTP response: **200**.
- Live homepage SHA-256: `f635d5444a684737c44d1a16ba157f8b79633bd16431eddc8e78be1b9d5e669f`.
- Live homepage Git blob ID: `82053cc143cb4520bae7d3999254f788b079ace1`.
- Candidate homepage Git blob ID: `fa79112be9e439a3af813e5f740b1b983c5c1e1d`.
- Current `main` homepage Git blob ID: `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- The deployed homepage matches neither the current PR #25 candidate nor the current main homepage.

Observed production drift:
1. Canonical URL still points to `https://update-package.netlify.app/`, not the Calderform domain.
2. The new Google Search Console verification token is absent.
3. `/robots.txt` returns HTTP 404.
4. `/sitemap.xml` returns HTTP 404.
5. The live privacy-contact mailto link points to `patel.umair07@gmail.com`; the candidate uses the owner-confirmed Calderform business mailbox `calderform.digital@gmail.com`.
6. Live response headers include HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Referrer-Policy: strict-origin-when-cross-origin`. The sampled response did not include `Content-Security-Policy` or `Permissions-Policy`; do not assume candidate headers are live.

The production site is serving an older/different artifact. The exact originating deploy/commit was not established from available Netlify access. Do not guess which branch or commit Netlify published.

## 3. Deploy Preview and Actions

- Conventional PR preview `https://deploy-preview-25--calderform.netlify.app/` returns HTTP 401 and `X-Robots-Tag: noindex`: a preview endpoint exists but is access-protected from this inspection context. Do not disable protection or expose it publicly just to make automated inspection easier.
- A second guessed hostname returned 404 and is not treated as evidence of a preview.
- GitHub Actions run #155 (`50033203108`) was manually retried once. Attempt 2 also failed in approximately two seconds. The latest job record has `runner_id: 0`, empty `runner_name`, and an empty `steps` array. No job log was available. This indicates the run did not reach any workflow step; the precise infrastructure/account cause is not exposed by the available API. Do not assert that the test suite failed or assume a billing cause.
- Native Node test and local Netlify build evidence now exist independently of the unavailable hosted runner.

## 4. Release decision

**Keep PR #25 draft/unmerged and production unchanged.**

Do not merge or deploy until:
- Netlify's actual production deploy source/commit is identified.
- The protected preview can be reviewed using an authorised route.
- The business operator identity and geographical establishment address are resolved.
- The privacy notice, terms and actual email/hosting data handling are approved.
- The public privacy contact is corrected through the normal candidate review path, not an unreviewed production hotfix.
- Real browser/mobile, keyboard, clipboard and print acceptance is completed.

The current production drift should be treated as a release-readiness defect, not as proof of traffic, SEO indexing or customer impact.
