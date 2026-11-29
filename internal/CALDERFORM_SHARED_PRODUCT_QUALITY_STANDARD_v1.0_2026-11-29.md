# Calderform — Shared Product Quality Standard v1.0

**Effective date:** 29 November 2026  
**Owner:** Calderform (sole trader)  
**Status:** Internal mandatory release-control standard  
**Applies to:** Browser apps, downloadable tools, spreadsheets, templates with formulas, and customer-facing digital products.

This standard turns the portfolio quality principles into a repeatable release process. It is not a certification, legal opinion, security audit or claim that any current product has passed.

## 1. Non-negotiable release principles

1. Test the exact customer-facing artifact, not a development copy or a recreated approximation.
2. Preserve source lineage: record the parent version/commit, changed files, build method and final artifact hash.
3. A source parse, static scan, simulated test or screenshot is not a substitute for real interaction testing.
4. Never describe a test as passed unless the test actually ran and its result was observed.
5. Any P0 or P1 defect blocks release. Do not waive data loss, incorrect financial calculations, privacy exposure or broken core workflows.
6. Never silently discard customer data. Destructive actions need a clear warning, confirmation and a tested recovery route where recovery is possible.
7. Keep product claims, screenshots, onboarding and support instructions aligned with the exact shipped version.
8. Do not change production, payments, customer visibility, tracking or paid services without the required explicit approval.

## 2. Stage gates

| Gate | Required evidence | Decision |
|---|---|---|
| G0 — Intake | Named user, problem, core outcome, exclusions, owner and product state | Reject vague or duplicate work |
| G1 — Specification | Requirements, acceptance criteria, data/privacy map, supported platforms and risks | Approve scope for prototype |
| G2 — Build identity | Parent/source reference, version, change log, reproducible build steps and artifact inventory | Accept candidate for QA |
| G3 — Functional QA | Normal, boundary, invalid, empty, cancellation and error-path tests | Fix defects; no release on P0/P1 |
| G4 — Data & recovery | Persistence, migration, backup, restore, export/import and destructive-action checks as applicable | Block on loss/corruption |
| G5 — Experience QA | First-use task, keyboard, accessibility, mobile/responsive, browser and performance checks | Fix material usability/accessibility failures |
| G6 — Release candidate | Full regression, known limitations, support docs, exact-package retest and signed-off evidence | Go / hold |
| G7 — Controlled release | Approved destination, listing/version/price/visibility checks and post-release smoke test | Release only within approved scope |
| G8 — Post-release | Support triage, defect monitoring, customer feedback, rollback/withdrawal plan | Patch, pause or withdraw as evidence requires |

A gate may be marked **PASS**, **FAIL**, **BLOCKED** or **NOT RUN**. “Not run” must never be converted into “pass”.

## 3. Universal test matrix

Every interactive or data-bearing product must have a product-specific test plan covering all applicable rows.

| Area | Minimum test cases |
|---|---|
| Core task | First use; expected happy path; task completion without coaching; repeat task |
| Inputs | Blank, whitespace, malformed, wrong type, zero, negative, decimal, large and boundary values |
| State | Create, read, update, delete, duplicate, cancel, undo/recovery where supported |
| Persistence | Save, reload, close/reopen, browser restart and second-device behaviour where claimed |
| Data integrity | Schema/version validation, partial failure, interrupted save, stale state and multi-tab conflict |
| Backup/restore | Valid backup, wrong version, malformed/truncated file, duplicate records, merge/replace, failed restore and preservation of pre-restore data |
| Export | Actual downloaded file, filename, encoding, headers, row count, quoting, formula-injection safety and reopen in a suitable application |
| Print | Actual print preview/output, page breaks, clipping, hidden controls and private/customer-facing content |
| Accessibility | Keyboard-only completion, visible focus, labels/names, semantic headings, contrast, zoom/reflow and error announcements |
| Responsive | Narrow phone, larger phone, tablet and desktop; no clipped controls or unintended horizontal scroll |
| Compatibility | Named minimum supported browser/OS plus current relevant engines; document unsupported environments |
| Performance | Startup, core interaction, large-but-realistic dataset, memory growth and avoidable blocking |
| Privacy/security | Data minimisation, storage location, third parties, secrets, unsafe rendering, injection and clear privacy boundaries |
| Documentation | Setup, first-run, examples, limitations, backup, troubleshooting, support contact and version match |
| Regression | Existing features, previous accepted behaviours, old backup formats and migration compatibility |

For non-interactive documents/templates, replace irrelevant rows with formula integrity, print/layout, editability, accessibility, compatibility and scenario coverage. Record why a row is not applicable.

## 4. Product-specific minimum profiles

- **Calculators:** independently derive expected outputs; document formula, units, rounding, margin/markup and exclusions; test blank/zero/negative/large values, presets, reset, stale-result handling, copy and print.
- **JobDesk/job records:** save/edit/delete/render; persistence after genuine restart; multi-tab conflict; CSV content inspection; JSON backup; merge/replace; malformed restore; storage unavailable/quota; print privacy; distinguish recorded surplus from full net profit.
- **Quote follow-up:** date/time-zone boundaries, overdue/rescheduled/cancelled/won/lost states, duplicate quote IDs and reminder consent if reminders are added.
- **Scope/change documents:** original scope, exclusions, variation request, price/time impact, approval/rejection, version history and clear non-legal-advice boundary.
- **Cost review sheets:** independent formula checks, missing vs zero values, negative adjustments, rounding, estimated/actual separation and no unsupported net-profit claim.
- **Tax/admin tools:** tax-year boundaries, rules/version dates, source references, employee vs self-employed distinctions, export completeness and explicit boundaries around tax advice, filing and MTD.
- **Parcel tools:** unique order/parcel references, split shipments, carrier changes, returns, claims, refunds/replacements and reconciliation against fictional carrier statements.
- **Home-working tools:** employee/self-employed pathways, daylight-saving/time-zone behaviour, privacy, reminders, user-controlled export and deletion; no covert monitoring.

