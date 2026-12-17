# Calderform — Execution Review and Release Gates
**Date:** 8 December 2026  
**Repository:** `patelumair07-del/update-package`  
**Branch:** `calderform/google-search-console-verification-2026-12-07`  
**Status:** Internal evidence record. Not a release approval.

## 1. Current delivery state

| Area | Evidence-backed state | Release consequence |
|---|---|---|
| Free Job Pricing Calculator | 12/12 local Node/DOM-shim behaviour tests pass against the calculator JavaScript extracted from the branch homepage | Stronger regression evidence; real-browser/mobile/copy/print/accessibility checks remain open |
| SEO and crawler changes | Verification meta tag, canonical/OG URL, `public/robots.txt`, and `public/sitemap.xml` are present on the development branch | Not live until an approved deployment; Search Console ownership not confirmed |
| GitHub Actions | Run 48047727216 failed in ~2 seconds; job 147413129019 has runner ID 0, empty runner name and zero steps | Runner allocation/provisioning failure; workflow test code did not execute in hosted CI |
| Netlify build gating | Build command runs Node calculator tests before copying homepage to `public/` | Configuration/source inspected; production deploy and successful preview build not confirmed |
| Production site | Public beta homepage remains the previously inspected live version; live `/robots.txt` and `/sitemap.xml` returned 404 at inspection | No claim of SEO deployment or production verification |
| Legal/trust pages | Existing homepage has privacy-related explanation, but complete dedicated privacy, terms, support, complaints and contact routes are not established | Do not activate paid sales or collect customer data |
| JobDesk | Private testing only | HOLD; not for sale |

## 2. Calculator regression evidence

The corrected dependency-free Node harness now:
- registers the simulated form in the document lookup map;
- coerces assigned input values to strings, matching browser input behaviour more closely;
- runs the actual inline calculator script extracted from the branch homepage.

**Local result: 12/12 pass** on Node.js v22.16.0.

Coverage:
1. default estimate;
2. cleaning preset and pressed state;
3. detailing preset;
4. freelance preset;
5. zero-cost/zero-margin boundary;
6. one-penny rounding;
7. 90% margin boundary;
8. stale-result invalidation and copy/print disabling;
9. reset;
10. blank optional proposed-price prompt;
11. proposed-price comparison and stale invalidation;
12. invalid margin rejection without replacing the last valid result.

Limitations: this is not a real browser DOM. It does not prove actual clipboard permissions, print layout, browser validation fidelity, responsive layout, keyboard/screen-reader usability, or production equivalence.

## 3. GitHub Actions diagnosis

Latest run:
- Run ID: `48047727216`
- Job ID: `147413129019`
- Commit: `f9767a8b13a765cd95021c2b2f8acbb14599edf9`
- Workflow: `.github/workflows/calderform-site-checks.yml`
- Workflow state: active
- Job conclusion: failure
- Runner ID: `0`
- Runner name: empty
- Steps: empty
- Runtime: approximately two seconds

This is evidence that GitHub did not assign a hosted runner to the job. It is not evidence that Node tests or SEO checks failed. Do not repeat blind reruns or weaken the test workflow to disguise the infrastructure failure. Recheck runner allocation on a later commit or after GitHub Actions availability is restored. Keep the build gate in place.

## 4. Indexing decision — unresolved

The development branch currently allows crawling and points to a one-URL sitemap. An earlier source-readiness review had flagged the need to confirm a pre-launch noindex safeguard.

Before merge, the owner must decide whether the public beta should be discoverable through search engines now or remain noindex until commercial readiness. Do not infer this decision from the existence of a public website.

If indexing is approved:
- inspect the actual Deploy Preview;
- confirm production URL and canonical host;
- confirm crawler files and verification tag on the deployed response;
- then obtain explicit production deployment approval;
- only after production serves the verification tag should Search Console ownership be checked.

If indexing is not approved:
- revise crawler policy on the branch;
- test the resulting headers and HTML on the preview;
- ensure the sitemap and robots directives do not conflict with the intended noindex policy.

## 5. Business readiness gates

