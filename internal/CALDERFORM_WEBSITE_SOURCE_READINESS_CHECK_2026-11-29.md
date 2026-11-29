# Calderform — Website Source Readiness Check
**Date:** 29 November 2026  
**Scope:** GitHub default-branch source and Netlify configuration only. This is not a live deployment, browser, visual, accessibility or production audit.

## Files inspected

- `index.html` — SHA/blob: `2e42d035006bccf1a21856263d2cf1f4187233d9`; 42,813 characters.
- `public/index.html` — same SHA/blob and content.
- `netlify.toml` — publish directory `public`; build command `cp index.html public/index.html`.
- No root `robots.txt`, `public/robots.txt`, root `_headers` or `public/_headers` was present in the inspected repository paths.

## Findings

### F-01 — Pre-launch indexing control is not visible in the checked source
**Severity: P1 — verify before treating the public site as a controlled pre-launch page.**

The checked `index.html` contains no `meta name="robots" content="noindex"` or equivalent robots directive. The checked `netlify.toml` sets security headers but no `X-Robots-Tag` header. No repository robots.txt or _headers file was found at the inspected paths.

The build command copies the root `index.html` into `public/index.html`, so the root file is the effective source for Netlify builds. The public source and root source currently have the same content hash.

**Impact:** The repository source does not demonstrate the pre-launch noindex safeguard previously expected. Netlify deploy previews may have platform-level behaviour, and the live production response may differ; neither was verified here. Do not claim the live site is indexed or unindexed from this source-only check.

**Required action:** Before any production deployment or public release, verify the live response headers and rendered HTML for the production URL and every preview URL. If noindex is still required, implement an explicit, tested control in the correct deployment configuration, verify it on the deployed response, and preserve it through all future builds. No change was made during this audit.

### F-02 — Terms readiness is not established
**Severity: P1 before paid sales.**

The page contains terms-related wording, but the source review did not establish a dedicated, complete, published terms page or an explicit terms link. The current public directory contains only `index.html`. This is not proof that no external terms document exists; it means the repository does not provide one.

**Required action:** Create and review appropriate sales terms, digital-content delivery/cancellation and refund information before paid activation. Link them clearly from the purchase journey. Do not activate sales until this is complete.

### F-03 — Privacy and contact are partial rather than complete
**Severity: P1 before tracking or paid sales.**

The page has a privacy-related link/section and a contact email reference, but this source check does not establish a complete privacy notice, controller disclosures, retention, processors, data-subject rights or a functioning support workflow. No external tracking script was found in the inspected HTML. That is a source observation, not a live network audit.

**Required action:** Complete and review the privacy notice and business disclosures; keep non-essential analytics disabled until the lawful basis/consent and vendor review are complete.

### F-04 — Calculator source has promising arithmetic structure; runtime remains unverified
**Severity: P0/P1 only if tests expose a defect; currently a test gap.**

Static inspection found:
- A single inline script (6,074 characters).
- Integer-pence conversion and BigInt intermediate calculations.
- Ceiling division for labour, contingency-adjusted cost and margin-based selling price.
- A form validity check and a finite-number guard.
- Clipboard and print actions are present.
- No duplicate HTML IDs were detected by a simple source scan.
- No external script source was found in the inspected HTML.

This is a source-level observation only. No DOM/browser execution or independent end-to-end calculation test was performed.

**Required action:** Test against independently hand-calculated cases, including zero, decimal, boundary, invalid, high-value and margin-limit inputs. Verify copy and print in real browsers; verify keyboard-only use, focus, screen-reader labels, mobile overflow and actual deployed behaviour.

## Source-only checks performed

| Check | Result |
|---|---|
| Root/public HTML hash comparison | Same source hash |
| Duplicate IDs | None found by simple scan |
| Inline scripts | One |
| External script tags | None found |
| Robots noindex in HTML | Not found |
| X-Robots-Tag in checked Netlify config | Not found |
| Repository robots.txt / _headers | Not found at inspected paths |
| Payhip buy URL in page source | Not found |
| Live production response | Not verified |
| Real browser / mobile QA | Not run |

## Release and change control

- No website source, Netlify setting, DNS, deployment, Payhip listing, analytics or sales setting was changed.
- Do not deploy a fix until the user authorises production changes.
- The checked source is not evidence that Netlify production currently serves this exact commit.
- Keep the paid products private and the pre-launch restrictions intact.
- Re-run source checks and then verify the actual deployment after any approved change.

**Conclusion:** The calculator is a useful existing acquisition tool, but the current repository source does not prove that pre-launch indexing safeguards or complete legal/trust pages are in place. Resolve and verify these before public launch.