## 5. Test evidence rules

Every test record must identify:
- Product, version, test-plan revision and exact artifact filename.
- SHA-256 of the tested artifact (or source commit/blob for a hosted source).
- Build/source parent and any generated build steps.
- Tester, date/time and test environment: device, OS, browser and version.
- Preconditions, test data (fictional/anonymised), steps, expected result and actual result.
- Outcome: PASS / FAIL / BLOCKED / NOT RUN.
- Defect ID/severity, evidence reference and retest result where relevant.

Separate evidence classes:
- **Static:** source inspection, syntax, lint, dependency and security scans.
- **Unit:** isolated function/calculation tests.
- **Integration:** storage, file, browser and service interaction.
- **End-to-end:** real user workflow in a supported environment.
- **Manual experience:** visual, keyboard, assistive-technology and physical-device review.
- **Operational:** packaging, install/open, delivery, update, rollback and support readiness.

A simulated browser, mocked storage, stubbed print or captured in-memory download must be labelled as simulated. It cannot close a real-browser, persistence, print or download gate.

## 6. Defect severity and disposition

- **P0 — Critical:** data loss/corruption, materially wrong financial result, privacy/security exposure, unsafe restore or unusable core task. Release blocked; stop distribution if already released.
- **P1 — Major:** core workflow unreliable, export/restore/print broken where promised, serious accessibility barrier or material compatibility failure. Release blocked unless the affected feature is removed from the product and claims, then the revised artifact is retested.
- **P2 — Moderate:** limited impact with a safe workaround. Document, prioritise and decide before wider release; disclose if it affects buyer expectations.
- **P3 — Minor:** cosmetic or low-impact issue. Record and schedule; verify it does not conceal a more serious defect.

Every defect follows: reproduce → record → assess severity → fix → rebuild → rerun failing test → rerun related regression → review the exact artifact. Do not close a defect from code inspection alone if the original failure was behavioural.

## 7. Release manifest template

Copy this into each release evidence folder and complete every field:

```text
Product:
Release/version:
Release state: concept / prototype / private test / release candidate / released
Candidate filename(s):
Archive member inventory:
Source repository + branch + commit:
Parent version/commit:
Build instructions:
Artifact SHA-256:
Manifest/test-plan revision:
Supported OS/browser/device matrix:
Tests passed:
Tests failed:
Tests blocked/not run:
Open defects and severity:
Known limitations:
Data storage and backup explanation:
Customer documentation version:
Rollback/withdrawal location:
Commercial destination and approved price/visibility:
Approvals and date:
Final decision: GO / HOLD / REJECT
```

A manifest is incomplete if any field is unknown; label it unknown rather than guessing.

## 8. Go/no-go checklist

- [ ] User, problem and promised outcome are clear.
- [ ] Product claims match the actual artifact.
- [ ] Exact candidate artifact and source lineage are recorded.
- [ ] All P0/P1 defects are closed.
- [ ] Core end-to-end paths pass in the supported real environment.
- [ ] Calculations/formulas have independent expected-value checks.
- [ ] Data persistence, backup, restore and export pass where applicable.
- [ ] Accessibility and responsive checks pass at the stated support level.
- [ ] Security/privacy review and data-handling explanation are complete.
- [ ] Documentation, support route and known limitations are ready.
- [ ] Full regression and exact-package retest pass.
- [ ] Release destination, price, visibility and deployment scope are explicitly approved.
- [ ] Rollback/withdrawal path is available.
- [ ] Post-release smoke test is defined.

Any unchecked critical item means **HOLD**. A commercial release also requires the business/legal/customer-trust gates in the Calderform operating system.

## 9. Calderform-specific operating rules

- Maintain one primary product release at a time; parallel work is limited to research and low-risk preparation.
- Use fictional data in demonstrations and tests. Do not request customer client records or financial documents for basic usability research.
- No customer outreach, public posts, production deployment, Payhip changes, banking changes, paid services or analytics activation without the relevant approval.
- Do not infer customer demand from public anecdotes, compliments, clicks or hypothetical interest.
- Keep free utilities, paid products and discovery concepts clearly distinguished.
- Prefer small, focused tools; do not create a shared framework by abstracting untested patterns.
- Preserve old accepted data formats or document and test a migration path.
- Review this standard after a material incident, repeated defect pattern or significant change in supported platform.

## 10. Related internal documents

- [Competitive Advantage & Portfolio Quality Operating System](CALDERFORM_COMPETITIVE_ADVANTAGE_AND_PRODUCT_QUALITY_SYSTEM_2026-11-29.md)
- [Master Portfolio & Delivery Register](CALDERFORM_MASTER_PORTFOLIO_DELIVERY_REGISTER_2026-11-29.md)
- [Execution Review & Next Actions](CALDERFORM_EXECUTION_REVIEW_AND_NEXT_ACTIONS_2026-11-29.md)
- [Product Asset Inventory & Release Evidence](CALDERFORM_PRODUCT_ASSET_INVENTORY_AND_RELEASE_EVIDENCE_2026-11-29.md)

**Release principle:** Calderform does not ship because a deadline arrives or a checklist looks complete. It ships when the exact product has demonstrated that it safely and reliably delivers the outcome being sold.