### Required before a paid launch
- Confirm the legal trading identity and the correct business contact route.
- Publish accurate privacy information, including controller identity, purposes, lawful bases, retention, processors, user rights and contact route as applicable.
- Publish clear terms, product description, delivery method, cancellation/refund information and support/complaints route.
- Verify consumer-facing claims against the actual product.
- Confirm payment, tax and record-keeping arrangements before accepting money.
- Complete real-device usability and accessibility testing.
- Establish a support process and defect response process.
- Obtain evidence from voluntary customer discovery; do not treat compliments, views or hypothetical interest as purchase validation.

No legal identity, postal address, phone number, support email, refund policy or compliance status is invented in this record. These must be confirmed from the owner and reviewed before publication.

### Calculator public-beta guardrails
- Keep it free and usable without an account.
- Keep claims limited to what the calculator actually calculates.
- Explain that the suggested price is an estimate based on user-entered values, not a guarantee of market price or profit.
- Explain margin versus markup accurately.
- Do not add analytics, forms, payment flows or data collection without explicit approval and a privacy review.

### JobDesk
- Remains private HOLD.
- No sales listing, payment activation or public launch.
- Complete real-browser save/reopen, export, backup/restore, multi-tab, print, accessibility and mobile tests before reconsidering release.

## 6. Change control

- PR #25 remains draft and unmerged.
- No production deployment was performed.
- No sales, payment, banking, analytics or customer-data collection settings were changed.
- No paid tools or subscriptions were activated.
- The current SEO branch must not be merged until indexing intent is resolved, the preview is inspected, and production release is explicitly approved.

## 7. Next execution sequence

1. Resolve the indexing policy.
2. Inspect the Netlify Deploy Preview and verify the built output.
3. Continue diagnosing the GitHub hosted-runner allocation failure without removing CI protections.
4. Add/verify dedicated business trust pages only after confirmed business details and policy decisions are available.
5. Run calculator real-browser desktop/mobile, keyboard, copy and print tests.
6. Keep JobDesk on HOLD until its exact release candidate passes its full browser QA board.
7. Re-review every change, rerun all available tests, and record evidence against the exact commit.

**Conclusion:** Calculator regression coverage has materially improved. The remaining blockers are hosted CI runner allocation, preview/production verification, indexing intent, real-browser QA and business trust/legal readiness. No release approval is implied.


## 8. Homepage accessibility structure follow-up

During a source-level structural audit of the homepage, the illustrative pricing card used an `h3` immediately after the page's `h1`, before the next `h2`. This created a skipped heading level in the document outline even though the card title was decorative content rather than a new page section.

Change made on this branch:
- Replaced the illustrative card's `h3` with a styled paragraph, preserving its visual presentation without incorrectly inserting a section heading.
- Added three regression checks to `scripts/test-calculator.cjs`:
  1. the first heading after the page `h1` must be an `h2`;
  2. every input, textarea and select must have an associated label;
  3. IDs must be unique and in-page links must resolve to existing IDs.

Post-change source audit:
- Heading sequence now begins H1 → H2 → H3, without the previous hero-card skip.
- Duplicate IDs: 0.
- Unlabelled form controls: 0.
- Broken in-page anchors: 0.

The new Node regression checks have been committed but have **not** executed in GitHub Actions because the hosted job again failed before runner assignment (run `48054325124`, job `147435772976`; runner/step data unavailable). The source-level checks above were performed against the fetched branch files. Do not report the expanded Node suite as passing until it runs successfully in a Node environment.


## 9. Production and preview re-audit — 8 December 2026

A fresh read-only fetch was performed against the public production host and the conventional Netlify PR preview address.

### Production response
- Homepage resolves at `https://calderform.netlify.app/` and still serves the Public beta homepage.
- The extracted page metadata reports canonical URL `https://update-package.netlify.app/`.
- Open Graph `og:url` also reports `https://update-package.netlify.app/`.
- The live homepage still contains the illustrative pricing-card `h3`, so the accessibility heading adjustment on the PR branch is not in production.
- `/robots.txt`: HTTP 404.
- `/sitemap.xml`: HTTP 404.

