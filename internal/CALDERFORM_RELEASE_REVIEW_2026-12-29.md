# Calderform release review — 29 December 2026

Status: internal candidate review. Production remains unchanged.

## Work completed

- Reconnected to the authorised Penguin terminal and inspected the existing local Calderform clone.
- Found 35 tracked files staged as deletions in the old clone at /home/patelumzino/Calderform/pr25-live-head-20261215. Its staged state was left untouched; no reset, checkout or cleanup was run.
- Fetched PR 33 and created an isolated worktree from its exact head commit e2bb687b685d71261d3035d2c69b282d1e0010b9.
- Confirmed the isolated worktree starts clean and the existing 41-test regression suite passes.
- Expanded scripts/test-calculator.cjs from 41 to 52 named checks, including WCAG AA contrast coverage.
- Added checks for root/published homepage parity, canonical and Open Graph hostnames, robots.txt and sitemap.xml contents, favicon publication, one public product only, removal of internal product names, approved Calderform contact mailbox, absence of browser storage/network submission, and mobile single-column fallback.
- Added 10,000 deterministic combinations that independently verify the BigInt penny-rounding formula against the calculator output.

## Fresh production observation

- Public URL: https://calderform.netlify.app/
- Fresh fetch on 29 December 2026 returned HTTP 200.
- The public page still lists JobDesk, Job Scope & Change Pack, Quote Follow-up Tracker and Job Cost Review Sheet in its product catalogue.
- The public footer still links to the old personal privacy-contact mailbox.
- Canonical and Open Graph URL metadata still point to update-package.netlify.app.
- The FAQ still says the feedback route is being developed.
- The fetched mobile viewport was 390 by 844 pixels. Content and metadata were reviewed; this was not interactive browser or manual visual acceptance.

## Candidate state

- Base worktree was created from PR 33 head e2bb687b685d71261d3035d2c69b282d1e0010b9; the first fully QA-reviewed and pushed candidate was a3903499536e84db0cb98ceb419052870c13aabe; the current PR head is cd428624fc09e303e3525e88470e2412ca6bfc08.
- Candidate homepage root and public copy were identical at baseline; both were updated together for the contrast improvements and parity was rechecked after the change.
- Candidate source already presents the free calculator as the only public product, uses the approved Calderform business mailbox, and has the Calderform canonical and Open Graph URLs.
- Candidate crawler files point to the Calderform homepage and candidate Netlify config runs the regression suite before copying the homepage.
- None of these candidate corrections are live merely because they exist in a branch.

## Verification results

- Node.js v24.22.3 regression suite: 52/52 passed.
- Included in the suite: 10,000 deterministic arithmetic combinations; all matched the independently calculated integer-pence result.
- Root/published homepage parity: passed after the homepage contrast update.
- WCAG AA small-text contrast checks: 11 foreground/background pairs verified at 4.5:1 or higher; low-contrast labels and the dark-section eyebrow were corrected.
- Local static HTTP smoke: homepage, robots.txt, sitemap.xml and favicon.svg each returned HTTP 200; an unknown path returned HTTP 404.
- Sitemap XML parsed successfully and robots.txt referenced the canonical sitemap.
- Syntax check: passed.
- The original 41 functional/layout tests remain included.
- Real browser binaries, Playwright, Puppeteer, jsdom and happy-dom were not available in this environment. No interactive browser or accessibility acceptance is claimed.
- GitHub Actions run 52480843180 (run 166, event `push`) completed with conclusion `success` for the exact PR 33 head `1bccd028e7d61d1b4603bae023f45247a6143ee2`. Its single job, `Verify SEO metadata and Netlify output`, completed successfully; the runner-startup diagnostic, checkout, regression-test step and SEO/crawler/Netlify-output verification step all passed. This confirms hosted GitHub Actions CI, not a Netlify deployment or browser acceptance.

## Preview and hosted CI availability

