# Calderform calculator quality matrix — 31 December 2026

**Scope:** Public single-page Job Pricing Calculator candidate in PR 33.  
**Purpose:** Make test coverage, test limits and release evidence explicit.  
**Important:** A test count is not a compliance certificate. Results apply only to the exact commit and environment recorded by GitHub Actions.

## 1. Calculator calculation model

All entered monetary values are interpreted as GBP. Inputs are converted to integer pence before calculation. The candidate uses BigInt integer arithmetic and rounds cost components and the required selling price upward to the next penny.

Let:
- H = working hours in hundredths of an hour.
- R = hourly value of time in pence per hour.
- O = other costs in pence.
- M = target margin in basis points of a percentage (for example 20.00% becomes 2000).
- B = contingency percentage in basis points.

The candidate formula is:

- Labour allowance = ceil(H × R / 100).
- Base estimated cost = labour allowance + O.
- Estimated cost including reserve = ceil(base cost × (10000 + B) / 10000).
- Suggested selling price = ceil(estimated cost × 10000 / (10000 − M)).
- Estimated surplus = suggested price − estimated cost.

The target margin is a share of the final selling price, not a markup on cost. The current margin input is capped at 90%, preventing a zero denominator. Contingency is applied to the estimated cost before the target-margin price calculation.

This is an estimate model, not accounting policy. Users must decide which job costs and overhead allocations to include. The calculator does not determine tax/VAT obligations.

## 2. Input boundary matrix

| Input | HTML constraint | Purpose | Important edge cases |
|---|---|---|---|
| Working time | 0–10,000 hours, step 0.01, required | Hours × hourly value | Zero hours, 0.01 hours, maximum value, invalid text, negative, over-maximum and invalid precision. |
| Hourly value of time | £0–£100,000, step 0.01, required | Labour allowance | Zero rate, 0.01 rate, high value, rounding to at least one penny when fractional labour is positive. |
| Other costs | £0–£1,000,000, step 0.01, required | Products, travel, overheads and other job costs | Zero, one penny, maximum, reserve interaction. |
| Target margin | 0–90%, step 0.01, required | Desired share of final price | Zero margin, fractional margin, 90% upper boundary and invalid 90.01%+. |
| Contingency | 0–100%, step 0.01, required | Reserve added to estimated cost | Zero, fractional reserve, 100% upper boundary. |
| Proposed price | £0–£25,000,000,000, step 0.01, optional | Compare a user-proposed quote | Empty, zero, below cost, between cost and target, exactly target, above target, negative and over-precision. |

## 3. Deterministic regression coverage

The test runner now contains **60 named checks**. Additions cover:

1. Exactly one H1 and semantic header/main/footer landmarks.
2. Explicit numeric constraints and required state on all five calculator input fields.
3. Anti-framing and referrer security-header configuration.
4. Absence of payment, checkout and account infrastructure.
5. Absence of embedded analytics, advertising pixels and third-party scripts.
6. Presence of page title, description and English (UK) document language.

The existing regression suite covers:
- CSP and Permissions Policy configuration.
- Heading outline and associated form labels.
- Unique IDs and valid in-page links.
- Clear cost/overhead and surplus limitations.
- Approved business contact route and feedback email behaviour.
- Keyboard focus, reduced motion and live status regions.
- Default estimate and readable copied summary.
- Cleaning, detailing and freelance presets.
- Zero-cost, one-penny, high-margin and maximum-input boundaries.
- Contingency reserve and penny rounding.
- Stale result behaviour after edits and reset.
- Proposed-price comparisons, including below-cost and zero-price outcomes.
- Invalid and out-of-range inputs.
- Product catalogue boundary and no unavailable products listed.
- Canonical, Open Graph, robots, sitemap and favicon configuration.
- Root/public homepage byte parity.
- No calculator-side storage or submission endpoint in source.
- Mobile layout fallback.
- WCAG AA contrast for 11 selected foreground/background pairs.
- 10,000 deterministic pricing cases compared with an independent integer-pence formula.
- Explicit privacy, tax/VAT and complaints wording.

## 4. Hosted browser acceptance

The Playwright suite has 10 named browser checks:

| Check | What it verifies | What it does not verify |
|---|---|---|
| Page load | HTTP 200, title, main landmark and calculator form | Production deployment or search indexing. |
| Desktop layout | No horizontal overflow at 1440px and two-column calculator layout | Full design quality or all desktop browser engines. |
| Tablet/mobile | No horizontal overflow at 1024, 768, 390, 375 and 320px; one-column hero at mobile widths | Touch ergonomics across all devices or real-device performance. |
| Presets/recalculation | Default output, cleaning preset, stale result and recalculation | Every possible browser input method. |
| Quote comparison | Proposed price comparison and stale messaging | Commercial suitability of any price. |
| Keyboard and field help | Skip link, focus indicator, labels and explanatory help associations | Full WCAG conformance or screen-reader quality. |
| Copy | Clipboard copy or manual fallback | Clipboard behaviour in every browser/security context. |
| Print | Estimate remains visible; non-estimate summary tools and method disclosure hidden | Physical printer output on every device. |
| Browser storage | No local/session storage and no document cookies | Hosting-provider logs, network infrastructure or server-side processing. |
| Network/runtime | No third-party requests or uncaught page errors | Security of hosting account, DNS or email service. |