### Preview response
- Attempted `https://deploy-preview-25--calderform.netlify.app/`.
- Fetch returned HTTP 401 Unauthorized. The preview's actual rendered output could not be inspected.
- Do not infer that the preview build failed; this only establishes that the read-only fetcher could not access it.

### Latest hosted CI observation
- Run ID: `48054385430`.
- Job ID: `147435981609`.
- Job status: completed / failure.
- Job logs URL: null; steps: null.
- The run does not provide evidence that the workflow's Node or Python checks executed.

### Release implications
- The production canonical and Open Graph metadata are still inconsistent with the intended Calderform hostname.
- Production crawler endpoints are still absent.
- PR #25 contains source-level corrections, but the preview is not independently verified and the live site has not changed.
- Keep PR #25 draft and unmerged. Do not deploy or change indexing policy until the owner confirms whether search indexing should be enabled now or deferred.


## 10. Calculator cost-input clarity improvement — 8 December 2026

### Issue found
The pricing guide already advised users to include a fair share of overheads, but the calculator's main cost field referred only to products, travel and other costs. That mismatch could lead users to omit recurring business overheads when estimating a job.

### Change made
- Updated the field label to `Products, travel, overheads and other costs (£)`.
- Updated its helper text to explicitly tell users to include job expenses and a fair share of regular overheads, excluding their own labour.
- Added a regression assertion to `scripts/test-calculator.cjs` requiring both the field label and helper wording.

### Verification
- Fetched the committed homepage source from the development branch and confirmed both revised strings are present.
- Fetched the committed calculator test source and confirmed the new regression assertion is present.
- The change is wording-only; calculator arithmetic, input IDs, default values, and stored data shape were not changed.
- The new regression assertion has not been executed locally or in hosted CI. The connected Desktop Commander device is offline, and GitHub Actions continues to fail before exposing job steps or logs. Treat this as source-verified, not runtime-tested.

### Release status
- No production deployment or PR merge was performed.
- Public wording improvement is queued with the existing draft release, pending the outstanding indexing decision and successful build/test/preview verification.


## 11. Search indexing decision and release recheck — 8 December 2026

### Owner decision
The owner explicitly approved making the public Calderform beta indexable on Google now. This supersedes the earlier unresolved indexing-decision note in section 9.

### Current source policy
- Branch homepage contains the exact Google Search Console verification meta tag once.
- Branch canonical URL and Open Graph URL both point to `https://calderform.netlify.app/`.
- Branch `public/robots.txt` allows crawling and references the Calderform sitemap.
- Branch `public/sitemap.xml` is valid-looking XML and lists only the canonical homepage.
- No `noindex` directive was found in the branch homepage head.

### Fresh production and preview checks
- Production homepage still reports canonical and Open Graph URLs at `https://update-package.netlify.app/`.
- Production `/robots.txt` returns HTTP 404.
- Production `/sitemap.xml` returns HTTP 404.
- Conventional PR preview homepage, robots file and sitemap each returned HTTP 401 to the available inspection service. The actual preview output remains unverified; do not call this a failed build.
- PR #25 remains open, draft and unmerged. It is 25 commits ahead of main, with no commits behind at this comparison point.

### Latest CI result
- PR workflow run: `48069520416`.
- Job: `147488316003`.
- Job concluded failure; GitHub returned zero steps and no retrievable job log content.
- The failure still does not establish that the Node regression suite or Python SEO checks executed. Do not weaken the build gate or claim tests passed.

### Release rule
The indexing decision is now settled: index the public beta. This is not production-release approval. Keep PR #25 draft and unmerged until the preview can be inspected and the build/test gate has credible evidence. Obtain explicit approval before merging or publishing to production. Once the production homepage serves the exact verification tag, the owner can use the HTML-tag method in Search Console and press Verify.


