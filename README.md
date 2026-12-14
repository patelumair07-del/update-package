# Calderform — Public Beta 0.20

Calderform's pre-launch website for independent UK service businesses. The only currently available tool is the free Job Pricing Calculator. JobDesk and the other paid products remain private testing, research or concept work; no paid products or purchases are open.

## Canonical source and publishing
- `index.html` is the canonical site source on the `main` branch.
- `netlify.toml` publishes the `public/` directory and copies the canonical root `index.html` into `public/index.html` during the Netlify build.
- At the 29 November 2026 source audit, root `index.html` and `public/index.html` had identical Git blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`.
- The site is static HTML/CSS/vanilla JavaScript with one inline calculator script and no external JavaScript dependencies.
- The calculator uses BigInt integer-pence arithmetic and runs locally in the browser. It does not save calculator inputs or submit feedback.

## Run locally
Open `index.html` in a browser. For a local server, use a trusted static file server. No framework or build step is required for local review.

## Updating
Keep the canonical root `index.html` as the source of truth. If preparing a candidate, preserve the current known-good file, run the calculator arithmetic and interaction regression suite, inspect mobile and keyboard behaviour, and verify the exact candidate hash before any production deployment. Do not add forms, analytics, payment links or data collection without explicit approval and a privacy review.

## Release controls
- No paid sales are open.
- Do not change Payhip, banking, payment settings or production deployment without the required explicit approval.
- Source parity does not prove live deployment parity; check the actual Netlify deployment separately.
- Internal plans and release evidence live in `internal/` and are not public product claims.


## Operational control checkpoints — 14 December 2026

- Support and complaints procedures now include mailbox-security checks, personal-data incident escalation, breach recording and a retention-decision process. These are documented controls, not evidence that the Gmail account has been configured or monitored.
- The sole-trader runbook records the corresponding mailbox, incident-response and retention tasks. MFA/recovery/session/forwarding checks, response targets and category-specific retention periods remain owner decisions.
- JobDesk v0.10 has a separate source-level data-flow/privacy review in the private JobDesk engineering branch: `internal/jobdesk/verification-2026-12-09.md`. It documents browser-local storage, user-triggered CSV/JSON exports, unencrypted downloaded files and the limits of in-app deletion. This does not make JobDesk customer-ready; its private HOLD remains unchanged.
- The public calculator and private JobDesk are different data surfaces. Do not apply JobDesk's browser-local storage findings to the calculator, or infer hosting-provider behaviour from either source review.
- No privacy/legal draft is approved for publication. No customer access, paid offer, merge or deployment is authorised by these internal updates.