The browser suite runs headlessly on GitHub-hosted Ubuntu with Playwright and Chromium installed by the workflow. It is not part of the Netlify production build.

## 5. Security and privacy assertions

Current source/configuration assertions:
- CSP limits default, base, object, frame, form, script, style, image, font and connection sources; inline script/style remain permitted because the page currently contains inline CSS/JavaScript.
- X-Content-Type-Options is nosniff.
- Referrer-Policy is strict-origin-when-cross-origin.
- X-Frame-Options is DENY and CSP frame-ancestors is none.
- Camera, microphone and geolocation permissions are disabled.
- The calculator does not call fetch, XMLHttpRequest or sendBeacon and does not use localStorage/sessionStorage.
- There is no account, checkout, payment integration or third-party analytics implementation in the candidate source.
- Contact/feedback uses a user-controlled mailto draft; it does not send automatically or attach calculation values.

These assertions do not establish that Netlify or Gmail process no personal data. Hosting request logs and voluntary email enquiries require separate data mapping. A standalone privacy notice remains a release blocker.

## 6. Build and publishing checks

The hosted workflow verifies:
- Google Search Console verification token appears exactly once.
- Canonical and Open Graph URLs use the Calderform hostname.
- Old hostname is absent from candidate HTML.
- Public robots.txt and sitemap.xml exist and contain the canonical URL.
- Sitemap parses as XML and lists the homepage only.
- Netlify publishes the public directory.
- Netlify build runs the deterministic test before copying the root homepage.
- Simulated publish output contains the tested homepage and crawler files.

The simulation is not a live Netlify deploy. A successful GitHub Actions run does not prove the actual production branch, deploy commit, build environment or preview URL.

## 7. Evidence record

Prior exact candidate revisions have passed:
- 52 named deterministic regression checks.
- 10,000 deterministic arithmetic cases.
- 11 selected WCAG AA contrast pairs.
- 10/10 headless Playwright browser checks.
- Hosted push and pull-request CI.

The expanded suite and the additional formula/accessibility checks were committed on 31 December 2026. Exact candidate code commit 2c935b498e14c8e409ecc346c295b71a6fe1e136 passed both hosted workflows:
- [Push run 236](https://github.com/patelumair07-del/update-package/actions/runs/52925197500): PASS.
- [Pull-request run 237](https://github.com/patelumair07-del/update-package/actions/runs/52925204225): PASS.

Both workflow logs explicitly show **60/60 deterministic checks passed**, **11/11 browser checks passed**, and zero browser smoke failures. The workflow also passed crawler/SEO/publish-output validation and Playwright/Chromium installation.

## 8. Manual acceptance still required

Before release:
- Inspect the candidate at desktop, tablet and mobile sizes using an authorised preview.
- Check visual hierarchy, spacing, clipped content, sticky navigation, calculator panel and footer.
- Test keyboard navigation through all links, buttons, fields, presets, comparison, copy and print.
- Test at least one screen reader and browser combination; verify headings, labels, live status announcements and error handling.
- Test browser zoom and text resizing.
- Inspect actual preview response headers, cookies, storage and network requests.
- Confirm the contact route opens the expected mail client without including calculator figures.
- Confirm actual production deployment provenance and compare live content against the approved candidate.

Do not claim these checks are complete from static source inspection or headless CI alone.

## 9. Release decision

**Automated QA is a strong candidate signal, not a release approval.** Legal identity/address, standalone privacy notice, hosting/mailbox data map, ICO fee assessment, manual visual/screen-reader acceptance, preview access, production provenance and explicit owner approval remain separate gates.

## Transparent calculation explanation — 31 December 2026

The calculator UI now includes a native, keyboard-operable disclosure titled “How the estimate is calculated”. It explains:
- Labour allowance from hours multiplied by the hourly value of time.
- Addition of other costs and application of the contingency reserve.
- Suggested selling price as estimated cost divided by one minus the target profit margin.
- The difference between margin and markup.
- Upward penny rounding and the fact that omitted costs affect the result.

This is explanatory copy, not a new accounting feature. The arithmetic is unchanged. A new deterministic assertion and a new Playwright browser check verify the disclosure content and its open/closed interaction. The expected suite totals are now 59 named deterministic checks and 11 browser checks; these new totals must be confirmed from the fresh hosted run logs before being described as passed.

## Accessibility and regression corrections — 31 December 2026

- All six calculator numeric inputs and the read-only estimate-summary textarea now reference explanatory help text using aria-describedby.
- The pricing-method disclosure explains the cost/contingency/margin formula and is suppressed in print mode to keep printed output focused on the estimate.
- The test runner's help-association check accepts both input and textarea elements. An initial test-harness failure occurred because the summary field is a textarea, not an input; the matcher was corrected and the final 60-check suite passed.
- The published homepage copy was synchronised with the root homepage after the formula disclosure was added. The existing byte-parity test caught the mismatch before the copy was corrected. Current root and public homepage content hashes match.
