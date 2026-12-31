# Browser QA harness correction — 30 December 2026

Status: internal QA tooling update. No product or production behaviour changed.

## Problem found

The previous `scripts/browser-smoke.mjs` was a test runner for an older 14-page multipage prototype. It expected routes such as `products.html`, `privacy.html`, `terms.html` and `cleaning-quote-checklist.html`, and tested local-storage-based worksheet functionality. The current PR 33 candidate is a single-page homepage at `index.html`; its public calculator intentionally does not save entered figures. The old runner therefore no longer represented the release candidate.

## Correction made

Replaced the obsolete multipage smoke runner with a Playwright suite aimed at the current root `index.html`. The suite covers:

- Homepage HTTP load, page title and calculator presence.
- Desktop layout and horizontal overflow at 1440px.
- Tablet/mobile overflow at 1024, 768, 390, 375 and 320px; one-column hero at mobile widths.
- Default calculation, cleaning preset, stale-result behaviour and recalculation.
- Proposed quote comparison and stale estimate messaging.
- Keyboard skip link, visible focus and associated labels.
- Clipboard copy or the documented manual-selection fallback.
- Print stylesheet visibility of the estimate and suppression of non-estimate content.
- Empty local/session storage and cookies after loading the page.
- No third-party requests or uncaught browser JavaScript errors.

The suite is not part of the Netlify production build. Playwright and Chromium are installed only in the GitHub Actions QA job, not as dependencies of the static production site.

## Verification and limits

- Hosted GitHub Actions push run [#185](https://github.com/patelumair07-del/update-package/actions/runs/52710145879): PASS on candidate head `7045686e6c34458db65020bbe41878dd74c91a48`.
- Hosted GitHub Actions pull-request run [#186](https://github.com/patelumair07-del/update-package/actions/runs/52710150546): PASS on the same candidate head.
- Both runs completed calculator regression, SEO/crawler/Netlify-output checks, Playwright installation, Chromium installation and the browser suite.
- Browser suite: 10/10 checks passed in both hosted jobs.
- The browser suite is headless automated acceptance. It does not establish manual visual review, screen-reader acceptance, production-preview acceptance or live deployment.
- The earlier local QA environment lacked Playwright and a usable Chromium runtime; that local limitation is superseded for automated browser checks by the successful hosted runs, not by a local browser execution.

## Release impact

This closes the automated headless-browser acceptance gap for the candidate at the recorded commit. It does not close manual visual/accessibility review, production preview, legal/privacy or deployment-provenance gates. PR 33 remains draft/unmerged; production remains unchanged. No deployment, merge, payment, customer access or public commitment occurred.

## Expanded regression and hosted verification — 31 December 2026

The deterministic suite was expanded from 52 to **58 named checks**. The six additional checks verify:
- Exactly one H1 and semantic header/main/footer landmarks.
- Explicit numeric constraints and required state for all five calculator fields.
- Anti-framing and referrer security-header configuration.
- No public payment, checkout or account infrastructure.
- No embedded analytics, advertising pixels or third-party scripts.
- Title, description and English (UK) language metadata.

The exact code commit 20fc8415d246320f6631b4d953f208de648a4088 passed:
- Hosted push run [#195](https://github.com/patelumair07-del/update-package/actions/runs/52924600998).
- Hosted pull-request run [#196](https://github.com/patelumair07-del/update-package/actions/runs/52924606674).

Both logs show 58/58 deterministic checks, all 10 browser checks, and zero browser smoke failures. The browser suite still does not constitute manual visual, screen-reader or production-preview acceptance. Later commits on the branch add documentation only; the current PR head should be checked independently before describing its checks as passed.

## Final 31 December candidate acceptance

The candidate was further improved with:
- A native expandable explanation of the pricing method, including cost, contingency, margin versus markup and penny rounding.
- Print styling that hides the method explanation while preserving the estimate.
- aria-describedby links from all six calculator numeric inputs and the read-only estimate-summary textarea to explanatory help text.
- Static regression coverage for all seven help associations.

The earlier browser run exposed that the summary textarea was included in the browser help-association check but had not yet been given its own help text. The missing association was added, then the static matcher was corrected to recognise both input and textarea controls. The final exact code commit 2c935b498e14c8e409ecc346c295b71a6fe1e136 passed:
- Push run [#236](https://github.com/patelumair07-del/update-package/actions/runs/52925197500).
- Pull-request run [#237](https://github.com/patelumair07-del/update-package/actions/runs/52925204225).

Both logs show **60/60 deterministic checks passed**, **11/11 Playwright checks passed**, and zero browser smoke failures. The browser checks include pricing-method disclosure interaction and accessible field-help associations. Manual visual review, screen-reader acceptance and production-preview acceptance remain separate gates.