### Follow-up inspection attempt
- A browser automation attempt was made against the PR preview to inspect its access-protection state and, if available, its rendered metadata.
- The automation did not start because the separate TinyFish wallet balance was below zero (`-$0.056`). No payment was made and no browser session ran.
- The connected browser tab reader also reported that the originating browser context is unavailable.
- These are inspection-tool access limitations, not evidence of a Netlify build failure.
- The current test source contains 16 named test cases (four source/accessibility checks and twelve calculator behaviour checks). The earlier "17" count included the test helper declaration and was not the number of cases.


## 12. Branch source audit — 8 December 2026

A fresh read-only audit was run directly against the latest fetched branch files. This is a separate source-level check, not a claim that GitHub Actions or the full Node test suite ran.

### Results: source-level observations recorded; numeric pass count withdrawn
1. Heading outline begins with H1 and the next higher-level heading is H2.
2. Main calculator cost label explicitly includes overheads.
3. Helper text explains a fair share of regular overheads.
4. All seven form controls have IDs.
5. All seven form controls have matching label targets.
6. All 30 HTML IDs are unique.
7. All 17 in-page anchors resolve to existing IDs.
8. Google verification token occurs exactly once.
9. Canonical URL is the Calderform Netlify hostname.
10. Open Graph URL is the Calderform Netlify hostname.
11. No noindex directive is present.
12. robots.txt allows crawling.
13. robots.txt references the Calderform sitemap.
14. Sitemap lists exactly the canonical homepage.
15. Netlify build configuration runs the regression harness before publishing.

The audit also confirmed separately that the test file contains exactly 16 named cases. The 12 calculator behaviour tests have a previously recorded local Node/DOM-shim pass; the four static test cases have not yet been run through that Node harness.

### Remaining limits
- This does not prove browser rendering, mobile usability, clipboard or print behaviour.
- GitHub Actions run `48069520416` still has no returned steps or retrievable logs.
- Netlify deploy preview remains inaccessible to the current read-only inspector (HTTP 401).
- Production still serves the old canonical/OG hostname and has no confirmed robots.txt or sitemap.

No production change was made.


## 13. CI runner fallback experiment — 8 December 2026

To test whether the failure was specific to the `ubuntu-latest` runner image, the workflow was temporarily changed to `ubuntu-22.04` and committed as `cdb4ff2da50b3f693ee9d8501afff602f58d104b`.

The resulting workflow run `48072060329` failed in the same way:
- Job `147497196918` concluded failure.
- GitHub returned no workflow steps.
- The job log URL was null and log retrieval was unavailable.

This makes an Ubuntu-image-specific problem less likely. It still does not identify the exact GitHub Actions infrastructure cause, and it does not show that any test command ran.

The experiment did not improve observability, so the temporary runner pin was reverted. The workflow is back on `ubuntu-latest` in commit `6bf029ab4e4fa9ea5457b11b74a4771d12aa8e5b`. No test gate was removed or weakened.


## 14. Public calculator privacy/data-flow source inventory — 8 December 2026

A read-only inspection of the current branch homepage source (`index.html`, 431 lines) was completed to establish what the public calculator itself appears to collect or transmit.

### Confirmed from the inspected homepage source
- Calculator inputs cover hours, hourly value, other costs, target margin, optional buffer and optional proposed price.
- Calculation and estimate rendering are performed by the page's embedded JavaScript.
- No `localStorage`, `sessionStorage`, `document.cookie`, analytics tags, tracking pixels, third-party script sources, `fetch()`, `XMLHttpRequest`, or `sendBeacon()` references were found in the inspected homepage.
- There is no customer account, signup, checkout or contact form in this page.
- Copy and print actions use the browser clipboard and print interfaces.
- The footer includes a privacy-enquiry mail link to a personal mailbox. Before business launch, decide whether to retain it or replace it with a dedicated business contact address. Do not publish a legal identity or postal address until the owner confirms the correct details.

### Important limitations
- This is a source-level inventory of the homepage only. It does not establish what Netlify or other hosting infrastructure records in access logs, what the browser/network stack transmits, or whether account-level hosting telemetry is enabled.
- The page's apparent lack of analytics code is not proof that the hosting platform collects no operational data.
- This does not constitute a completed privacy notice or legal-compliance assessment.

