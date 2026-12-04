# Calderform launch-readiness register

**Status:** Internal working document — not customer-facing  
**Last reviewed:** 3 December 2026 (current candidate, Chromebook browser QA and release-gate review)  
**Release posture:** HOLD. The website candidate is draft-only. JobDesk remains private / HOLD. No customer outreach, paid launch, production deployment or payment-setting changes are authorised by this register.

This file is stored at the repository root and is outside the Netlify `multipage` publish directory.

## 1. Website candidate

- [x] Separate page structure exists: Home, Products, Calculator, Our approach, Who it's for, FAQs, Contact, Privacy, Terms and Refunds.
- [x] All ten pages retain `noindex,nofollow`.
- [x] Static local-link, title, canonical, H1 and duplicate-ID checks pass.
- [x] Added dependency-free audit runner: `scripts/audit-calderform-multipage.mjs`.
- [x] Added a GitHub Actions workflow for the candidate branch: `.github/workflows/calderform-multipage-audit.yml`.
- [x] GitHub Actions ran the audit against the actual candidate branch checkout and passed on commit `84ea16675321ecc1d65c7c275eb1e9615578a2de`. This remains a static audit, not browser or visual verification.
- [x] Confirmed GitHub Actions run `46663929452` on head `84ea16675321ecc1d65c7c275eb1e9615578a2de` completed successfully (static audit only).
- [x] Footer links consistently expose the trust pages.
- [ ] Open and inspect a Netlify Deploy Preview.
- [ ] Confirm the connected Chromebook is online and identify an available real-browser runtime before attempting local real-browser verification.
- [ ] Complete real-browser checks at desktop and mobile widths.
- [ ] Test keyboard navigation, focus visibility, skip link, mobile menu and calculator interactions.
- [ ] Review page copy and visual hierarchy at common viewport sizes.
- [ ] Check live production site and candidate build separately before any release decision.
- [ ] Keep production publish directory, deployment and domain unchanged until explicitly approved.

## 2. Contact and business identity

- [ ] Confirm the exact legal/business identity to display.
- [ ] Confirm a public customer-support email address.
- [ ] Decide whether a postal/business address must be displayed and verify the correct address before publishing it.
- [ ] Define a support and complaints process, including expected response handling.
- [ ] Do not publish invented contact details or leave a draft page looking like an active support channel.

## 3. Privacy and data handling

The current calculator is described as processing entered figures in the visitor's browser without saving or sending those entries. That statement does not establish what the website host, server logs, analytics, cookies, embedded assets or third-party services may process.

- [ ] Inventory all requests made by every page, including scripts, fonts, images, analytics and embedded services.
- [ ] Confirm hosting provider processing, access logs, log retention and relevant subprocessors.
- [ ] Check cookies and local/session storage behaviour; document any consent requirements.
- [ ] Identify the data controller and verify full contact details.
- [ ] Map personal-data categories, collection sources, purposes and lawful bases.
- [ ] Identify recipients/processors and any international transfers.
- [ ] Set and document retention periods and secure deletion arrangements.
- [ ] Document individual rights, how requests can be made and how complaints can be raised with the ICO.
- [ ] Review the final notice against current ICO guidance and the Data (Use and Access) Act changes.
- [ ] Only then remove draft status from the Privacy page.

Reference: ICO, [How to write a privacy notice and what goes in it](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it). The ICO currently notes that this guidance is under review.

## 4. Terms, digital delivery and refunds

No paid Calderform product is currently available through the website candidate. JobDesk is not cleared for sale.

- [ ] Confirm seller identity and the actual sales channel/platform terms.
- [ ] Define product description, compatibility, supported environment, licence/use rights and delivery method.
- [ ] Define customer support, complaints handling and product update/support expectations.
- [ ] Review the applicable consumer and business-customer position for each offer.
- [ ] Review digital-content cancellation requirements for the intended delivery flow, including any required express consent and acknowledgement before immediate supply where applicable.
- [ ] Preserve statutory consumer rights; do not use a blanket “no refunds” statement.
- [ ] Define a practical process for faulty/non-conforming digital content, refunds and customer contact.
- [ ] Review the final Terms and Refunds pages with current UK legal guidance before accepting payment.
- [ ] Only then remove draft status from these pages.

