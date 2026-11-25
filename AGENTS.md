# AGENTS.md

## Architecture
- Static site with no build step. The whole site is `public/index.html`, with inline `<style>` and `<script>`.
- `netlify.toml` sets `publish = "public"` and adds basic security headers.

## Conventions and decisions
- The owner supplies the site as a packaged `index.html`. Updates normally replace that file completely. Keep its content and copy exactly as supplied unless asked to change them.
- Calculator maths uses BigInt pence and rounds up with ceiling division. Don't switch to floating-point currency maths.
- The site states clearly that no payments are accepted, no data is stored and no feedback is submitted. Do not add forms, analytics or payments without an explicit request, because that would contradict the on-page copy.
