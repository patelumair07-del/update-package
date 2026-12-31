# Calderform production source trace — 29 December 2026

**Scope:** Read-only trace of the live homepage against GitHub source and available Netlify/GitHub deployment evidence. No deployment settings, DNS, site content, access controls or production files were changed.

## Executive finding

The live homepage's authored HTML matches the current GitHub `main` homepage source, with Netlify-injected markup added around it. This is strong evidence that production is serving the `main` content (or an identical snapshot), but it does **not** establish the exact deployed commit or prove which branch is configured as Netlify's production branch. The authenticated Netlify site configuration and deploy record remain unavailable.

## Evidence captured

### Live response

- URL: `https://calderform.netlify.app/`
- Read-only fetch at approximately 08:32 UTC on 29 December 2026: HTTP 200; 43,646 bytes.
- The fetched HTML body was compared line-by-line with `origin/main:index.html`.
- The only differences were 755 bytes of Netlify-injected material: a hosting comment, Open Graph image metadata, and a Netlify HUD script. No authored homepage lines differed.
- Live source still contains the old product catalogue (JobDesk, Job Scope & Change Pack, Quote Follow-up Tracker and Job Cost Review Sheet), privacy mailto `patel.umair07@gmail.com`, and canonical/Open Graph host `update-package.netlify.app`.
- `/robots.txt` and `/sitemap.xml` both returned HTTP 404.

### GitHub source

- Repository default branch: `main`.
- Current `origin/main` commit at inspection: `c943fc0c99c8ed84432319d47347aa4e0df64e53` (`Restore calculator on default branch`, 4 December 2026).
- Root homepage blob: `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- `public/index.html` has the same blob SHA, confirming root/public homepage parity on `main`.
- `main`'s `netlify.toml` publishes `public/` and runs only `cp index.html public/index.html`; it does not run the 52-check calculator regression suite before publishing.
- The PR 33 candidate branch adds the regression test gate and stricter security headers. These candidate settings are not present in the current `main` configuration.

### Netlify/GitHub deployment evidence

- GitHub repository deployments API returned an empty list; it does not provide a production deployment record for this repository.
- The Netlify GitHub App has posted checks for the PR 25 head commit `5d5e7354c258abdef71a5f5f468598daf5b08831`. Those checks identify the Netlify project as `calderform` and link to deploy ID `6b23bb473dcbe9898f7aa20f`.
- For that deploy, Netlify reported one header rule processed successfully, no redirect rules, and “All files already uploaded by a previous deploy with the same commits.” This is not proof that the deployment is the current production deploy.
- The deploy-ID hostname and PR 25 preview hostname returned HTTP 401 with a Netlify login redirect. PR 33's conventional preview hostname returned HTTP 404. No authentication bypass was attempted.
- The latest PR 33 head commit `2c42e6a9a45c7504ccffaf296ab232c650f10dbe` has a successful GitHub Actions check, but no Netlify check run was present on that exact commit at inspection.

## Interpretation and limits

1. **High confidence:** the live authored homepage is byte-for-byte/line-for-line the current `main` homepage source; the only live additions are Netlify-injected markup.
2. **Not established:** the exact deployed Git commit, production branch setting, build log, deploy context, environment variables, and whether the current main snapshot is the precise source commit used by the live deployment.
3. **Not established:** whether the protected PR 25 deploy is a deploy preview, a branch deploy or another Netlify context. Its inaccessible page must not be bypassed.
4. The old live copy, incorrect canonical host, personal privacy mailbox and missing crawler endpoints remain production defects. The PR 33 candidate has not corrected production.

## Next safe actions

- Obtain owner-authorised access to the Netlify `calderform` site configuration and deployment history, then record production branch, deploy context, exact commit SHA and build log.
- Obtain an authorised preview route for PR 33 and perform real-browser acceptance. Do not bypass Netlify access controls.
- Keep PR 33 draft/unmerged and do not merge, trigger a production deploy, change Netlify settings or publish legal/contact changes without explicit approval.
- Treat `main` as the strongest current source match, not as a proven deployment provenance record.
