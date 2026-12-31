# AGENTS.md

## Architecture
- Static one-page site using HTML, CSS and inline vanilla JavaScript.
- Root index.html is the canonical source; public/index.html is the Netlify publish copy.
- Netlify publishes public/ and runs scripts/test-calculator.cjs before copying the root homepage to the publish directory.
- No framework or external JavaScript runtime dependencies.

## Calculator invariants
- Currency arithmetic uses BigInt integer pence and ceiling division. Do not replace it with floating-point currency arithmetic.
- Preserve existing calculation behaviour, input limits, presets, estimate comparison, copy/print summary and reset behaviour.
- The calculator processes entered figures in the browser and does not save or submit them.
- The feedback mailto link is user-initiated; it does not automatically send or attach calculator data.

## Product and privacy boundaries
- The free Job Pricing Calculator is the only public product.
- Do not expose internal prototypes or discovery concepts in public product copy.
- Do not add forms, analytics, payment links, tracking, remote submissions or persistent storage without explicit owner approval and a privacy review.
- Do not publish legal identity or residential address details without explicit owner approval.

## Verification and release
- Run node scripts/test-calculator.cjs after changes. It checks arithmetic, page structure, metadata, crawler files, contact route, product boundaries and root/public parity.
- A passing local suite does not establish real browser, mobile, keyboard, screen-reader, hosted CI or production acceptance.
- Work only on isolated candidate branches. Do not merge or deploy without explicit owner approval.
