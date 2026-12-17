# Calderform Customer Validation System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Create one practical internal research guide to test whether Calderform's free job-pricing calculator addresses recurring pricing and quoting problems among independent cleaning businesses and vehicle detailers.

**Architecture:** Deliver a single Markdown document in the existing `internal/` directory. Keep the guide usable without an application, database, paid service, customer contact, or changes to the public website.

**Tech Stack:** Markdown; existing GitHub repository and branch.

**Spec:** `internal/CALDERFORM_CUSTOMER_VALIDATION_SYSTEM_2026-12-08.md` (the approved design in the current project conversation).

## Global Constraints

- No fabricated interviews, customer quotes, market sizes, demand figures, or competitor findings.
- Separate reported opinions from observed behaviour and concrete examples.
- Record contradictory and negative evidence.
- No contacting businesses, publishing outreach, or sending messages without separate owner approval.
- JobDesk remains private HOLD; no sales, checkout, payment, or public launch.
- No new application, database, paid service, production deployment, merge, or unrelated website changes.
- Do not invent Calderform's legal identity, contact details, policies, or compliance status.

## Review Focus

- Leading questions or confirmation bias — check every interview prompt for neutral wording and requests for recent concrete examples.
- False demand signals — ensure compliments, hypothetical interest, and feature requests are not scored as purchase evidence.
- Evidence inflation — require source/date/context and distinguish observed behaviour from self-reported opinion.
- Negative or contradictory findings — include a place to record disconfirming evidence and unresolved uncertainty.
- Scope creep into customer contact or JobDesk launch — state approval boundaries explicitly.

---

### Task 1: Create and review the internal customer validation guide

**Files:**
- Create: `internal/CALDERFORM_CUSTOMER_VALIDATION_SYSTEM_2026-12-08.md`

**Interfaces:**
- Consumes: approved six-section design and existing Calderform business-readiness guardrails.
- Produces: a standalone Markdown guide with hypotheses, neutral interview script, evidence capture template, competitor-review method, evidence scoring rubric, and decision framework.

- [x] **Step 1: Draft the guide structure and research protocol**

Include:
1. Purpose, scope, and current offer being tested.
2. Hypotheses covering pricing errors, labour estimates, overhead allocation, and quoting workflow.
3. Separate neutral interview prompts for cleaning businesses and vehicle detailers, centred on a recent real job and the participant's current process.
4. A reusable evidence record with business segment, date/source, current workflow, concrete example, workaround, impact, quote permission status, and confidence/limitations. Do not collect unnecessary personal data.
5. A competitor/alternative review template that records product, audience, workflow, pricing only when publicly verified, strengths, gaps, and source/date.
6. An evidence rubric that distinguishes observed behaviour, specific past examples, repeated self-reports, opinions, hypothetical intent, and unsupported assumptions.
7. A decision framework for improve calculator / investigate further / investigate JobDesk privately / reconsider segment, with explicit evidence thresholds and a no-decision option.
8. A clear research log template and next-step checklist.

- [x] **Step 2: Check the guide against the approved design**

Verify all six agreed sections are present and the two initial target segments remain cleaning businesses and independent vehicle detailers.

- [x] **Step 3: Run a bias and safety review**

Inspect prompts for leading language; remove any invented facts or market claims; confirm that no section implies customer contact is already authorised; confirm JobDesk remains HOLD.

- [x] **Step 4: Check usability and consistency**

Ensure templates can be copied and reused, scoring definitions are unambiguous, negative evidence has a place, and the guide does not require extra software or paid services.

- [x] **Step 5: Commit the single document to the existing development branch**

Use commit message: `docs: add Calderform customer validation system`.

- [x] **Step 6: Verify the committed artifact**

Fetch the exact committed file from the branch and check that it is non-empty, all required sections are present, and the safety boundaries remain intact. Record the commit SHA and distinguish this source review from any research or customer validation that has not actually occurred.

## Completion boundary

This plan produces an internal research guide only. It does not authorise interviews, outreach, customer data collection, public changes, merging PR #25, or production deployment.


## Execution record — 8 December 2026

- Created `internal/CALDERFORM_CUSTOMER_VALIDATION_SYSTEM_2026-12-08.md` on this branch.
- Acceptance-test RED check: the validator rejected an empty document for the expected missing-content reason.
- Acceptance-test GREEN check: 15 required-content assertions passed and all 12 numbered interview questions were detected in the fetched committed document.
- Independent final source review: 10/10 checks passed for document structure, target segments, consent/privacy boundaries, negative evidence, non-inflated demand claims, JobDesk HOLD and honest statement of current evidence status.
- The committed guide is 338 lines / 20,127 characters.
- No interviews, outreach, surveys, customer-data collection, product instrumentation, JobDesk launch, merge or production deployment occurred.
- The branch remains PR #25, open, draft and unmerged.
- Workspace limitation: implementation was applied through the connected GitHub repository interface; no local repository/worktree or hosted test runner was available. Verification therefore covers the fetched Markdown artifact and its acceptance criteria, not a site build or application test suite.


## Owner decision update — 14 December 2026

The original plan above records the research-design work completed on 8 December 2026. It is retained as history only. The owner has since explicitly decided **not to conduct customer interviews**. Recruitment, interviews, surveys and outreach are not part of Calderform's current operating plan and must not be scheduled or relied upon.

The active evidence route is now limited to genuine inbound email/support evidence, existing privacy-safe aggregate product evidence where available, dated public competitor/operator research, separately owned organic-distribution metrics when available, and reproducible product-friction reports. These sources must be classified by evidence strength and limitations; desk research alone does not prove willingness to pay. No product build, paid offer, publication, merge or deployment is authorised by this historical plan. JobDesk remains private HOLD.