- Hosted CI: **PASS** — [GitHub Actions run 52480843180](https://github.com/patelumair07-del/update-package/actions/runs/52480843180), run 166, completed successfully for candidate commit `1bccd028e7d61d1b4603bae023f45247a6143ee2`. The only job and all listed steps passed.

- PR 33 preview URL checked: https://deploy-preview-33--calderform.netlify.app/ returned HTTP 404 with Netlify “Site not found”; no rendered candidate preview was available.
- The latest exact-head GitHub Actions run is confirmed successful. The separate legacy commit-status endpoint may still report zero status entries; use the completed Actions run/job as the hosted CI evidence.
- A second direct read-only HTTP audit at 08:19 UTC on 29 December 2026 returned HTTP 200 and reconfirmed the old catalogue, old personal privacy mailbox, and incorrect canonical hostname. The conventional PR 33 preview still returned HTTP 404. The authenticated Netlify deploy/source configuration remains unavailable through the connected tools.

## Release blockers

1. Identify the actual Netlify production deploy and exact source commit.
2. Obtain an authorised, inspectable deploy preview and run real browser, mobile, keyboard, clipboard and print acceptance.
3. Resolve legal operator/public establishment details without exposing a residential address without approval.
4. Complete and approve accurate privacy, terms, complaints and support information.
5. Complete the ICO data-protection-fee self-assessment and record the outcome.
6. Confirm the public contact mailbox operating process without promising an unapproved response time.

## Release decision

**NO-GO.** Keep production unchanged. PR 33 remains draft/unmerged. No merge, deploy, billing change, customer access, payment or public commitment was made during this pass.

## Fresh UK legal-readiness source check — 29 December 2026

This is a source check for release planning, not legal advice or a completed compliance assessment.

### Electronic Commerce Regulations

Regulation 6 of the Electronic Commerce (EC Directive) Regulations 2002 requires an information-society service provider to make its name, geographical establishment address and effective contact details (including an email address) easily, directly and permanently accessible. The current legislation page shows the provision as amended on 7 May 2026.

- Official source: https://www.legislation.gov.uk/uksi/2002/2013/regulation/6
- Current amended text: https://www.legislation.gov.uk/uksi/2002/2013/body/2026-05-07

The business email is confirmed, but the public legal operator name and geographical establishment address are unresolved. A privacy/contact email alone does not complete this requirement. Do not publish a residential address or invent a substitute address.

### ICO data protection fee

The ICO says organisations, including sole traders, that use personal information generally need to pay the data protection fee unless an exemption applies. The ICO's self-assessment determines whether a fee is due and which tier applies. Its current guide lists three fee tiers; the micro-organisation tier is £52, but Calderform's exemption and tier have not been assessed or recorded.

- Self-assessment: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/
- Exemptions: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions
- Fee guide: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/

Do not claim that Calderform is exempt, registered or paid. Complete the official self-assessment and retain the result before making a public compliance statement.

### Privacy information

The ICO's small-organisation guidance says a privacy notice should explain the organisation's contact details, personal-data categories, sources, purposes, lawful bases, recipients, retention, individual rights and complaint route. The ICO also says a website privacy notice is needed where the website is mainly how clients and customers find the organisation. The relevant guidance notes that it is under review following the Data (Use and Access) Act, so recheck it before final publication.

- Privacy notice content: https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it/
- Website privacy notice guidance: https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail

The calculator's entered figures are processed locally and are not submitted by the calculator. That does not establish that the website operator processes no personal data: hosting request logs and any email enquiries may involve personal information. The final notice must describe the real hosting and mailbox arrangements, purposes, recipients and retention rather than making a blanket “we collect no data” claim.

### Current legal-readiness decision

- Business contact email: confirmed for public contact.
- Legal operator name and geographical establishment address: unresolved.
- ICO fee self-assessment: not recorded complete.
- Hosting-provider logging, retention and controller/processor facts: require confirmation.
- Privacy notice and terms: internal drafts only; not approved or published.
- Complaints/support handling and response process: not finalised.

These remain release blockers. No paid launch, customer account, payment flow or deployment is authorised by this review.


## Additional disclosure regression guard

A 52nd named regression check now protects the public statements about local-only calculator processing, hosting request logs, VAT/tax scope, the approved contact mailbox, and the absence of a promised response time. It verifies the public enquiry and calculator-feedback routes all use the approved Calderform mailbox.


## Commercial readiness update — 29 December 2026

Added [Calderform Commercial Landscape Brief](CALDERFORM_COMMERCIAL_LANDSCAPE_BRIEF_2026-12-29.md) and a noindex HTML reading copy. Current public calculator competitors include MMD Solutions, Tradie Business Base and Buff CRM; broader cleaning/service suites include Cleenie and ServiceM8. The scan confirms that free/no-signup job calculators are not unique and that the calculator should remain an honest acquisition utility, not be treated as a defensible standalone business. No segment preference, demand, pricing or willingness to pay is established. No customer interviews/outreach were performed; the 8 December owner decision restricting evidence sources remains in force. JobDesk remains HOLD.


## Production source trace update — 29 December 2026

A read-only comparison of the live homepage against GitHub source materially narrowed the provenance question. The live authored HTML matches `origin/main:index.html` line-for-line; the 755-byte difference consists only of Netlify-injected hosting comment, Open Graph image metadata and HUD script. The current `main` commit is `c943fc0c99c8ed84432319d47347aa4e0df64e53`, and its root and `public/index.html` share blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`. `main`'s Netlify build command only copies the homepage and does not run the candidate's 52-check regression gate.

GitHub's deployments API returned no records. A Netlify App check on PR 25's head identifies the Netlify project as `calderform` and links to deploy ID `6b23bb473dcbe9898f7aa20f`, but the linked deploy/PR 25 preview requires Netlify login (HTTP 401); PR 33's conventional preview remains HTTP 404. PR 33's latest head has successful GitHub Actions CI but no Netlify check. Therefore the live content's match to `main` is strong evidence, not proof of the exact deployed commit or production-branch configuration. No access-control bypass was attempted.

The full evidence and limitations are recorded in [Production Source Trace](CALDERFORM_PRODUCTION_SOURCE_TRACE_2026-12-29.md). The release blocker is now narrower: obtain authorised Netlify site/deploy access to verify production branch, exact commit and build log, then obtain an authorised PR 33 preview for browser acceptance. Production remains unchanged; PR 33 remains draft/unmerged.

## Legal/privacy evidence register update — 29 December 2026

Added `internal/CALDERFORM_LEGAL_AND_PRIVACY_EVIDENCE_REGISTER_2026-12-29.md`. It records the candidate source inspection, distinguishes client-side calculator behaviour from unverified host/mailbox processing, and tracks the legal operator/address, ICO fee, privacy notice, cookies, retention and complaints dependencies. The candidate homepage source contains no explicit storage API, cookie access, analytics library, external script, iframe, form endpoint or network submission API; contact/feedback is a user-initiated `mailto:` link. This is source evidence only, not proof of runtime network traffic or Netlify/Gmail data handling.

Official ICO pages checked on 29 December confirm that sole traders using personal information generally need to pay the data protection fee unless an exemption applies, and that the self-assessment is the route to determine the outcome. No exemption or payment is assumed. The ICO privacy notice generator records a general-business update on 7 July 2026; the ICO's SME privacy and cookie guidance pages say they remain under review following the Data (Use and Access) Act 2025.

No legal identity/address was invented or published; no residential address was exposed; no ICO declaration/payment, hosting change, mailbox change, public copy change or production deployment was made. Legal/privacy readiness remains a release blocker.


## 10. Latest candidate verification — 29 December 2026

The isolated worktree `/home/patelumzino/projects/calderform-week-20261229` was rechecked against the current PR 33 head `ed9d93fac6aa282fa7022d816e8c6f98afdc88d1`.

- Git worktree started clean on local branch `calderform/website-content-correction-2026-12-29`, tracking the PR 33 head.
- Local regression suite: **52/52 passed**, including 10,000 deterministic integer-pence arithmetic cases.
- Re-ran the Netlify build sequence: regression suite passed, canonical homepage copied to `public/index.html`, root/public parity passed.
- `git diff --check`: passed.
- The dedicated legacy `scripts/browser-smoke.mjs` is not runnable in this environment: its Playwright package is unavailable, no Chromium/Chrome/Firefox binary is installed, and its page list targets the older multipage prototype rather than the current single-page candidate. It was not run or represented as passing.
- PR 33 remains open, draft and unmerged. Exact head: `ed9d93fac6aa282fa7022d816e8c6f98afdc88d1`.
- GitHub Actions run **#170 / 52485074224** completed successfully for that exact head. Its single job and regression/SEO/crawler/Netlify-output steps passed.
- No production deploy, Netlify configuration change, merge, public legal disclosure, customer access, payment or paid service was made.

**Remaining technical gate:** obtain an authorised preview and run browser/mobile/keyboard/clipboard/print acceptance. The current environment cannot provide real-browser acceptance. The release decision remains **NO-GO**.


## Branch-state reconciliation — 29 December 2026, later review

This dated addendum supersedes earlier branch-head and CI references above where they differ. Earlier entries are retained as historical records of the work performed at those points.

- PR 33 remains **open, draft and unmerged**. The GitHub PR API currently reports the branch as mergeable; this is a GitHub mergeability signal, not release approval.
- Current branch head at this review: `060f1caa47eeef3deb4a74d1cce746c2389bbadb` before the final README evidence refresh. The candidate code itself is unchanged.
- Latest candidate code commit with hosted checks: `98b5f64b2614f92da4d3af961e9dea2f66e09bf3`, GitHub Actions run #174 / 52489284169, conclusion **success**.
- Latest documentation-only branch head was also checked by GitHub Actions run #178 / 52491834914, conclusion **success**. The workflow still contains only the SEO, calculator regression and Netlify-output verification job.
- The attempted workflow extension to run Playwright/Chromium in hosted CI was blocked and was **not committed**. No browser acceptance is claimed. Local Playwright and browser binaries remain unavailable.
- README now distinguishes the latest branch head from the last code-bearing commit with hosted verification evidence.
- GitHub reports the PR branch is 22 commits ahead and 0 behind its base. No merge or deployment was performed.

### Current release decision

**NO-GO remains unchanged.** The PR's mergeable flag does not resolve the missing authorised Netlify preview, real-browser acceptance, legal operator/address, hosting/mailbox data map, privacy/complaints handling or ICO fee self-assessment. Production remains unchanged. No provider was contacted; no paid service, payment, public legal disclosure or customer commitment was made.


### Final documentation refresh

The README was refreshed again after run #178 to record branch head `060f1caa47eeef3deb4a74d1cce746c2389bbadb` and CI run #178. This is documentation-only; candidate source files and workflow are unchanged. The refresh itself creates a new commit and will trigger the existing lightweight CI workflow. The browser suite remains unexecuted.