Reference: [Consumer Rights Act 2015](https://www.legislation.gov.uk/ukpga/2015/15/contents) and [Consumer Contracts Regulations 2013](https://www.legislation.gov.uk/uksi/2013/3134/contents).

## 5. Free Job Pricing Calculator

- [x] Pricing formula and existing calculations preserved in the website candidate.
- [x] Copy clarifies travel time versus direct cash expenses.
- [x] Copy distinguishes estimated surplus from net profit and notes unentered overheads/tax.
- [x] Static HTML checks completed.
- [ ] Re-run calculator scenarios in a real browser.
- [ ] Check invalid, empty, boundary and fractional inputs in the browser.
- [ ] Verify copy, print and reset interactions.
- [x] Inspected current Calculator code: no localStorage, sessionStorage, IndexedDB, cookies or network-request APIs are used for entered job figures.
- [x] Privacy draft now explains the user-initiated Copy summary (clipboard) and Print summary actions.
- [ ] Confirm hosting/server logs and any infrastructure-level processing; source-code inspection cannot establish these.
- [ ] Confirm the tool is usable on a real mobile device.

## 6. JobDesk v0.10

**Status: PRIVATE / HOLD — NOT FOR SALE**

- [x] Static JavaScript syntax check.
- [x] 14 core regression tests passed.
- [x] 13 JD-21 import-race regression assertions passed.
- [x] 50,001 deterministic arithmetic vectors passed against an independent BigInt reference.
- [x] Static markup audit completed.
- [ ] Real-browser storage, restart persistence and saved-job checks.
- [ ] Real-browser CSV export and JSON backup/restore checks.
- [ ] Real-browser print and multi-tab checks.
- [ ] Keyboard and screen-reader checks.
- [ ] Physical mobile-device usability checks.
- [ ] Resolve and document any failures before a release decision.

A prior managed-browser policy blocked localhost and file-based browser testing. Therefore the real-browser items above remain unverified. Passing static tests is not release approval.

## 7. Commercial readiness

- [ ] Confirm the exact first customer problem and product promise.
- [ ] Review calculator-to-JobDesk journey without implying JobDesk is available.
- [ ] Define the paid product's verified scope, support burden and delivery process.
- [ ] Confirm price, payment, platform fees and tax/accounting treatment before launch.
- [ ] Complete customer-demand validation only when explicitly authorised.
- [ ] No customer outreach, research emails, recruitment or prospect contact until the owner explicitly changes that instruction.

## 8. Release gate

A release must not proceed until all relevant checks above are completed, evidence is recorded, the owner has reviewed the result and explicitly approved the next action.

**Never infer approval to merge, deploy, publish, activate sales, change Payhip/Stripe/banking settings or contact customers from a request to continue development.**

## 9. Continuation check — 1 December 2026, 14:51 UTC

- [x] Reviewed all ten candidate page copy files at the current candidate commit before this note.
- [x] Corrected the FAQ so it describes the Job Pricing Calculator as a free preview, consistent with the Calculator page's pre-launch status.
- [x] Committed the FAQ correction as `dfd280f8db3673674f0e941deadcc40e0ccf6ff7`.
- [x] Confirmed the live production root returns HTTP 200 and retains the existing single-page title.
- [x] Confirmed `/products.html` and `/calculator.html` return HTTP 404 on the live domain. The ten-page candidate has not replaced production; this is expected while PR #15 remains draft/unmerged.
- [x] Re-ran the existing Chromebook local QA suite in `/home/patelumzino/Calderform/worktree`: unit economics 5/5, support-template checks 6/6, Business Command Centre 37/37, calculator interaction tests 20/20, navigation tests 4/4, and the six-page legacy preview quality gate passed.
- [ ] Do not treat that local QA run as verification of the ten-page PR #15 candidate: it tested the separate, older six-page local preview.
- [ ] Latest ten-page candidate audit enhancement and FAQ correction still require a CI result. The available commit workflow/status queries returned no PR-triggered run or status entries for the latest commits; this is not evidence of a pass or failure.
- [ ] Real-browser testing of the ten-page candidate remains outstanding. The Chromebook device is now online, but the checked shell did not expose `git` or a Chromium executable in PATH. Recheck available browser tooling before claiming browser QA.
- [ ] Continue to keep PR #15 draft-only, noindex, unmerged and undeployed. Production, Payhip, payment settings and customer outreach remain unchanged.

## 10. Candidate-level static and simulated interaction QA — 1 December 2026

- [x] Downloaded the exact ten-page candidate files from the current PR branch into an isolated temporary directory on the Chromebook; no working-tree or production files were changed.
- [x] Ran `node scripts/audit-calderform-multipage.mjs multipage` against those exact candidate files: **10/10 pages passed**. This includes unique titles/canonicals, required metadata, one H1, main landmark, noindex, all footer links, local references/fragments, duplicate IDs, ARIA ID references, mobile menu relationships, CSS responsiveness, JS syntax and calculator formula signatures.
- [x] Found and fixed a real defect in the audit runner's attribute matcher: regex escapes in an ordinary JavaScript string were being interpreted as string escapes, causing every canonical URL to be reported missing. The matcher now uses a correctly escaped RegExp constructor pattern. The corrected audit passes against the actual candidate.
- [x] Reused the existing calculator interaction harness against the exact PR #15 calculator source (not the older preview file), adjusting only the source path and one changed result sentence. **20/20 simulated-DOM interaction checks passed**, including default calculation, all presets, stale-result invalidation, recalculation, quote comparisons, reset, invalid input, zero-cost and zero-margin cases, 90% margin, contingency, penny rounding, zero quote, fractional-penny rejection, print invocation and clipboard fallback.
- [ ] No real browser is available in the checked Chromebook environment (no Chromium/Chrome/Firefox executable or Playwright/Puppeteer module found). Do not treat simulated-DOM checks as browser, visual, keyboard, screen-reader, clipboard-permission or print-preview verification.
- [ ] GitHub connector currently returns no workflow run or combined status for the latest audit commit. This is still **CI unconfirmed**, not a pass or failure.
- [ ] Netlify Deploy Preview access and live candidate inspection remain outstanding.
- [ ] Keep the PR draft, noindex, unmerged and undeployed. Privacy/legal completion, JobDesk release verification, production approval and all commercial safeguards remain unchanged.

## 11. Additional source checks and preview availability — 1 December 2026

- [x] Additional HTML source audit across all ten pages: every non-hidden form control has an associated label or accessible name; all buttons have accessible names; images include alt attributes; any target-blank links include `noopener` or `noreferrer`. Result: **PASS**.
- [x] Candidate calculator control count: seven form controls and eight buttons; all passed the additional checks.
- [x] Checked the expected Netlify Deploy Preview URL `https://deploy-preview-15--calderform.netlify.app/`: HTTP **404**. No accessible PR #15 preview is currently available at that address.
- [ ] Do not use the old PR #10 preview as evidence for PR #15. The ten-page candidate still needs its own accessible Deploy Preview and visual/browser review.
- [ ] Production remains untouched. PR #15 remains draft and unmerged.

## 12. PR dependency and contact-route reconciliation — 1 December 2026

- [x] Compared PR #15's base and head branches. PR #15 is stacked on `calderform/customer-facing-catalogue-2026-11-29`. At the latest branch comparison before this register-only update, its head was 81 commits ahead of that base; the base was 81 commits ahead of `main`, making the candidate 162 commits ahead of `main` in total. This is a stacked dependency, not a standalone change against production.
- [ ] Do not retarget PR #15 directly to `main`, merge it, or rebase it automatically. First resolve the intended dependency/order with the customer-facing catalogue branch; a direct merge against main would include the entire stacked history, including internal files and legacy homepage changes.
- [x] Found a contact-route inconsistency between the older local six-page preview/checklist (which records a general enquiry mailto route) and PR #15's new Contact page (which says no public support email is configured).
- [ ] Do not copy a personal/general email address into the new candidate or label it as customer support until the owner confirms that the existing route is intended for public Calderform enquiries. A general enquiry route and a supported customer-support process are separate things.
- [ ] Keep PR #15 draft-only and noindex while branch dependency, contact route, CI and preview access remain unresolved.

## 13. Candidate privacy/resource surface scan — 1 December 2026

- [x] Scanned all ten HTML pages plus shared CSS and JavaScript for externally loaded scripts, stylesheets, CSS imports and remote CSS assets. None found; pages reference only the candidate's local `assets/site.css` and `assets/site.js`, plus canonical metadata URLs.
- [x] Scanned candidate page and shared asset source for common network APIs (`fetch`, XHR, sendBeacon, WebSocket, EventSource) and browser storage/cookie APIs. None found in the scanned files.
- [x] Candidate `netlify.toml` still sets production publish to `public` with the existing copy command; only Deploy Preview publishes `multipage` with an empty build command.
- [ ] This source scan does not reveal Netlify/server logs, DNS/CDN processing, platform-level cookies, edge functions, account-level analytics or other host-side processing. Keep the Privacy page as a draft until hosting and domain-level data handling are checked.

## 14. Exact candidate navigation regression — 1 December 2026

- [x] Reused the existing navigation interaction harness against PR #15's exact `multipage/assets/site.js` (not the older local preview asset): **4/4 simulated interaction checks passed**.
- [x] Verified menu open state, ARIA expanded state and accessible label, closing on link selection, narrow-width behaviour and reset after widening the viewport.
- [ ] This is a simulated-DOM check only; actual pointer/touch, keyboard, focus visibility, browser resize and assistive-technology behaviour remain unverified in a real browser.

## 15. Independent calculator and legal-source review — 1 December 2026

- [x] Rechecked PR #15 metadata directly: PR #15 remains open, draft, unmerged and mergeable; the latest comparison before this register-only update showed 81 commits ahead of its feature-branch base; 17 changed files; no review submissions or inline review threads.
- [x] Rechecked the exact PR #15 head `d957bc93a4f1b0ee6f9074041a6ea99d5752fbbe`. The workflow-run connector returned no PR-triggered workflow runs for that SHA. This connector does not expose push-triggered runs, so current-head CI remains **unconfirmed**. The earlier successful run on `84ea16675321ecc1d65c7c275eb1e9615578a2de` is not evidence for the current head.
- [x] Independently compared the calculator's labour, reserve and target-margin rounding against a separate Python Decimal reference over **50,001 deterministic valid-input scenarios**. All matched. This is an arithmetic cross-check, not a browser interaction test.
- [x] Inspected current input bounds, form validation, stale-result invalidation, quote comparison, status announcements and user-initiated copy/print handlers. No new arithmetic defect was identified in this source review.
- [ ] Complete real-browser testing of the exact candidate, including invalid and boundary inputs, preset/reset behaviour, clipboard permissions, print preview, keyboard/focus and narrow mobile layouts.
- [x] Reviewed current ICO right-to-be-informed guidance. The final privacy notice must cover applicable controller identity/contact details, purposes, lawful bases, legitimate interests where relevant, recipients, transfers, retention, rights and complaint route. The website's host-side processing still needs to be mapped before the draft can be completed. Reference: [ICO right to be informed](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/).
- [x] Checked the digital-content cancellation provisions in the Consumer Contracts Regulations 2013. Regulation 37 addresses express consent and acknowledgement where supply starts during the cancellation period; regulation 16(3) addresses confirmation of that consent/acknowledgement. Reference: [Regulation 37](https://www.legislation.gov.uk/uksi/2013/3134/regulation/37/2026-01-01) and [Regulation 16](https://www.legislation.gov.uk/uksi/2013/3134/regulation/16/2026-01-01).
- [ ] Before any paid digital download, verify how the chosen sales platform handles immediate supply, the required customer consent/acknowledgement where applicable, durable-medium confirmation, cancellation rights and faulty/non-conforming content remedies. Do not assume Payhip's settings or terms solve this without checking the actual checkout flow.
- [ ] Keep Contact, Privacy, Terms and Refunds as drafts until seller identity, customer-support route, hosting/data handling and the actual sales/delivery process are confirmed.
- [ ] Keep PR #15 draft-only, noindex, unmerged and undeployed. No code, production, payment, sales or outreach changes were made in this review.

## 16. Re-run on the connected Chromebook — 1 December 2026

- [x] Confirmed Desktop Commander device `penguin` is online.
- [x] Confirmed the existing isolated preview server is still running on port 8787; preview remains `http://localhost:8787/` on the connected Chromebook.
- [x] Re-ran `node audit-calderform-multipage.mjs .` in `/tmp/calderform-pr15-preview` against the candidate files: **10/10 pages passed**.
- [x] Rechecked all ten page routes and both shared assets through the local HTTP server: **12/12 returned HTTP 200**.
- [x] Confirmed PR #15 remains open, draft and unmerged. The register-only updates in this continuation do not alter candidate HTML, CSS, JavaScript or Netlify configuration.
- [ ] The Chromebook shell still has no Chromium, Chrome, Firefox or Git executable available. The connected-browser tool also could not access the originating browser context. Real-browser and visual checks remain blocked.
- [ ] No Netlify Deploy Preview was opened or inspected in this pass. Keep PR #15 draft-only, noindex, unmerged and undeployed.


## 17. Clean-main candidate extraction — 1 December 2026

- [x] Compared PR #15's actual change set against its base branch. The PR contains 17 changed files; its long commit ancestry comes from the feature-branch base and does not mean all those historical commits are part of the PR's file diff.
- [x] Created a separate branch `calderform/multipage-clean-main-2026-12-01` directly from `main`.
- [x] Reconstructed the website candidate from the reviewed PR #15 file contents as a single clean commit on top of `main`; no old feature-branch ancestry was copied.
- [x] Opened draft PR #16 targeting `main`: https://github.com/patelumair07-del/update-package/pull/16.
- [x] PR #16 initially contains the ten website pages, shared assets, audit script, workflow, launch-readiness register and Netlify configuration. It does not modify root `index.html` or `public/index.html`.
- [x] Confirmed the clean branch's Netlify config retains production publish `public` and the existing copy command. Only the Deploy Preview context publishes `multipage`.
- [x] Found and corrected a copied workflow trigger that still named the old PR #15 branch. The workflow now runs on pushes to `calderform/multipage-clean-main-2026-12-01`, pull requests targeting `main`, and manual dispatch.
- [x] Confirmed the exact candidate static audit again: **10/10 pages passed**. All ten routes and both shared assets returned HTTP 200 on the existing isolated Chromebook preview server.
- [x] Confirmed PR #16 targets `main`, contains one clean branch-derived candidate before the workflow correction and has 16 changed files; after the workflow correction it has two commits and still has 16 changed files.
- [x] GitHub Actions run `46687725029` was created for the workflow correction commit `e9704fe2f50e9d4318e05c9b6be6a58640fd986a`. At the time of this note, its status was **in progress**; do not record it as passed until a completed conclusion is checked.
- [ ] Inspect the completed GitHub Actions run and its job logs.
- [ ] Obtain a real-browser runtime and complete visual, keyboard, screen-reader and mobile checks.
- [ ] Confirm the Netlify Deploy Preview is actually created and accessible; the previous PR #15 preview URL returned 404.
- [ ] Keep PR #16 draft-only, unmerged and undeployed. Keep PR #15 open and draft until the clean candidate is reviewed; do not close or merge either PR automatically.
- [ ] Contact, Privacy, Terms and Refunds remain drafts. JobDesk remains private / HOLD.
- [ ] No production deployment, payment changes, sales activation or customer outreach occurred during this extraction.


## 18. Clean-main CI and Netlify preview check — 1 December 2026

- [x] GitHub Actions push run `46687829688` completed with conclusion **success** on commit `6645bcf05ee2bb5c2cd0c0525373a8400c11f69e`.
- [x] GitHub Actions pull-request run `46687841072` completed with conclusion **success** on the same commit. Both runs execute the dependency-free ten-page static audit.
- [x] Rechecked PR #16: open, draft, unmerged, targeting `main`, 16 changed files. The clean branch is directly based on the current `main` commit and does not inherit the PR #15 feature-branch stack.
- [x] Checked `https://deploy-preview-16--calderform.netlify.app/`: Netlify responds with HTTP **401** and an HTML login redirect to Netlify Edge Access. This differs from PR #15's prior 404 and indicates the preview hostname is being intercepted by Netlify access protection.
- [ ] Candidate page content cannot yet be inspected anonymously because the preview is access-protected. An authorised Netlify session or approved preview-access method is required for visual review.
- [x] Checked production `https://calderform.netlify.app/`: HTTP **200**. No production deploy or site configuration change was made in this review.
- [ ] Do not weaken or disable Netlify access controls, add credentials to the repository, or change account settings merely to make the preview public. Review the existing access policy through the authorised Netlify dashboard.
- [ ] Complete real-browser visual, keyboard, screen-reader and mobile checks once authorised preview access and a browser runtime are available.
- [ ] Keep PR #16 draft-only, unmerged and undeployed. Keep PR #15 open and draft pending owner review.


## 19. Accessibility patch and exact-head CI verification — 1 December 2026, 22:45 UTC

- [x] Applied a narrowly scoped CSS-only accessibility patch on the clean candidate branch, commit `2f2d28dd58cd8ff5efadc81285bc94f9e624d9d2`.
- [x] Darkened default eyebrow text for light surfaces to `#53675b`, while explicitly retaining `#82968a` on dark hero, page-hero and dark-section surfaces. The final CTA keeps its own existing override.
- [x] Changed light-surface field-help text to `#5f6d63`; added `#b7c8b6` override for field-help text within the dark calculator result.
- [x] Changed muted text token from `#68746d` to `#626e66`.
- [x] Added `textarea:focus-visible` to the shared focus-outline selector so the readonly estimate summary has an explicit keyboard-focus treatment.
- [x] Recalculated targeted contrast pairs from the exact updated CSS. Ratios: eyebrow on paper 5.46:1; eyebrow on white 6.02:1; field help on white 5.40:1; field help on paper 4.90:1; muted copy on paper 4.79:1; muted copy on product card 4.91:1; calculator result help on dark ink 9.43:1; dark eyebrow on ink 5.27:1; final CTA eyebrow on lime 5.27:1.
- [x] GitHub Actions push audit run `46762947224` completed successfully on the exact patch commit.
- [x] GitHub Actions pull-request audit run `46762954307` completed successfully on the same exact patch commit. The static audit job and its candidate audit step both completed with success.
- [ ] Re-run local real-browser tests against the latest CSS commit. The previous headless Chromium run tested the immediately preceding candidate source; the Chromebook Remote Desktop Commander device went offline after the CSS patch. Do not claim the new CSS has passed browser rendering until that test is repeated.
- [ ] Inspect the updated Netlify Deploy Preview through an authorised access path; Edge Access previously returned HTTP 401. Do not weaken access controls.
- [ ] Complete rendered-state colour checks, keyboard and screen-reader testing, zoom/reflow and physical mobile testing. The contrast calculations above are targeted source-level checks, not a complete WCAG audit or certification.
- [ ] Test actual clipboard permission/content and native print preview.
- [ ] Resolve the public contact route and seller identity. The existing production privacy/general-enquiry contact decision remains unanswered.
- [ ] Complete Privacy, Terms and Refunds using verified business, hosting, privacy, consumer and support facts; these pages remain drafts.
- [ ] Resolve canonical domain/routes and indexing policy before any release.
- [ ] PR #16 remains open, draft, unmerged and undeployed. Production, Payhip, payment settings, customer outreach and JobDesk release status remain unchanged.


## 20. Second-pass contrast sweep — 1 December 2026, 22:47 UTC

- [x] Extended the contrast spot-check beyond the first set of labels. This identified three additional light-surface text roles: the product-card index, method-step number and muted proof-strip copy.
- [x] Tightened the shared muted token from `#626e66` to `#5f6b62`, and changed product-index and method-number text to use that shared token.
- [x] Recalculated the updated muted token on paper, white, light product-card and proof-strip backgrounds: **5.02:1, 5.53:1, 5.14:1 and 4.67:1** respectively.
- [x] Rechecked the previously targeted pairs: light eyebrow on paper 5.46:1; light eyebrow on white 6.02:1; field help on white 5.40:1; field help on paper 4.90:1; dark calculator result help 9.43:1.
- [ ] These are targeted source-level calculations, not a complete rendered-state accessibility audit or WCAG certification. Other text and UI states still require review.
- [ ] Latest CSS commit is `6f104133d8511c294bfb35ccb3c7aede1761dc5f`. Its push and pull-request GitHub Actions runs were created and were still in progress at the time of this note; verify their final conclusions before recording a pass.
- [ ] Re-run headless-browser testing against the latest CSS once the Chromebook remote device is online or an equivalent local browser session is available.
- [ ] PR #16 remains open, draft, unmerged and undeployed. Production, payment settings, customer outreach and JobDesk release status remain unchanged.



## 21. Exact-head CI and branch-state recheck — 2 December 2026

- [x] Rechecked PR #16 directly: open, draft, unmerged, mergeable, targeting `main`; 16 changed files; latest reviewed head at the time of this check was `a316d01f102a87186fa0dc922f592ddd0fddca38`.
- [x] Rechecked PR #15 directly: open, draft, unmerged; its stacked base remains `calderform/customer-facing-catalogue-2026-11-29`. It was not modified.
- [x] Checked the latest PR-triggered workflow run associated with PR #16 head `a316d01f102a87186fa0dc922f592ddd0fddca38`: run `46763424518`, workflow `Calderform multipage audit`, completed with conclusion `success`.
- [x] Confirmed the workflow is the dependency-free static candidate audit. This result does not establish latest-CSS browser rendering, visual review, full accessibility conformance or a successful Netlify Deploy Preview inspection.
- [ ] Re-run real-browser checks against the latest candidate source when a browser runtime is available.
- [ ] Inspect the protected Netlify Deploy Preview through an authorised access path; do not weaken Edge Access or spend money to bypass it.
- [ ] Resolve the public contact route and seller identity before finalising Contact, Privacy, Terms or Refunds.
- [ ] Keep PR #16 draft-only, unmerged and undeployed. Keep PR #15 unchanged. No production, payment, Payhip, sales or customer-outreach changes were made.


## 22. Public general-enquiry route — owner confirmation, 2 December 2026

- [x] Owner confirmed that the existing public Calderform email route should remain the public business contact.
- [x] Updated the candidate Contact page to retain that existing address for **general enquiries only**.
- [x] Explicitly distinguished the general-enquiry mailbox from a dedicated customer-support service; no response-time promise, complaints process or support commitment is implied.
- [x] Added a warning not to email sensitive personal, financial, password or identifiable customer/job information.
- [ ] Confirm the mailbox is actively monitored and establish who handles enquiries before relying on it as an operational support route.
- [ ] Confirm whether the same address is intended for formal privacy/data-protection requests before presenting it as the privacy contact in the final Privacy Notice.
- [ ] Verify legal seller identity and any required trader contact/address details separately; email confirmation does not settle those legal details.
- [ ] Candidate Contact page remains part of a draft, noindex website. No production file or live website content was changed.


## 23. General-contact wording consistency — 2 December 2026

- [x] Updated the FAQ to direct general enquiries to the Contact page while explicitly stating that the mailbox is not a dedicated product-support channel.
- [x] Updated the Refunds draft to distinguish the general enquiry mailbox from a refund/customer-support route; a refund-handling process remains a pre-sales requirement.
- [x] Rechecked the candidate Contact, FAQ and Refunds source: the same general-enquiry distinction is present across all three.
- [x] Kept the Privacy page in draft. The owner has not yet confirmed that the general-enquiry mailbox should also receive formal privacy/data-protection requests.
- [ ] Re-run the full static audit and latest-head CI confirmation. The connected Chromebook remains offline, and the available workflow-run lookup only exposes PR-triggered runs.
- [ ] Keep PR #16 draft-only, unmerged and undeployed. No production or payment changes were made.


## 24. Latest-head static audit confirmation — 2 December 2026

- [x] Rechecked PR #16 directly. It remains open, draft, unmerged and mergeable, targeting `main`; 16 changed files; latest head at this check: `059a9253837942ea16dacb1360b677d83a12a83d`.
- [x] Checked the PR-triggered GitHub Actions run associated with that exact head: run `46876069201`, workflow `Calderform multipage audit`, completed with conclusion `success`.
- [x] Inspected the run's job summary: `Static website audit` completed successfully, including the `Audit the ten-page website candidate` step.
- [x] Re-fetched the current Contact, FAQ, Refunds and Privacy pages from the PR branch. The general-enquiry-only wording is consistent across Contact, FAQ and Refunds. Privacy remains explicitly draft and does not claim that the general mailbox is the formal privacy-request route.
- [ ] This is a static source audit only. It does not verify browser rendering, touch/keyboard/screen-reader behaviour, clipboard permission, native print preview, physical mobile usability or an accessible Netlify Deploy Preview.
- [ ] The latest PR description still contains older historical notes and does not yet record this exact-head run or the confirmed general-enquiry decision; reconcile the PR description after the next QA pass.
- [ ] Keep PR #16 draft-only, unmerged and undeployed. Keep PR #15 unchanged. No production, payment, Payhip, sales or customer-outreach changes were made.


## 25. Calculator exploration feature — 2 December 2026

- [x] Added a lightweight "What if the job changes?" scenario explorer to the free Job Pricing Calculator candidate.
- [x] Added three independent scenarios: 30 minutes more labour time, £5 more job expenses, and 5 percentage points more target margin.
- [x] Each scenario recalculates the suggested price using the calculator's integer-pence / basis-point arithmetic and compares it with the original estimate. Scenario exploration does not overwrite the user's inputs or baseline result.
- [x] The margin scenario respects the calculator's 90% maximum and explains when another 5 percentage points would exceed that limit.
- [x] Scenario controls remain disabled until a valid estimate exists and are disabled again when inputs become stale.
- [x] No browser storage, cookies, account, analytics or network submission were added. The existing statement that calculator entries are not saved by the tool remains accurate for this feature.
- [x] Checked representative arithmetic independently: cleaning preset (£96.80 baseline); +30 minutes (£110.00, +£13.20); +£5 expenses (£104.14, +£7.34); +5 percentage points margin (£103.72, +£6.92).
- [x] GitHub Actions run `46881807382` completed with conclusion `success` on exact feature commit `bd48c7e167f8980660b9d0c6b0fc80dc9f38efc5`. Job `Static website audit` and step `Audit the ten-page website candidate` both passed, including the candidate audit's JavaScript syntax check.
- [ ] Real-browser interaction QA remains required for all three scenarios, keyboard operation, mobile layout and screen-reader announcements. Static CI does not prove runtime behaviour.
- [ ] This improves exploration within one visit; it does not yet provide cross-session retention. Do not add automatic tracking or manipulative engagement mechanics. A future opt-in reusable-template feature should be evaluated separately, with privacy and JobDesk product-boundary implications considered first.
- [ ] PR #16 remains open, draft, unmerged and undeployed. No production, payment, Payhip, sales or customer-outreach changes were made.


## 26. Reusable calculator setups — 2 December 2026

- [x] Added an optional "Use your usual setup again" section to the free calculator. Visitors can save up to five reusable pricing setups locally in the current browser profile.
- [x] Each saved setup contains only a user-entered label and the calculator's five numeric inputs (hours, hourly value, job expenses, target margin and reserve). No client names, addresses, notes, job history or actual revenue/cost records are collected by this feature.
- [x] Added load, individual delete, clear-all and case-insensitive replace-by-name behaviour. Saving requires an explicit user action; no automatic saving was introduced.
- [x] Added defensive validation for saved data shape, numeric values, field bounds and two-decimal precision. UI labels are inserted with `textContent`; saved names are not interpreted as HTML.
- [x] Added graceful handling when browser storage is unavailable or a write fails. The calculator remains usable without saved setups.
- [x] Updated Calculator, Products, FAQ and Privacy draft copy to disclose optional local storage, five-setup limit, no sync, and deletion controls. Privacy/FAQ/Terms remain pre-launch drafts and still require the broader legal and infrastructure review.
- [x] GitHub Actions run `46882171144` completed successfully on commit `4fdc7e0c68ef13fc5c3d084be4b85c08481a91f4`, including the static ten-page audit and JavaScript syntax check.
- [x] Tightened saved-template validation for field bounds and decimal precision in follow-up commit `3007141fc6a06fae7391fd905d1df49d6375b3c6`. Its GitHub Actions run `46882249586` completed successfully; the audit step and job both concluded `success`.
- [ ] Browser QA still required: save/reload/load, update same name, five-item limit, delete one, clear all, malformed stored data, storage-disabled/private mode, keyboard and mobile layout. Static CI does not verify browser storage behaviour.
- [ ] This creates a useful return path for recurring work without turning the free calculator into job-management software. JobDesk remains the separate private product for saved job records and estimated-versus-actual tracking; avoid duplicating that scope in the calculator.
- [ ] PR #16 remains open, draft, unmerged and undeployed. No production, payment, Payhip, sales or customer-outreach changes were made.


## 27. Repeat-use messaging and exact-head audit — 2 December 2026

- [x] Updated the homepage's free-tool description to explain the practical repeat-use loop: build a price, test how changes affect it, and save a reusable setup for the next quote.
- [x] Updated the Products page's main calculator description to surface scenario testing and reusable setups rather than presenting the calculator as a one-shot estimator.
- [x] GitHub Actions run `46882378212` completed with conclusion `success` on exact latest code/content head `30a9822d3df01775263633069da95679193c22df`. The static website audit job and candidate audit step both passed.
- [ ] Browser QA remains outstanding for the new scenario and local-template interactions, including persistence, deletion, browser-storage failure and responsive rendering. Static audit success is not runtime verification.
- [ ] Keep PR #16 open, draft, unmerged and undeployed. Production and commercial controls remain unchanged.


## 28. Saved-setup failure handling and latest static audit — 2 December 2026

- [x] Tightened the calculator's local-storage failure path. If the browser cannot update saved setups, the calculator remains usable, the failure is disclosed, and saved-setup controls are disabled rather than implying a save/delete/clear succeeded.
- [x] GitHub Actions run `46882546182` completed with conclusion `success` on exact feature/code head `91d5ebd25a6fae841b60442353139e7126747864`. The static website audit job and candidate audit step both passed.
- [ ] Runtime browser QA is still outstanding. In particular, verify browser storage blocked/quota failures, persistence after reload, update-by-name, the five-setup cap, individual deletion and clear-all.
- [ ] PR #16 remains open, draft, unmerged and undeployed. No production or commercial setting changes.


## 29. Calculator print summary and audit regression — 2 December 2026

- [x] Source review found that the calculator's earlier print-media rules hid the estimate-summary section, including its textarea. Updated the print stylesheet in commit 6b297516338cac37319d99af1a1d2c293e51778e so the print view isolates and displays the summary.
- [x] Added a source-level regression guard for the print output. Subsequent review found two defects in that guard: its original regular expression stopped at the first nested CSS rule, and its exact selector pattern incorrectly assumed display:block!important was the final declaration.
- [x] Corrected the guard in commit cc68b75eb1c300784cda0bdb8c4e51941e3bf23f by extracting the balanced print-media block and matching the summary display declaration within the complete rule.
- [x] Verified the balanced extraction against the exact candidate stylesheet: the captured print block includes the summary rule and panel-isolation rule. This is a source-level check, not a complete run of the Node audit or browser print-preview test.
- [x] Independently recalculated the cleaning preset and all three scenarios: baseline £96.80; +30 minutes £110.00; +£5 expenses £104.14; +5 percentage points margin £103.72. All match the calculator's displayed examples.
- [x] Ran 50,001 deterministic valid-input vectors against independent integer-pence properties for labour rounding, reserve/cost rounding and the minimum selling price that meets the requested margin. All 50,001 passed. This is arithmetic property testing, not browser interaction QA.
- [x] Rechecked the prior successful CI head c8cc38551a32b698a320cda9ad40fd17d588c7cf: push run 46912627788 and pull-request run 46912645887 both completed successfully, including the static audit step.
- [ ] GitHub Actions queries returned no push run, pull-request run or combined status for subsequent candidate heads d566dcfdc755961a46baf5871d4eabb0c2cad410 and cc68b75eb1c300784cda0bdb8c4e51941e3bf23f. Do not treat the older passing run as evidence for the latest head. The reason newer commits have no returned runs remains unresolved.
- [ ] Re-run the full static audit against exact head cc68b75eb1c300784cda0bdb8c4e51941e3bf23f and record an exact-head CI conclusion.
- [ ] Verify native print preview in an authorised real browser. CSS/source checks do not prove the summary prints correctly across browser print implementations.
- [ ] Recheck copy, save/load/replace/delete/clear, storage failure, keyboard/focus, responsive layout and assistive-technology behaviour in a real browser.
- [ ] Keep PR #16 open, draft, unmerged and undeployed. JobDesk remains private / HOLD. No production, payment, Payhip, sales or customer-outreach changes were made.


## 30. Browser QA, privacy wording and JobDesk source audit — 2 December 2026

### Website candidate / PR #16
- [x] Corrected the privacy and FAQ wording: saved setups are read from local storage when the calculator opens; writes/updates happen only after the visitor chooses Save setup, Delete or Clear all.
- [x] Extended the static audit to check associated labels for form controls, accessible names for buttons, accessible names for navigation landmarks and heading-level hierarchy.
- [x] Upgraded `actions/checkout` and `actions/setup-node` to v7, removing the Node 20 deprecation warning. The action runtime is Node 24; the project audit still runs on Node 22.
- [x] Added a pinned Playwright 1.65.2 / Chromium browser smoke suite to CI. It runs against the local candidate files, not the protected Netlify Deploy Preview.
- [x] Expanded browser coverage to 768px tablet and 390px mobile widths, saved-setup storage-write failure and preservation of the prior list.
- [x] Exact latest code head: `6682a2ef47938c94c745ff08924cdfd69e2b0c6c`. GitHub Actions push run `46954934339` (#125) and pull-request run `46954942509` (#126) both completed successfully. The pull-request run log reports zero browser smoke-test failures.
- [x] Chromium suite passed: ten-page HTTP load, 768px/390px reflow, mobile navigation, all three what-if scenarios, quote comparison/reset, save/reload/load/delete/clear, print-media summary, blocked storage, quota-write failure, and no uncaught browser errors.
- [x] Independent arithmetic check of the cleaning preset and three what-if results remains passed (50,001 valid-input vectors).
- [ ] Hosted Netlify Deploy Preview remains untested because Team/Edge Protection requires an authorised account. Do not weaken protection.
- [ ] Native browser/device testing beyond the CI Chromium environment remains outstanding, including keyboard-only and assistive-technology review.

### JobDesk v0.10 — private / HOLD
- [x] Located the saved Library source `jobdesk.html` (28,477 bytes). Materialised a working copy for read-only review; its SHA-256 is `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`. The Library original was not overwritten.
- [x] The existing `TEST_REPORT.txt` records 31 core and 10 additional checks. Its setup explicitly used Chromium 144, in-memory page injection and simulated local storage; native file navigation and physical-device testing were not covered.
- [x] Fresh `node --check` of the extracted JobDesk inline script passed.
- [x] Fresh Chromium 144 in-memory UI tests passed across 12 groups: initial estimate/storage probe; save job/record actuals/edit estimate; CSV and JSON backup; merge/conflict/invalid/replace import; print-quote privacy; responsive layout at 320, 350, 390, 600, 768, 1024 and 1365px; quota-write failure; stale-write protection; 1,000-job cap/export availability; blocked storage; post-commit UI failure recovery; invalid raw-record rescue and simulated cross-tab storage warning.
- [x] Ran 100,000 deterministic valid-input arithmetic property checks for labour rounding, contingency rounding and minimum price at the target margin. All 100,000 passed.
- [ ] These JobDesk browser tests used `page.set_content` and a simulated local-storage layer because both `file://` and localhost navigation are blocked in the current environment. They do not prove native file-origin localStorage persistence across browser restarts.
- [ ] The original JobDesk ZIP was not found in the currently accessible Library search. ZIP CRC and exact HTML-to-archive equality therefore remain unverified.
- [ ] No JobDesk source change, Payhip upload, listing activation or public release was made. Keep JobDesk v0.10 private / HOLD until native-origin persistence, original archive integrity and device checks are completed.

### Release controls
- [x] PR #16 remains open, draft, unmerged and undeployed.
- [x] Production publishing still targets the existing `public` directory; the multipage candidate remains confined to Deploy Previews.
- [x] No production deployment, merge, payment-setting change, Payhip activation, sales activation or customer outreach was authorised or performed.


## 31. Final browser regression expansion — 2 December 2026

- [x] Expanded the Playwright suite with calculator invalid-range and step-precision checks, five-saved-setup cap and replacement-by-name behaviour, and clipboard fallback selection.
- [x] The first run exposed a test-isolation issue, not a calculator defect: print media emulation remained active after the print test and hid the next test's preset button. Reset the page to screen media before the clipboard test in commit `8494ad59eca07c71a2199a2ff8390ee6cba54ce5`.
- [x] Exact latest code-head push run `46956433278` (#131) and pull-request run `46956443613` (#132) both completed with conclusion `success`.
- [x] Final Chromium 159 browser suite passed: ten-page load; 768px/390px responsive checks; mobile navigation; three pricing scenarios; quote comparison/reset; invalid range and step rejection; save/reload/load/delete/clear; five-item cap and replacement; print-summary media; clipboard fallback; blocked storage; quota-write failure; zero uncaught browser errors.
- [x] The pull-request run log reports `Browser smoke test failures: 0`.
- [ ] This remains local candidate browser testing, not hosted Netlify Deploy Preview testing. Authorised preview access and further keyboard/screen-reader checks remain outstanding.
- [ ] PR #16 remains open, draft, unmerged and undeployed. All production and commercial release controls remain unchanged.


## 32. CI trigger efficiency and latest workflow verification — 2 December 2026

- [x] Restricted the audit workflow to relevant candidate paths so internal launch-register-only edits do not trigger a full browser download/test cycle.
- [x] Removed the duplicate branch-push trigger while PR #16 is open. The pull-request event remains the single automatic gate; manual dispatch remains configured for after the workflow exists on the default branch.
- [x] Latest workflow commit: `f523802a7432abcca7185a39213a8303bb61b11e`.
- [x] Pull-request run `46956934632` (#137) completed with conclusion `success`. Static audit passed and Chromium 159 browser smoke suite reported zero failures.
- [x] Latest verified state: PR #16 open, draft, unmerged and undeployed. No production or commercial controls changed.


## 33. Independent launch-gap and UK compliance review — 3 December 2026

### Website candidate state
- [x] Re-read the actual launch-readiness register and confirmed the canonical filename is `CALDERFORM-LAUNCH-READINESS.md`.
- [x] Rechecked PR #16 metadata: open, draft, unmerged, mergeable; head `235cf07215953454bd48cf07e4772a6e3bca8c7d`. No production action was taken.
- [x] Re-read the candidate Products, FAQs and Calculator source. Customer-facing copy consistently says JobDesk is not available to buy, the calculator is a preview/candidate, VAT and tax are not calculated, and optional saved setups are local to the browser.
- [x] Confirmed the candidate still marks policy pages as drafts and the candidate pages use `noindex,nofollow`.
- [ ] Do not remove draft/noindex safeguards until the public identity, support route, hosting/data map, final policies, canonical domain and release decision are complete.

### Current UK guidance reviewed
- ICO right-to-be-informed guidance: privacy information must explain the controller's identity/contact details, purposes, lawful bases, recipients, transfers where applicable, retention, rights and complaint route. Information should be clear, accessible and provided when personal data is collected. Source: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- GOV.UK online-selling guidance: pre-contract information includes trader contact details, a clear description of digital content, total price, delivery arrangements and relevant contract terms. A contract confirmation must be provided in a durable form. For immediate digital downloads, the actual checkout flow must capture the required express consent and acknowledgement of loss of the cancellation right before supply begins where applicable. Sources: https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling and https://www.gov.uk/online-and-distance-selling-for-businesses
- The statutory rule for digital content supplied during the cancellation period is set out in regulation 37 of the Consumer Contracts Regulations 2013. Source: https://www.legislation.gov.uk/uksi/2013/3134/body/made?view=extent
- These sources are a readiness checklist, not legal advice. ICO guidance notes that some material is under review following the Data (Use and Access) Act; re-check current guidance before publication.

### Calderform decisions still required — do not invent
1. Confirm the legal trader identity and the exact name/address/contact details that should appear on the site and sales receipts.
2. Decide whether the existing general enquiry email is intended to be public; do not describe it as product support unless a real support process exists.
3. Inventory the actual Netlify/site requests, cookies, logs, analytics, subprocessors and international transfers before writing the final privacy notice.
4. Decide the supported product environment, delivery process, licence and support commitment for any paid digital product.
5. Inspect the real Payhip checkout and delivery flow before writing cancellation wording; do not assume platform defaults satisfy every required step.
6. Define how customers report faulty/non-conforming digital content and how complaints/refunds are handled.
7. Keep the calculator clearly described as an estimate aid, not accounting/tax advice; preserve the distinction between estimated surplus and net profit.

### Evidence hygiene / JobDesk archive
- The historical product asset register records a recovered JobDesk v0.10 ZIP, its SHA-256 and a successful CRC/member comparison. A later current-session Library search did not make the original ZIP available for fresh byte-level verification. Treat the historical archive result as recorded prior evidence, not as a newly repeated check in this pass. Re-obtain the exact archive and rerun the hash/CRC/equality checks before release.
- Do not change JobDesk source, upload it, activate Payhip or remove HOLD while native browser persistence, download/restore, print, physical-device and archive re-verification gates remain open.

### Work completed in this pass
- [x] Reviewed the current candidate source and internal product positioning notes.
- [x] Identified the highest-impact launch blockers as business identity/support, hosting/data mapping, final consumer terms and checkout evidence—not additional product features.
- [x] Kept all customer outreach, participant recruitment and prospect contact on hold.
- [x] Kept PR #16 draft-only; no merge, deployment, production, payment, Payhip or public-indexing change.


## 34. Calculator first-use wording refinement — 3 December 2026

### Problem identified
- The calculator called the input a "Value of your time" and labelled the output target as "Target profit margin".
- Those phrases could imply that the hourly figure is a customer-facing rate, or that the calculated margin is business net profit. Neither is accurate: the figure is an internal labour allowance and the calculation excludes overheads, tax and costs not entered.

### Candidate changes
- [x] Renamed the input to "Hourly allowance for your time (£)".
- [x] Explained that this is the amount the operator wants the business to earn for each hour spent on the job, and that it is not the final customer hourly rate.
- [x] Renamed "Target profit margin" to "Target margin".
- [x] Clarified that the margin is the estimated surplus share after the costs entered in this calculator, not net profit or take-home pay.
- [x] Aligned the copied/printed estimate summary with "Hourly allowance for your time" and "Target margin".
- [ ] Review the revised wording in the authorised Netlify preview and test with representative users before launch; no customer recruitment or outreach is authorised yet.

### Verification
- Calculator candidate changed in commits `c2899471a4770567bc5a0b91729edaf28e051d00` and `59b0b0938218947e1d573009714a8b35ab67f06d`.
- Static audit, pinned Chromium installation and Chromium browser smoke tests all completed successfully in PR workflow run `47071698383` (#141) against calculator code commit `59b0b0938218947e1d573009714a8b35ab67f06d`.
- The workflow job concluded `success`; this verifies the candidate in the CI-hosted browser, not the protected Netlify Deploy Preview or a physical Chromebook.
- No production, deployment, payment, Payhip, product-release or outreach action was taken.


## 35. Chromebook browser verification and announcement refinement — 3 December 2026

### Current source under test
- Exact calculator source fetched from PR #16 branch at commit `cd45c6fac69be91d87d312f2821810075363cf2f`; blob SHA `53d470954190c3cb58d0b41f391eb7aa1cc8c995`.
- Shared candidate CSS and navigation script fetched from the same branch: `ce6a30360ca845768bd4549a448ae9a0f8026538` and `9659a5184f0b383975862e3213d025d2505b882c`.
- All ten page files were fetched from the PR branch and staged in an isolated Chromebook QA directory. The older saved Chromebook folders were not treated as a live Git checkout; Git is not installed in the Linux container.

### Accessibility refinement
- [x] The calculator's detailed result summary is announced through the dedicated `#calcstatus` status region, including suggested price, estimated cost including reserve and estimated surplus before unentered costs.
- [x] Removed the additional `aria-live="polite"` from the entire result panel. Keeping both the whole result panel and the dedicated status paragraph live risked duplicate, overly verbose announcements.
- [x] Kept the dedicated status role and separate live regions for quote comparison and what-if scenario feedback.

### Chromebook browser QA
- [x] Installed no system packages and made no privileged/system changes. The cached Playwright/Chromium runtime was made usable by downloading and extracting only the missing browser shared libraries into the isolated QA directory.
- [x] Ran the exact current branch source in headless Chromium 1255 on the connected Chromebook Linux container.
- [x] **35/35 browser checks passed** after the live-region refinement.
- [x] All ten pages returned HTTP 200; no failed requests, uncaught page errors or browser JavaScript errors.
- [x] Mobile navigation opened and closed correctly.
- [x] Calculator showed no horizontal overflow at 320, 350, 390, 600, 768, 1024 and 1365 CSS pixels.
- [x] Default example returned £125.00 suggested price, £100.00 estimated cost including reserve and £25.00 estimated surplus.
- [x] Dedicated status announcement contained all three figures; the result panel no longer creates a second live announcement.
- [x] Quote comparison, +30-minute scenario (£137.50), saved setup persistence/reload/load/delete/clear, stale-result invalidation and print-only summary all passed.
- [x] No changes were made to production, Netlify settings, Payhip, payments, public indexing or customer outreach.

### Limits and next gates

- [x] Re-ran the repository's exact static audit script locally against the complete ten-page candidate fetched from the PR branch; all 10 pages and all static checks passed.
- [x] Ran the repository's exact `scripts/browser-smoke.mjs` locally in cached Playwright/Chromium 1255 on the Chromebook. All 11 official browser test groups passed, including 10-page navigation, mobile/tablet fit, navigation accessibility, three scenarios, quote comparison/reset, invalid inputs, storage lifecycle/cap/replacement, print, clipboard fallback, blocked storage and quota-write failure; zero uncaught browser errors.
- [x] The separate extended Chromebook suite passed 35/35 checks, including seven viewport widths and the single-live-region announcement regression check.
- [x] Additional live-browser arithmetic property check: 1,000 deterministic valid input combinations were entered into the actual calculator UI and compared with an independent BigInt reference implementation; **1,000/1,000 matched**.
- [x] Current PR-head GitHub Actions run `47074097626` (#147) completed successfully after the full static audit, pinned Chromium installation and repository browser smoke suite all passed. This is the current head verification, not merely the earlier #141 result.
- This is local headless Chromium QA against source fetched from the PR branch. It is not a test of the protected Netlify Deploy Preview, the live production website, a physical Chromebook Chrome browser session or a screen reader.
- GitHub Actions has not yet reported a run for commit `cd45c6fac69be91d87d312f2821810075363cf2f`; the last confirmed CI run remains #141 on the earlier calculator code. Do not mark current-commit CI as passed until a run is observed.
- [ ] Re-run the repository's full static audit and official CI workflow against the latest commit.
- [ ] Perform keyboard-only and actual assistive-technology review.
- [ ] Inspect the authorised Netlify preview once access is available without weakening Team/Edge Access.
- [ ] Keep PR #16 draft/unmerged and the site pre-launch until the remaining identity, privacy, legal, hosting and release gates are addressed.


## 36. Audience-page terminology consistency — 3 December 2026

### Issue and correction
- A source-level cross-page review found that `multipage/who-its-for.html` still described the calculator input as a "target profit margin", while the calculator correctly calls it "Target margin" and explains that the result is estimated surplus, not net profit.
- Updated the audience page to use "target margin" consistently. No pricing logic or calculator behaviour changed.
- Source commit: `7eb1597fc040c7acfd90f4cab9d533492ef2ca1c`.
- The change remains on draft PR #16; no merge, deployment or public release.

### Verification
- GitHub Actions PR workflow run `47077970676` (#149) completed successfully against the correction commit.
- Static website audit passed for all ten candidate pages.
- Pinned Chromium installation completed and the official Chromium browser smoke-test step passed.
- This is CI-hosted browser verification of the PR source. It does not verify the protected Netlify preview, production website or physical-device assistive-technology behaviour.

## 37. Keyboard regression expansion and hosting/privacy evidence — 3 December 2026

### Candidate test improvement
- [x] Added an automated keyboard-only navigation regression to `scripts/browser-smoke.mjs` in commit `48773b8a3bb027d09eedb889e1463c1d7854ff23`.
- The new test checks that the skip link is the first keyboard stop, the brand link and mobile navigation toggle follow, Enter opens the mobile menu, focus advances to the Products link, Enter navigates, and the menu closes with its expanded state reset.
- [ ] This new test has **not passed yet**. GitHub Actions run #151 (`47140172439`) failed before a runner was assigned: the job has `runner_id=0`, blank `runner_name`, and no executed steps. A retry (attempt 2) failed in the same pre-runner state. This is a runner-provisioning failure, not evidence that the new test or website code failed. Re-run once GitHub provides a runner.
- [x] The last successful full candidate CI run before this test addition was run #150 (`47078122757`), on the previous PR head. It does not verify the new keyboard test.

### Candidate-source reconciliation
- [ ] Reconcile the separate 14-page local QA candidate recorded in the latest Chromebook checkpoint with PR #16's current ten-page GitHub candidate. Do not discard either source or assume they are identical. The four additional local resources are the cleaning-pricing guide, quote checklist, quote template and after-job review worksheet. Establish one canonical source and review the complete diff before any release action.
- [ ] The local candidate source directory is not currently available through the GitHub branch. The Chromebook/remote terminal connection must be restored to compare and transfer the exact tested source safely; do not recreate those pages from memory.

### Hosting and sales-platform privacy research
- [x] Reviewed Netlify's Self-Serve Subscription Agreement (updated 4 November 2026). It defines Customer Content to include end-user request logs for hosted sites; its Service Data definition expressly excludes those end-user request logs. The agreement also states the Free Usage Tier has no service-level commitment and may be paused or removed. Sources: https://www.netlify.com/pdf/self-serve-subscription-agreement.pdf and https://www.netlify.com/changelog/updates-to-our-terms-and-privacy-statement/.
- [x] Reviewed Netlify's Privacy Statement (updated 4 November 2026): Netlify describes collecting device/browser identifiers, IP address and website usage information such as referrer, visit time and pages viewed when acting as controller. Source: https://www.netlify.com/privacy/.
- [x] Reviewed Netlify's DPA and Trust Center subprocessor list. The DPA points to the current subprocessor register; the Trust Center identifies providers, processing purposes and locations. The relevant provider set for this Calderform site/account has **not** been established. Sources: https://www.netlify.com/pdf/netlify-dpa.pdf and https://www.netlify.com/trust-center/.
- [x] Reviewed Payhip's published Privacy and Cookies Policy. It describes account/order/contact and website-usage data, third-party service providers, and separate payment processing by the payment processor selected at checkout. It also describes cookies and retention. The policy contains legacy legal terminology and does not prove the settings or data flow of Calderform's connected seller account. Source: https://payhip.com/privacy.
- [x] Rechecked ICO small-organisation guidance: privacy information should explain purposes, retention and sharing; non-essential cookies require visitor agreement. The ICO says this guidance is under review following the Data (Use and Access) Act. Source: https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail.
- [ ] Confirm the actual Netlify account plan/agreement and relevant site-level request/log processing, cookies, analytics, subprocessors, regions and retention. Public vendor documentation alone is not an account-specific data map.
- [ ] Confirm the actual Payhip seller settings, connected payment processor, checkout fields, customer receipt/delivery behaviour, analytics/cookies and digital-content consent/acknowledgement flow. Public platform policy alone is not proof of the current Calderform checkout configuration.
- [ ] Update the Calderform privacy notice only after the actual site and seller-account data flows are verified. Do not state that the site collects no personal data or uses no cookies until the hosting and platform checks support that statement.

### Current release boundary
- PR #16 remains open, draft, unmerged and undeployed. Candidate pages remain noindex. JobDesk remains private / HOLD.
- No customer outreach, public launch, Payhip listing activation, payment-setting changes, production deployment or merge has been performed or authorised.

## 38. Calculator first-use alignment and current CI state — 3 December 2026

### Calculator candidate corrected to the latest agreed first-use example
- [x] Replaced the older generic first-use figures (4 hours, £20/hour, £20 expenses, 20% target margin, 0% reserve) with the cleaning example from the latest product checkpoint: 3 hours, £18/hour, £12 job expenses, 25% target margin and 10% reserve.
- [x] Updated the static pre-JavaScript result to £96.80 suggested price, £72.60 estimated costs including reserve, £24.20 estimated surplus before unentered costs, comprising £54 labour, £12 job expenses and £6.60 reserve.
- [x] Set the Cleaning preset as selected on first load. The Reset example action now restores the cleaning example and its `aria-pressed` state rather than clearing every preset selection.
- [x] Added a browser regression asserting all five first-use values, the selected preset, the result, estimated costs and estimated surplus. Updated the reset regression to expect £96.80 and Cleaning selected.
- [x] Retrieved the updated calculator and browser test from the branch and checked 15 expected source/test conditions; all 15 passed.
- [ ] Browser execution of these new assertions remains blocked by GitHub Actions runner provisioning. Do not describe the new tests as passed until a runner executes them.

### CI diagnosis
- [x] PR #16 remains open, draft, unmerged and mergeable at the latest checked head.
- [x] Latest workflow run #153 (`47142032494`) is a failure before job execution. Job has `runner_id=0`, empty `runner_name`, and no steps. This is not a calculator assertion failure.
- [x] Previous successful full browser run #150 (`47078122757`) executed all steps, including Chromium installation and the existing browser smoke suite, but it ran against an earlier source commit and does not verify the updated first-use defaults or keyboard regression.
- [ ] Do not keep retrying identical jobs while GitHub assigns no runner. Revisit runner availability later; preserve the workflow and test suite.

### Source divergence still blocks release
- [x] PR #16's GitHub candidate remains ten pages. It does not contain the four additional resources in the later 14-page Chromebook candidate: cleaning-pricing guide, quote checklist, quote template and after-job review worksheet.
- [x] The GitHub homepage still uses the broader “Make the numbers work” positioning and a generic £125 illustrative job note, while the later 14-page candidate uses cleaning-first positioning and a £96.80 worked example. The GitHub calculator has now been aligned to the latter's first-use figures, but the homepage and full page set have not been reconciled.
- [ ] Do not treat PR #16 as the canonical release candidate until the exact 14-page local source is recovered, compared and deliberately reconciled. No pages should be reconstructed from summary notes.
- [ ] Keep the candidate noindex, PR draft, production untouched and JobDesk private / HOLD. No merge, public deployment, outreach or Payhip activation authorised.

## 39. Preset-state regression fix — 3 December 2026

- [x] Found that manual edits to the calculator inputs invalidated the displayed estimate but did not clear the selected example preset's `aria-pressed` state in the GitHub candidate.
- [x] Updated `setStale()` to clear all example-preset pressed states when a user manually edits calculator inputs. The initial Cleaning preset remains selected on first load; Reset example restores it.
- [x] Added a browser regression that loads the calculator, confirms Cleaning is selected, edits the hours input, then confirms the preset is no longer selected and the stale estimate is cleared.
- [x] Rechecked the browser-test flow: the first-use, manual-edit, scenario and reset tests each navigate to a clean calculator page where required.
- [x] Independently recalculated the documented first-use example using integer-pence arithmetic: £54.00 labour + £12.00 expenses + £6.60 reserve = £72.60 estimated costs; at a 25% target margin the suggested price is £96.80 and estimated surplus is £24.20. This arithmetic check is not a browser test.
- [ ] GitHub Actions run #155 (`47142318714`) again failed before any runner or step was assigned (`runner_id=0`, blank runner name, zero steps). The source changes remain unverified by CI until a runner is provisioned.
- [ ] Continue to hold release pending recovery and reconciliation of the exact 14-page Chromebook candidate. PR #16 remains draft; no production deployment, merge, public launch or JobDesk release.

## 40. Homepage and calculator first-use consistency — 3 December 2026

- [x] Updated the GitHub candidate homepage from broad generic positioning to the cleaning-first headline: “Build a clearer cleaning quote.”
- [x] Updated the homepage illustrative example to match the calculator's first-use figures: £96.80 suggested price, £54 labour, £12 job expenses, £6.60 cost reserve and £24.20 estimated surplus. The reserve is shown explicitly so the example's cost breakdown reconciles.
- [x] Added a browser regression comparing the homepage headline and all four displayed figures with the agreed cleaning example. Normalised the heading's line break in the test assertion.
- [x] Retrieved the current homepage, calculator and browser test source from the PR branch and checked 13 targeted content/default/test conditions; all 13 passed. This is source-level inspection, not browser execution.
- [ ] The branch still lacks the four additional pages in the later Chromebook candidate. The homepage has not yet been reconciled with that full 14-page site's navigation and resource links.
- [ ] Latest known CI execution for the preceding source commit remains blocked before runner assignment. The new homepage consistency test and all calculator regressions remain pending actual Chromium execution.
- [ ] Keep PR #16 draft, noindex and unmerged. No preview protection bypass, production deployment, public launch, Payhip activation or JobDesk release.

## 41. Calculator preset accessibility refinement — 3 December 2026

- [x] Exposed the calculator's example preset controls as a semantic `role="group"` with the accessible name “Example job presets”.
- [x] Extended the first-use browser regression to assert that the named group is present.
- [ ] The accessibility regression is committed but remains unexecuted in Chromium because the current GitHub Actions jobs fail before runner assignment.
- [ ] Continue to verify the full calculator flow and the 14-page source reconciliation before any release decision.


## 42. Cleaning-first positioning and candidate consistency — 3 December 2026

- [x] Re-read all ten HTML pages currently present in PR #16 and compared their page titles, descriptions, headings and customer-facing claims.
- [x] Found the homepage browser-visible heading and worked example were cleaning-first, but the document title still said “Make the numbers work”. Updated the title to “Cleaning Quote Tools & Free Calculator | Calderform”.
- [x] Added a browser regression assertion for the homepage document title.
- [x] Found the Who it's for page described cleaners, valeters, gardeners, tradespeople and freelancers as if they were all current audiences. Rewrote it to identify independent UK cleaning businesses (including domestic and end-of-tenancy cleaners) as the initial audience and the other groups as potential future audiences.
- [x] Updated the Products page to state that the first offer is the free job pricing calculator for independent UK cleaning businesses. Clarified that car-detailing and freelance presets are demonstrations, not evidence that Calderform currently serves those markets.
- [x] Added a browser regression for the cleaning-first audience distinction and demonstration-preset wording.
- [x] Reconfirmed the candidate contains ten HTML pages only. The four resources in the separate 14-page local candidate (cleaning-pricing guide, quote checklist, quote template and after-job review worksheet) are not present in this PR. They must be recovered from their exact source before reconciliation; do not recreate them from notes.
- [x] Identified a publication decision still outstanding on Contact: the candidate currently displays a personal Gmail address as the general enquiry route. It is explicitly described as general correspondence, not customer support, but the owner must confirm whether this address is intended for public display or replace it with a dedicated business contact before publication. Do not change the address without confirmation.
- [x] Confirmed Privacy, Terms and Refunds remain draft pages; infrastructure-level data processing, seller identity, support/complaints handling and digital-content cancellation/refund procedures are not complete.
- [ ] Latest observed Actions run #162 (run ID 47142882596) on the previous PR head completed with failure. GitHub returned a job record without step details; fetching the job log returned NOT_FOUND. The root cause is therefore **unconfirmed**. Do not label this a source-code failure or runner-provisioning failure without evidence.
- [ ] Run the updated static audit and browser suite on the latest head once a usable CI execution is available. No result is claimed for the commits in this section.
- [ ] Recover and compare the exact 14-page candidate, complete real-browser/keyboard/assistive-technology review, inspect the protected Deploy Preview through authorised access, and finish privacy/legal/commercial gates before considering release.
- [ ] Keep PR #16 draft, noindex and unmerged. Production, Payhip, payment settings, customer outreach and JobDesk remain unchanged / on HOLD.


## 43. Independent source-level integrity pass — 3 December 2026

An additional read-only source inspection was performed against the exact ten HTML files currently on the PR branch after the positioning edits.

- [x] 10/10 pages contain the expected `en-GB` document language, a document title and a meta description.
- [x] 10/10 pages retain `noindex,nofollow`.
- [x] 10/10 pages contain exactly one H1 and one main landmark.
- [x] 10/10 pages have unique HTML IDs and no broken `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-owns` or `aria-activedescendant` references.
- [x] 10/10 pages passed the additional local-reference and fragment-target scan against the ten-page candidate and its shared CSS/JS assets.
- [x] 10/10 pages passed the additional form-label, button-name and image-alt source scan.
- [x] Shared navigation JavaScript contains the mobile menu/expanded-state handling; shared CSS contains responsive media queries.
- [x] Homepage title and cleaning-first headline are aligned.
- [ ] This is an independent source-text inspection, not a replacement for the repository audit, browser execution, visual review, keyboard interaction, screen-reader testing or physical-device QA. No new browser pass is claimed.

## 44. Commercial model and measurement — working hypothesis, not a validated forecast

- [x] Initial audience is stated consistently as independent UK cleaning businesses, including domestic and end-of-tenancy cleaners.
- [x] Entry offer: a free browser-based Job Pricing Calculator that helps a cleaner estimate time, direct job expenses, a target margin and an optional reserve before reviewing a quote.
- [x] Supporting resources should help the same job-pricing workflow rather than create unrelated product categories. The four resources from the separate 14-page candidate remain unreconciled and are not claimed as included in this PR.
- [x] Potential paid step: JobDesk, intended to help with repeat job records and estimated-versus-actual tracking. It remains PRIVATE / HOLD and is not part of the current offer.
- [ ] Validate the paid product's scope, value, support burden and proposed price with evidence before sale. The previously discussed £9.99 one-off price remains a working assumption, not a confirmed market-clearing price.
- [ ] Do not treat page views, downloads or social impressions as proof that the product solves a customer problem.
- [ ] Define activation as a visitor completing a valid estimate; distinguish it from merely opening the calculator.
- [ ] Define repeat use as returning to the calculator or reusing a saved setup, where measurement can be done lawfully and transparently.
- [ ] Track progression to the paid-product problem through voluntary, authorised feedback about needing job history, actual costs or repeat-job organisation. Do not recruit or contact participants until the owner explicitly changes the no-outreach instruction.
- [ ] Do not add analytics, cookies, fingerprinting, accounts, email capture or a waitlist just to measure these signals. First complete the privacy, consent and data-minimisation review.
- [ ] Prioritise product usefulness, trust and repeat use before paid acquisition or expansion into other trades.
- [ ] Treat this section as a working business hypothesis. It is not evidence of customer demand, retention, conversion or revenue.


## 45. CI baseline and unverified changes — 3 December 2026

- [x] Retrieved the actual GitHub Actions job record for successful run #148 (run ID `47074325340`) on commit `5bc37fdb0c121223c5718509b0c20989e1bfb289`.
- [x] Confirmed all six substantive steps completed successfully on that commit: job setup, checkout, Node setup, ten-page static audit, pinned Chromium installation and Chromium browser smoke tests.
- [x] Compared that tested commit with current head `221a177689d65f3a746880f20a420c7dc02081d3`: current head is 25 commits ahead, with six files changed. The changed files include the calculator, homepage, Products page, Who it's for page, browser tests and this register.
- [ ] Run #148 is a valid earlier baseline, not proof that the latest source passes. The cleaning-first title/audience edits and added browser assertions are among the changes that still need execution.
- [ ] Run #162 on the intermediate head failed, with no job steps returned and no retrievable log. The failure cause remains unknown.
- [ ] No workflow run or combined status is currently visible for head `221a177689d65f3a746880f20a420c7dc02081d3`. Do not report the current head as CI-passing.


## 46. Latest Actions attempt — 3 December 2026

- [x] The latest observed Actions attempt is run #168 (run ID `47149212198`) on the then-current PR head `f5643312f917b95286aaf4e64c72539014a8dd51`.
- [x] GitHub reports the workflow job as completed with failure, but returns `steps: null`. The job-log endpoint returns NOT_FOUND.
- [ ] The run therefore provides no evidence that the audit or browser suite actually started. The failure appears to occur before recorded workflow steps, but its precise cause is not exposed; classify it as **pre-step CI failure, cause unconfirmed**.
- [ ] Do not treat run #168 as a failed product test, and do not treat the current source as passing. A successful run #148 remains the last evidenced full CI pass on the earlier `5bc37fdb...` baseline.
- [ ] The current candidate still needs a fresh CI execution with recorded steps on its latest source.


## 47. Pre-launch status regression coverage — 3 December 2026

- [x] Added a browser test that checks all ten pages retain `noindex,nofollow`.
- [x] The same test guards the homepage's no-paid-products disclosure, the Products page's pre-launch availability wording, JobDesk's private/not-for-sale status, the Contact page's non-support boundary, and the draft status headings on Privacy, Terms and Refunds.
- [ ] This is a new test in source only. It has not yet executed because the latest Actions attempts are failing before returning step details. Do not count it as a passing test.
- [ ] Before any public launch, explicitly decide when indexing should be enabled, after the final domain/canonical/robots review and owner approval. Do not remove noindex as part of routine development.


## 48. Regression assertion review — 3 December 2026

- [x] Reviewed the new pre-launch status browser test against the actual page copy before treating it as ready for execution.
- [x] Found one assertion still expected older wording ("no coming-soon product is presented as ready to buy") after the Products page had been tightened. Replaced it with the exact current disclosure that other tools remain in research or private testing and are not available to buy.
- [x] Normalised whitespace in the Privacy, Terms and Refunds H1 assertions because their visible headings contain intentional line breaks.
- [x] Rechecked the test expectations against the actual current source text: all eight content/status conditions and the ten-page noindex condition match.
- [ ] These are source-to-test consistency checks only. The revised browser test has not executed in Chromium and must not be counted as a pass.


## 49. Homepage customer-journey consistency — 3 December 2026

- [x] Re-read the actual homepage after the earlier cleaning-first audience edits and found the lower-page sections still named mobile valeters, gardeners and trades as if they were current audiences.
- [x] Rewrote the toolkit introduction to describe the current starting point as independent UK cleaning businesses.
- [x] Rewrote the homepage audience section around domestic cleaning, deep cleaning and end-of-tenancy cleaning.
- [x] Clarified that other trades may follow only after the core offer is proven.
- [x] Reworked the final homepage call to action around the next cleaning quote, not generic service work.
- [x] Updated the homepage footer description to match the initial audience.
- [x] Added a browser regression checking the cleaning-first story across the homepage and guarding against the former broader audience list.
- [ ] The homepage source and regression have not yet been executed in a browser. Source-to-test checks and the next CI run remain required.


## 50. Latest homepage alignment and current CI attempt — 3 December 2026

- [x] Re-read the homepage and browser test after the final cleaning-first edits.
- [x] Confirmed the homepage title, opening offer, toolkit introduction, audience examples and final call to action consistently centre independent UK cleaning businesses.
- [x] Confirmed the homepage no longer presents mobile valeters, gardeners or independent trades as current audiences.
- [x] Confirmed the homepage regression normalises whitespace before checking headings, so intentional line breaks do not create a false failure.
- [x] Confirmed source-to-test expectations for the homepage title, audience and cleaning types match the current source.
- [x] Confirmed all ten current HTML pages retain `noindex,nofollow`.
- [x] Current PR head: `215eeea66a0133912b8ac96375aa769b26b72b1f`.
- [x] Current Actions run #177 (run ID `47151037231`) completed with failure. GitHub returned a completed job named "Static website audit" but `steps: null`; the failure occurred before any recorded step. Root cause remains unconfirmed.
- [ ] The static audit and Chromium suite still have no current-head execution result. Do not describe current head as CI-passing or product tests as failed.


## 51. Page-wide semantic navigation regression — 3 December 2026

- [x] Added a browser regression that visits all ten pages and checks for a non-empty document title, exactly one main landmark, exactly one H1, a skip link targeting `#main`, an existing `main#main` target, and explicitly labelled main and footer navigation landmarks.
- [x] Rechecked all ten page sources against those expectations; all ten contain the expected skip link, main target, labelled navigation landmarks and exactly one H1.
- [x] The browser suite now contains 20 named test groups, including the new page-wide semantic landmark test.
- [ ] The test has not executed on the current candidate because GitHub Actions continues to fail before recorded steps. Source checks do not substitute for browser or assistive-technology testing.


## 52. Saved pricing setup semantics and cross-tab consistency — 3 December 2026

- [x] Rechecked the calculator's saved-setup UI and found the list was not exposed with list/list-item semantics, despite rendering a collection of saved setups.
- [x] Added `role="list"` to the saved-setup container and `role="listitem"` to each generated setup row.
- [x] Added a `storage` event listener so a second tab using the same browser profile refreshes the saved setup list after a save, delete, overwrite or clear action in another tab.
- [x] Kept the storage-event path scoped to the calculator's own storage key (plus the browser's clear-all event), and reused the same five-value validation limits before rendering externally updated values.
- [x] Added a 21st Chromium browser test that opens two same-origin tabs, verifies save, case-insensitive overwrite, delete and clear propagation, and checks list semantics.
- [x] Re-fetched the current branch sources and confirmed the markup, event listener and named browser test are all present.
- [ ] The new test has not executed in Chromium. Cross-tab behaviour remains unverified until a successful current-head browser run.
- [ ] Browser storage is scoped to the same browser profile/origin; it is not cross-device sync and does not create job records.


## 52. Clarified saved-setup synchronisation scope
- [x] Corrected calculator first-use, save confirmation and saved-setup helper copy: same-profile tabs may receive updates through browser storage events; this is not cross-device sync and does not send data to Calderform.
- [x] Corrected FAQ and Privacy draft wording to distinguish same-profile tab refresh from cross-device synchronisation.
- [x] Existing two-tab browser regression covers save, case-insensitive overwrite, delete and clear propagation. It remains unexecuted against the current head until GitHub Actions can provide a runner.
- [ ] Re-run source audit and browser suite on the updated commit; no result is claimed yet.


## 53. Latest candidate integrity review — 3 December 2026

- [x] Confirmed PR #16 remains open, draft, unmerged and based on `main`; no production deployment or public release was performed.
- [x] Confirmed latest branch head before this register update: `c861a0fef51374273e92b58c4ae368074ff18558`.
- [x] Re-fetched all 14 candidate HTML pages and both shared assets directly from the branch.
- [x] Ran an additional source-integrity pass across all 14 fetched pages: **87/87 checks passed**. Checks covered one opening/closing HTML element, one opening/closing body element, balanced script tags, exactly one H1, retained `noindex,nofollow`, unique IDs, complete local page/asset references, fetched shared CSS, and navigation JS updating `aria-expanded`.
- [x] Corrected malformed closing script markup in the pricing guide and re-fetched it to confirm a valid document ending.
- [x] Added the missing after-job review footer link to the pricing guide and quote template and re-fetched both pages to confirm it.
- [x] Corrected the browser smoke suite's stale "ten pages" label to "14 pages".
- [ ] The 87 source-integrity checks are not a replacement for executing the repository's full static audit or Chromium browser suite.
- [ ] Latest observed Actions run #216 (ID `47213744877`) completed with failure but returned `steps: null`; the job-log endpoint returned 404. Cause remains unconfirmed. No workflow run is visible for head `c861a0f`.
- [ ] No real-browser, keyboard-only, assistive-technology, physical-device, or protected Deploy Preview verification is claimed.
- [ ] Legal, privacy, seller-identity, support-contact and commercial release gates remain outstanding. JobDesk remains PRIVATE / HOLD.
- [ ] No merge, production deploy, public launch, Payhip/payment-setting change or customer outreach is authorised by continued development alone.