### Practical consequence
The free calculator currently appears to process its entered figures in the browser rather than submitting them to a Calderform application backend. The privacy notice still needs accurate information about the hosting provider, infrastructure logs, retention, contact details and any account-level telemetry before it can be finalized.


## 15. Latest CI and live-site recheck — 8 December 2026

### Latest observed workflow run
- Head commit: `7ae4d76d5e329a305b1f4fc97a56bb33eaa7e58b`.
- Workflow run: `48072216081` (run number 58).
- Job: `147497746028`.
- Job conclusion: failure.
- GitHub returned `steps: null` and `logs_url: null`; the log endpoint remains unavailable.
- No test output is present. The failure cannot be attributed to a test assertion from this evidence.

### Production recheck
The public homepage is reachable and still serves Calderform content, but its reported canonical and Open Graph URLs remain `https://update-package.netlify.app/`, not the approved Calderform hostname. The production `/robots.txt` and `/sitemap.xml` endpoints both still return HTTP 404.

The live homepage copy says calculator figures are processed in the browser and are not saved or submitted; it also acknowledges that hosting providers may process technical request information. This is consistent with the source inventory of the calculator page, but does not establish the hosting provider's precise log fields or retention period.

### Preview recheck
The PR #25 deploy preview still returns HTTP 401 to the available inspection service. Its rendered output remains unverified.

### Release state
PR #25 remains draft and unmerged. Production remains untouched. Do not press Verify in Search Console until the production homepage serves the exact verification meta tag and the production canonical/robots/sitemap outputs are corrected.


## 16. Independent calculator arithmetic property check — 8 December 2026

A separate arithmetic check was run against the integer-pence formula visible in the homepage source. It did not execute the page's DOM code or replace the Node regression suite.

- Evaluated 10,000 deterministic input combinations within the calculator's declared input bounds.
- Checked that labour is rounded up to the smallest whole penny that covers the time × hourly-value product.
- Checked that the contingency-adjusted cost is rounded up correctly.
- Checked that the suggested selling price is the smallest whole-penny amount meeting the selected target margin.
- Checked that the displayed reserve equals the difference between contingency-adjusted cost and pre-reserve cost.

Result: all 10,000 generated cases satisfied the arithmetic invariants.

This is useful formula-level evidence only. It does not establish that the browser UI, form validation, copy/print actions, mobile layout or hosted build work correctly. The actual Node test harness still needs execution in a functioning runtime.



## 17. Hosted CI pre-execution failure investigation — 8 December 2026

A further diagnostic pass was performed against the latest recorded workflow failure rather than changing the workflow commands.

### Latest job evidence
- Workflow run: `48073821870` (run number 62).
- Job ID: `147503384136`.
- Job status: completed.
- Job conclusion: failure.
- GitHub Actions job API returned `steps: null` in the run summary.
- A separate job-steps request returned an empty array.
- The job log URL was null.
- The workflow file was fetched from the PR branch and its YAML/step definitions are present: checkout, Node calculator regression tests, then Python SEO/crawler/build-output checks.
- The configured runner is back on `ubuntu-latest`.

### Diagnosis boundary
The job object exists, but no configured or implicit setup/completion steps were returned. Therefore the workflow's checkout, Node and Python commands did not execute in this run. This is a pre-step execution failure, not a demonstrated application/test failure.

A current GitHub Community report describes a closely matching symptom pattern (job fails immediately, runner ID 0, empty runner name, no steps and no logs). Community discussion suggests checking Actions billing/spending limits, repository or organization Actions restrictions, and GitHub Support if those settings are clear. This is diagnostic precedent, not proof of the cause in this repository.

### What was and was not changed
- No workflow edits were made during this diagnostic pass.
- No blind rerun was triggered.
- No build gate or test was removed.
- No repository setting was changed because the available GitHub connector does not expose repository Actions policy, account billing usage, runner assignment diagnostics or check-run annotations.
- No account-level restriction or billing issue is asserted without access to those settings.

