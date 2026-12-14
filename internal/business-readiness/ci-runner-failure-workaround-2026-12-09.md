# Calderform — CI runner failure workaround
**Prepared:** 9 December 2026  
**Status:** Internal engineering record. No merge or production deployment.

## Observed failure

The PR #25 GitHub Actions workflow creates a workflow run and a job, but the job response consistently reports:
- status: completed
- conclusion: failure
- steps: null
- logs_url: null

The GitHub job-log endpoint has returned a missing log object (BlobNotFound). No checkout, diagnostic, Node test or Python verification output is available.

This is materially different from a test assertion failure. There is no evidence that the test command ran.

## Workaround attempted

Changed .github/workflows/calderform-site-checks.yml on the PR branch:
- Replaced ubuntu-latest with pinned ubuntu-22.04.
- Added a 10-minute job timeout.
- Added an initial diagnostic step that prints runner OS/architecture, Node version, Python version and workspace path.

Commit:  ba7da33736f7b526a42c6fc15ea2e3eea79d8632

Both the push-triggered run and pull-request-triggered run were observed:
- Push run: 48302994775
- Pull request run: 48303009104

Both failed with steps=null and logs_url=null. The runner-image pin did not resolve the failure. No test result can be inferred.

## Root-cause assessment

Most likely failure layer: hosted runner allocation/initialisation or GitHub Actions job setup before step execution.

Not established:
- Whether the failure is a GitHub-wide incident, repository/account configuration, billing/minute limit, runner image issue or integration/API reporting problem.
- Whether the Node regression suite passes on the latest commit.
- Whether the Netlify build preview passes.

GitHub's public incident history records a resolved Actions disruption on 7 December 2026. This is background only; it does not prove the current failures share that cause:
https://www.githubstatus.com/history

## Safe fallback paths

### A. Netlify build gate — already configured
netlify.toml currently runs:
`node scripts/test-calculator.cjs && cp index.html public/index.html`

This is an independent execution path: a Netlify build should fail before copying/publishing the candidate homepage if the Node suite fails. It is not yet verified on a deploy preview for this PR. Do not call it passed until a real build log confirms the test output and build completion.

### B. Local Node execution — use when a networked terminal is available
From the repository root:
```bash
node --version
node scripts/test-calculator.cjs
```
Expected successful output ends with a PASS summary and the named case list. Record the exact commit SHA, Node version, case count and output. Do not describe a local mock-DOM run as real-browser testing.

### C. Hosted runner retry policy
Do not repeatedly rerun identical jobs. After a meaningful interval or once GitHub reports service recovery:
1. Retry one workflow run.
2. Check whether the diagnostic step starts.
3. If it starts, distinguish checkout, Node test, Python/SEO checks and Netlify output simulation.
4. If it again has no steps/logs, stop changing test code and investigate repository Actions settings, billing/usage and runner availability in the GitHub UI.

### D. Alternative runner image
Pinned ubuntu-22.04 has already failed before steps. Do not keep rotating standard Ubuntu aliases without evidence. A different OS or larger runner may have different availability but can incur higher cost or require different shell setup; do not switch blindly.

## Release gate

Do not merge PR #25 or deploy production until at least one of these produces auditable output:
- GitHub Actions completes all steps successfully; or
- A genuine Netlify deploy preview completes the build command and exposes its logs, followed by a separate browser review.

The local test evidence remains useful but does not replace a real build or browser acceptance test.

## Next actions

1. Inspect GitHub repository Actions settings and usage/billing in the GitHub UI if hosted jobs continue to fail before step startup.
2. Obtain one Netlify Deploy Preview for the PR branch without changing production.
3. If preview build passes, manually inspect calculator behaviour and metadata on the preview.
4. Keep the production site unchanged until the user explicitly approves the release.


## Follow-up attempt — after pinned runner and diagnostics

A subsequent metadata/favicon change triggered another push run:
- Run: 48303262491
- Job: 148300880780
- Conclusion: failure
- Steps: null
- Logs URL: null

This is the third observed failure after the runner pin/diagnostic attempt, and it still provides no test output. Do not change the calculator code to address this infrastructure symptom.

## Additional source checks on the current PR branch

After adding the favicon and social metadata, source checks returned:
- Root and publish homepage are byte-for-byte identical.
- `public/favicon.svg` exists and is linked from the homepage.
- Twitter summary card, title and description tags exist.
- Open Graph site name exists.
- Exactly one canonical URL remains and the old hostname is absent.

These checks were run against GitHub-fetched source content in the inspection script. They are not an executed Netlify build, hosted test suite or browser acceptance run.


## Runner pin reverted

The pinned ubuntu-22.04 attempt did not change the pre-step failure. The workflow has therefore been returned to the maintained ubuntu-latest image while retaining the startup diagnostic step and 10-minute timeout. This avoids keeping an older runner pin that provided no benefit. The failure remains unresolved.


## Diagnostic retry — 14 December 2026

After inspecting the current workflow source, one targeted retry of the failed job was performed to test whether the earlier pre-step failure was transient.

- Commit under test: `57909e25b33de5750a0d4800d6cf28151f2b042b`
- Workflow run: `48785935117` (run 119)
- Original job: `149986183156`
- Retry job: `151679534782`
- Retry result: completed / failure
- Retry step list: null
- Retry logs URL: null
- Direct job-log retrieval: HTTP 404, Azure Blob `BlobNotFound`

The workflow YAML was fetched and inspected at blob `e33f7f82ab3ad8ec11ba856d5a7578fe2441629f`. It uses `ubuntu-latest`, a 10-minute timeout and a first diagnostic step that should print runner OS/architecture, Node, Python and workspace. No evidence shows that this first step ran.

**Updated assessment:** the targeted retry did not resolve the failure and still produced no step output. This strengthens the assessment that the failure occurs before ordinary workflow steps, but does not identify whether the cause is GitHub runner allocation, repository/account Actions settings, billing/usage, or the connector's reporting path. Do not change application code or rotate runner images based on this result.

**Next useful investigation:** inspect the repository's Actions settings and billing/usage in GitHub's authenticated UI, and obtain an authenticated Netlify Deploy Preview/build log as the independent build path. Do not keep retrying identical jobs. PR #25 remains unmerged and production remains unchanged.
