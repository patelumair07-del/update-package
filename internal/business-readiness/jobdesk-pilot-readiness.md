# JobDesk private pilot readiness gate

**Status: INTERNAL PLANNING ONLY — JobDesk is not approved for public release, paid sale or customer-data use.**

This checklist defines the evidence needed before Calderform invites an external business to test JobDesk. It is a release gate, not a promise that the product currently meets these requirements.

## Current operating boundary

- JobDesk remains private HOLD.
- No public pricing, checkout, subscriptions, sales claims or public availability.
- Do not invite a real business or load its operational/customer records until the owner approves a pilot and the privacy, security and support checks below are complete.
- Use synthetic test records for development and QA.
- Do not treat the public Job Pricing Calculator's privacy notice as sufficient for JobDesk. JobDesk's own data flows, storage, exports, backups and retention must be assessed separately.

## 1. Product behaviour evidence

- [ ] Define the exact pilot scope and the workflows that are in or out.
- [ ] Confirm the core job-record workflow works from creation through edit, close and retrieval.
- [ ] Verify saved records survive refresh, tab closure and browser restart where persistence is intended.
- [ ] Test backup creation, restore, invalid backup rejection and recovery after interrupted writes.
- [ ] Test CSV export with commas, quotes, line breaks, currency values, empty fields and non-ASCII names.
- [ ] Test print output for page breaks, readable tables, clipped content and unwanted UI controls.
- [ ] Confirm duplicate actions do not silently duplicate or overwrite records.
- [ ] Confirm empty, boundary, malformed and unusually long inputs are handled safely.
- [ ] Verify the app explains when data is local to one browser/device and what is not synchronised.
- [ ] Confirm there is a clear empty state, error state and recovery route.

## 2. Data protection and security

- [ ] Map every data field and identify whether it can contain personal data, customer details, addresses, contact details or commercially sensitive information.
- [ ] Document exactly where records, backups and exports are stored and whether any data leaves the device.
- [ ] Inspect all network requests, cookies, browser storage and third-party dependencies in the actual pilot build.
- [ ] Define retention and deletion behaviour, including backups and exported files.
- [ ] Check that one user or workspace cannot read another user's records if multi-user functionality exists.
- [ ] Review backup files for accidental inclusion of credentials, tokens or unrelated browser data.
- [ ] Confirm error messages and logs do not expose customer records or sensitive fields.
- [ ] Complete a separate JobDesk privacy notice and terms review before external use.
- [ ] Decide whether a data-processing agreement or other contractual controls are required for the proposed pilot model.

## 3. Usability and accessibility

- [ ] Complete keyboard-only testing of every core workflow.
- [ ] Check visible focus, labels, error messages, contrast and screen-reader names.
- [ ] Test desktop and mobile layouts at narrow widths and browser zoom.
- [ ] Confirm destructive actions require clear confirmation and provide a recovery path where feasible.
- [ ] Ask at least one person unfamiliar with the app to complete the defined pilot workflow without coaching; record where they get stuck.

## 4. Pilot operations

- [ ] Write a short pilot invitation that states the purpose, duration, scope and known limitations.
- [ ] Obtain explicit agreement before any real business data is entered.
- [ ] Give the pilot user a clear route to report bugs, request help and stop participating.
- [ ] Define who responds to support issues and the expected response window.
- [ ] Define how issues are recorded, prioritised and communicated.
- [ ] Establish a rollback/disable plan if a serious defect or data-loss issue is found.
- [ ] Decide how pilot feedback is collected without gathering unnecessary personal data.
- [ ] Do not promise uptime, data recovery, integrations or features that have not been verified.

## 5. Commercial release gate

- [ ] Decide whether JobDesk will remain a free pilot, become paid software, or use another model.
- [ ] Validate the target customer and the problem JobDesk solves through evidence, not assumptions.
- [ ] Confirm the product's support and maintenance cost can be covered by the proposed model.
- [ ] Confirm legal operator details, support contact, privacy information and terms.
- [ ] If paid access is introduced, review consumer/business customer terms, cancellation/refund rules, payment provider handling and tax/accounting implications before accepting money.
- [ ] Prepare clear product screenshots and an honest feature/limitation list.
- [ ] Obtain explicit owner approval for the first external pilot and again for public launch.

## Decision record

A pilot may proceed only when the product, data-protection, usability and operational sections have evidence attached and the owner explicitly approves the pilot. A public paid launch requires the commercial release gate as well.

**Current decision: HOLD.** No external pilot, public promotion, customer-data import or sale is authorised by this checklist.