### Next diagnostic action
An account owner or repository administrator needs to inspect:
1. Repository Settings → Actions → General: whether Actions and GitHub-hosted runners are permitted, and any organization-level policy inherited by the repository.
2. Account Settings → Billing and licensing → Usage/Budgets: Actions minutes, spending limits and any payment-related restriction for the run dates.
3. The failed run's summary annotations, if GitHub exposes a reason above/below the job graph.

If those checks show no restriction, provide GitHub Support with run IDs `48073821870` and earlier examples, job ID `147503384136`, the UTC timestamps from the run page, and the exact symptom: completed failure, zero steps, null logs URL. Only GitHub can inspect the server-side runner dispatch/provisioning telemetry.

**Decision:** preserve the workflow unchanged and do not spend more effort modifying calculator code to address a job that never starts. Resume CI diagnosis once account/repository policy evidence is available. PR #25 remains draft and unmerged; production remains untouched.


## 18. Follow-up CI run on the latest recorded PR head — 8 December 2026

After the previous diagnostic note was committed, GitHub automatically ran the workflow again for the updated PR head.

- PR head at inspection: `3d4e1a8fcc06cfb12d7c10370fedf571579a0d73`.
- Workflow run: `48074859055` (run number 64).
- Job ID: `147507026793`.
- Run conclusion: failure.
- Job conclusion: failure.
- Job-steps API: empty array.
- Job log URL: null; no job log artifact was retrievable.

This confirms the pre-step failure pattern continued on the latest PR head. It does not identify the root cause. The next evidence-bearing action is to inspect the check-run annotations for job/check-run ID `147507026793` in GitHub's web interface or through an authenticated API route with check-runs permission. The available repository connector rejects the check-run annotation endpoint, so no annotation text has been observed here.

A useful escalation packet for GitHub Support is: repository `patelumair07-del/update-package` (private), workflow `Calderform site checks`, runner label `ubuntu-latest`, run IDs `48073821870` and `48074859055`, job IDs `147503384136` and `147507026793`, plus the zero-step / missing-log symptom. Ask Support to identify the pre-run rejection or hosted-runner dispatch reason. Do not add spending or change repository visibility merely as a diagnostic shortcut.

**Decision unchanged:** no more source/workflow edits aimed at this symptom until annotations or account/repository settings identify a cause. Keep PR #25 draft/unmerged and production unchanged.


### Audit-count correction — 8 December 2026
The previous heading reported 13/13 source/build assertions while the numbered observation list contained 15 items. The underlying checklist did not preserve a sufficiently clear mapping between aggregate assertions and the split observations. The numeric pass count is therefore withdrawn rather than repeated. The listed source observations remain recorded as findings from that inspection, but should not be represented as a newly reproducible 15/15 test run.

## 19. Latest hosted CI observation — run 66

A new PR workflow run was present on the current branch when checked:

- Workflow run: `48078491888` (run number 66).
- Job ID: `147519784428`.
- Run status: completed.
- Run conclusion: failure.
- Job status: completed.
- Job conclusion: failure.
- Job-steps API: returned no steps (`steps: null` in the job summary).
- Job log URL: null.
- No Node, Python or Netlify build output was available.

This is consistent with the earlier pre-step failure pattern. It does not establish that any calculator assertion failed or that the workflow commands executed. No rerun was triggered and no workflow changes were made.

**Decision:** preserve the test gate, do not repeat blind retries, and keep PR #25 draft/unmerged. The next useful CI diagnostic remains evidence from GitHub Actions annotations or account/repository runner-policy settings. Production remains unchanged.


## 20. Calculator regression expansion — 8 December 2026

The committed regression harness now contains **22 named cases**: four static/accessibility checks and 18 calculator interaction cases.

Six additional cases cover:
- fractional labour below one penny, rounded up correctly;
- a 100% contingency reserve on a one-penny base cost;
- proposed prices below estimated costs, including the one-penny shortfall;
- proposed prices that cover costs but remain below the target;
- proposed prices exactly equal to the target; and
- a zero proposed price.

