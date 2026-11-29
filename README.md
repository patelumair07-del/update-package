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