### Focused verification
- Executed the actual inline calculator JavaScript in a custom mock-DOM harness: **20/20 checks passed**. This covered all 18 interaction cases represented in the committed suite plus two supplementary checks for clipboard output and print invocation.
- Rechecked the branch source/configuration: **10/10 focused assertions passed**, including 22 named regression cases, the preset-state fix, unique IDs, labelled controls, in-page anchors, JS syntax, canonical/OG metadata, verification token, robots/sitemap alignment and the Netlify test-before-publish gate.
- This does **not** mean the committed Node test file itself ran under Node, and it is not real-browser, mobile or hosted CI evidence.
- The hosted GitHub Actions environment remains an unresolved pre-step failure. Do not label it as a calculator test failure.

Latest test expansion commit: `66f88c7f372d50d62784b5be67801fe2c201feda`.
PR #25 remains draft/unmerged. No production deployment or release approval has been made.


## 11. Expanded boundary regression tests and in-memory execution workaround — 9 December 2026

### New regression coverage committed
Seven cases were added to `scripts/test-calculator.cjs`:
1. Negative hours are rejected without replacing the last valid estimate.
2. Hours above the configured maximum are rejected.
3. Non-numeric input is rejected.
4. Fractional values that violate the 0.01 step are rejected.
5. Proposed quotes reject negative and over-precision values.
6. Maximum allowed inputs remain finite and calculate exactly.
7. Reset clears a previously entered proposed quote.

### Execution workaround
Because GitHub Actions repeatedly fails before starting any step and the connected Chromebook terminal is offline, the exact committed test script was executed inside an isolated V8 JavaScript environment. A minimal shim supplied only the Node built-ins the script requires (`assert`, `fs.readFileSync` and `vm.runInNewContext`); the actual inline calculator JavaScript was extracted from the current GitHub branch homepage and executed by the test harness.

**Result: 29/29 tests passed** against the current branch source. This includes all 22 existing cases and the seven new boundary cases. Exact fetched source identifiers:
- Homepage blob: `3d74ecb030e52d6843757eaa8f2d85f621363850`
- Test script blob: `cfa790717ef8835f374a4813e7e9a8679ac215a7`

This is a meaningful execution workaround, but it is not a Node CLI run, hosted GitHub Actions run, Netlify build or real-browser test. Do not mislabel it as any of those.

### Source/configuration verification
A separate source check against the same branch passed all 12 assertions:
- root and `public/index.html` byte-for-byte identical;
- favicon exists and is linked;
- Twitter summary card, title and description exist;
- Open Graph site name exists;
- exactly one canonical URL exists;
- old hostname absent;
- robots.txt references the canonical sitemap;
- sitemap contains the canonical homepage;
- Netlify build command retains the Node test gate.

### Latest hosted CI result
After the runner pin and diagnostic step, run `48303262491` / job `148300880780` again failed with `steps: null` and `logs_url: null`. No hosted test output exists.

### Release consequence
The calculator has stronger regression evidence and all 29 tests pass in the V8 workaround environment. Keep the PR draft and unmerged until a genuine Netlify deploy-preview build and browser acceptance review are completed. Production remains unchanged.

## Live production audit — 10 December 2026, second pass

A fresh Firecrawl fetch of the public homepage and both crawler endpoints was completed after the latest PR review.

### Confirmed live output
- `https://calderform.netlify.app/` returns HTTP 200 and serves the Calderform homepage.
- The homepage metadata still reports Open Graph URL `https://update-package.netlify.app/`. The PR branch root `index.html` and `public/index.html` both contain the corrected Calderform URL and no old hostname.
- `https://calderform.netlify.app/robots.txt` returns HTTP 404.
- `https://calderform.netlify.app/sitemap.xml` returns HTTP 404.
- The PR branch contains both crawler files. `robots.txt` points to the Calderform sitemap; the sitemap contains the canonical homepage.
- The public homepage says the free Job Pricing Calculator is the only currently available product and that no paid products or purchases are open.
- The public page also describes JobDesk as private testing, the Job Scope & Change Pack as a research prototype, the Quote Follow-up Tracker as a concept and the Job Cost Review Sheet as not publicly available. The page explicitly warns that these are not available to buy.
- The public FAQ says the feedback route is still being developed. No working public feedback/contact route was found in the homepage links.
- A Netlify promotional footer badge is visible in the live page. It does not appear in the fetched source snippet for the homepage; investigate the site plan/platform injection setting rather than deleting unrelated source content.

### Branch/source comparison
The current PR branch was fetched directly:
- `index.html` and `public/index.html` are identical (same Git blob SHA).
- The source includes the exact Google verification token once, corrected canonical/OG URL, and favicon/social metadata.
- `public/robots.txt` and `public/sitemap.xml` exist in the branch.
- `netlify.toml` publishes `public/` and runs `node scripts/test-calculator.cjs` before copying the verified root homepage into the publish directory.

This source state is not reflected in the current production output. Do not claim the SEO changes are live.

### Preview access and deployment evidence
- Netlify's PR check for deploy ID `6b1a70057b41be20095db8f9` reported the header rule succeeded, no redirect rules were processed, and changed files had already been uploaded by a previous deploy with the same commit.
- The Netlify deploy detail page returned HTTP 401 to the available read-only inspector and required account login. A public preview URL and rendered preview output were not recovered.
- The GitHub verification job `149040488279` failed with no steps and no log URL. A separate job-steps request returned an empty array. No workflow command output is available.
- Therefore, the existence of Netlify check events is confirmed, but a successful full build, preview URL, preview page content and real preview browser acceptance remain unverified.

### Current release blockers
1. Production still has the old Open Graph URL and missing crawler endpoints.
2. Public feedback/support route is not ready.
3. Netlify preview cannot yet be inspected from the available unauthenticated route.
4. Hosted GitHub Actions verification still fails before any step is exposed.
5. Legal operator identity, business contact details, privacy/terms/complaints and hosting-log disclosures remain unresolved.

No production change, merge, publication or Search Console verification was performed. Keep PR #25 draft and unmerged until the owner can inspect a real preview, approve the release and resolve the public trust route. The public calculator's existing browser test evidence does not substitute for preview acceptance.


## Live production audit — 10 December 2026, third pass

A fresh JavaScript-rendered fetch was performed against the public homepage and both crawler endpoints. This is a live content/metadata fetch, not a visual browser acceptance test.

### Confirmed live output
- Homepage: `https://calderform.netlify.app/` resolves and returns the Calderform page.
- The live canonical URL is still `https://update-package.netlify.app/`.
- The live Open Graph URL is still `https://update-package.netlify.app/`.
- `/robots.txt` returns HTTP 404.
- `/sitemap.xml` returns HTTP 404.
- The live page continues to state that the free Job Pricing Calculator is the only available product; paid products are not open for purchase.
- The live page's FAQ still says the feedback route is being developed. The public page extraction did not expose a customer feedback route.

### Candidate configuration compared with live output
- Current PR #25 branch: `calderform/google-search-console-verification-2026-12-07`.
- Current branch head checked: `690aa752a8583a055e7dc7a2709d06e0dc27bb04`.
- Candidate `netlify.toml` publishes `public/` and runs `node scripts/test-calculator.cjs && cp index.html public/index.html`.
- Candidate workflow runs on PRs targeting `main` and pushes to `main` / `calderform/**`, on `ubuntu-latest`, with a first diagnostic step before checkout.
- The candidate homepage/crawler files have not been reflected in the live site. The precise Netlify site-to-repository/branch configuration and the successful deploy commit remain unverified; do not assume that the current PR branch is the production deploy branch.

### CI retry and browser-test limitation
- A rerun was attempted for the failing workflow. The new job again exposed zero steps and no usable log output. This supports a pre-step runner/setup failure, but does not identify its root cause.
- A real-browser acceptance run was attempted against the public homepage, but the automation service refused to start because its separate wallet balance was -$0.05. No browser session ran. Do not report browser acceptance as completed.

### Release consequence
The candidate fixes remain unshipped and the live production defects remain open. Next evidence required: confirm the Netlify site's connected repository, production branch and deploy commit; obtain an authenticated deploy preview/build log; then test the preview in a real browser. Keep PR #25 draft and unmerged. Do not change production or claim SEO/crawler fixes are live.
