# Calderform — Product Asset Inventory & Release Evidence Register
**Created:** 29 November 2026  
**Purpose:** Establish one auditable record of the exact artifacts and evidence required to develop, test and release every Calderform product.  
**Status:** Initial inventory from the GitHub default-branch tree; other storage locations have not yet been searched.

## 1. Why this register exists

Calderform cannot run reliable regression testing across a product portfolio if the team cannot identify the exact source, release candidate, test suite and previous known-good version for each product.

This register deliberately separates:
- A product idea from a specification.
- A specification from an implementation.
- An implementation from a tested release candidate.
- A tested release candidate from a public release.

A product is not "tested" merely because a specification or source file exists.

## 2. Repository inspection result

Repository: https://github.com/patelumair07-del/update-package  
Branch inspected: `main`  
Inspection date: 29 November 2026  
Method: recursive Git tree listing.

Tracked root/public files:
- `index.html`
- `public/index.html`
- `netlify.toml`
- `README.md`
- `AGENTS.md`

Tracked internal documents include:
- Calderform portfolio strategy and master register.
- Technical audit and customer discovery plan.
- JobDesk v1 product specification.
- TaxDesk requirements v0.1.
- ParcelDesk opportunity assessment v0.1.
- Website source readiness audit.
- Competitive advantage and product quality system.
- Competitor benchmark and customer validation plan.

**Not found in this repository tree:** JobDesk application source/archive, calculator test suite, Job Cost Review Sheet artifact, Quote Follow-up Tracker implementation, Job Scope & Change Pack implementation, TaxDesk implementation, ParcelDesk implementation, HomeDesk implementation or a portfolio-wide automated test suite. A separate Library search subsequently located the JobDesk v0.10 HTML and a test report; this confirms those two Library artifacts exist, but they are not tracked in this repository.

This is a repository-only observation. It does not prove that files are absent from the user's device, project Library, Payhip, another repository or another storage service.

## 3. Initial product inventory

| Product | Known artifact/evidence | Current status | Test status | Next required evidence |
|---|---|---|---|---|
| Calderform website | Root/public HTML and Netlify config in repo | Existing source; live deployment not verified in this audit | Static inspection only | Exact deployed commit, live headers/HTML, mobile and accessibility QA |
| Free Job Pricing Calculator | Embedded in website HTML | Existing source | Arithmetic and interaction runtime tests outstanding | Independent expected-value test cases, real-browser run, mobile and keyboard evidence |
| JobDesk | `jobdesk.html` and `TEST_REPORT.txt` located in Library; JobDesk spec in repo | Private RC 0.10 artifact located; original ZIP not yet located/compared | 41 prior simulated checks + 8/8 calculation-function vectors + 9/9 validation/merge logic vectors; real-browser gate outstanding | Original ZIP, exact archive comparison, real browser storage/download/restore/print and device tests |
| Job Cost Review Sheet | Mentioned in portfolio and website context | Private testing mentioned; exact artifact not located in repo | Unverified | Exact file, formula audit, test cases |
| Quote Follow-up Tracker | Concept/specification references only | Concept | Not built/tested in inspected repo | User workflow evidence and exact artifact if one exists elsewhere |
| Job Scope & Change Pack | Concept/research references | Research prototype mentioned; exact artifact not located | Not verified | Exact artifact, scenario/legal-boundary review |
| TaxDesk | Requirements v0.1 document | Discovery/specification only | No implementation to test in repo | Five interviews, validated problem and scope |
| ParcelDesk | Opportunity assessment v0.1 document | Discovery only | No implementation to test in repo | Seller interviews and workflow evidence |
| HomeDesk | Product idea in portfolio | Discovery hypothesis | No implementation to test in repo | Employee/self-employed interviews and scope definition |

## 4. Required artifact intake

For each existing product, obtain or locate:
1. Canonical source folder or exact source archive.
2. Last known-good version and exact current candidate.
3. SHA-256 for every release candidate.
4. Build/run instructions and required browser/runtime versions.
5. Test fixtures using fictional data.
6. Automated tests and their exact command.
7. Manual critical-path checklist.
8. Known issues and severity.
9. Data schema and backup compatibility policy.
10. Changelog and release decision.

Do not overwrite the last known-good release while testing a candidate. Keep a separate candidate copy and record parent version.

## 5. Product status vocabulary

- **Idea:** problem hypothesis only.
- **Discovery:** customer problem research underway.
- **Specified:** requirements written, no working code implied.
- **Prototype:** partial implementation; not suitable for customer records.
- **Private test:** artifact exists and is being evaluated by selected testers.
- **Release candidate:** feature scope frozen for final QA; not yet approved for sale.
- **Released:** exact artifact passed its release gate and public availability is authorised.
- **Paused/retired:** not actively developed; preserve records and explain why.

## 6. Minimum release evidence bundle

Every release candidate should have:
- Version number and date.
- Parent version/source commit.
- Source and packaged artifact hashes.
- File inventory.
- Build output or reproducible build instructions.
- Automated test results.
- Manual test results with browser/device and date.
- Screenshots or recordings for visual/interaction claims, where available.
- Defect list and closure evidence.
- Data migration/backup compatibility result.
- Privacy/security review.
- Known limitations and support instructions.
- Release approval record.

## 7. QA execution sequence

For each change:
1. Confirm exact baseline and preserve it.
2. Build the candidate.
3. Run automated unit and regression tests.
4. Test real user workflows manually.
5. Test responsive layout, keyboard and accessibility.
6. Test persistence, exports, backups and restore if relevant.
7. Review performance, errors, privacy and security.
8. Record defects with P0/P1/P2/P3 severity.
9. Fix defects and rebuild.
10. Repeat all affected tests plus regression tests.
11. Verify the exact packaged file is the one tested.
12. Release only after all P0/P1 defects are closed and approval exists.

## 8. Current blockers

- JobDesk v0.10 exact archive is not available in the inspected repository. Real-browser verification remains outstanding.
- The Chromebook Remote Desktop Commander device was last reported offline in prior operations. No new installation or device modification is authorised.
- Other product artifacts have not been confirmed in this repository; they must not be treated as build-ready.
- Live Netlify deployment state has not been established by this inventory.
- No customer interviews or external outreach have been conducted as part of this inventory.

## 9. Next operational actions

1. Locate the exact JobDesk v0.10 archive and verify its SHA-256 before testing.
2. Locate the Job Cost Review Sheet and establish whether it is a separate product or belongs inside JobDesk.
3. Locate any Quote Follow-up Tracker and Job Scope & Change Pack artifacts; classify each accurately.
4. Create a single product evidence folder or versioned repository location only after choosing the canonical storage location.
5. Add a regression suite for the calculator using independently computed expected values.
6. Keep TaxDesk, ParcelDesk and HomeDesk at discovery stage until the problem gates pass.

**Rule:** If the artifact cannot be identified, it cannot be honestly tested, released or sold.


## 10. Library-wide follow-up audit — 29 November 2026

The initial repository-only inventory has been extended to the current Calderform Library. Exact-title and semantic searches were run for JobDesk v0.10, Quote Follow-up Tracker, Job Scope & Change Pack, Job Cost Review Sheet and Free Job Pricing Calculator. The following corrections apply:

### JobDesk v0.10 — archive recovered
- Original Library artifact: `JobDesk_v0.10_Private_RC.zip`, 11,801 bytes.
- Archive SHA-256: `aa40fc6f7ee8d04de86c86a76430bcbbd624f26069d2cfd548f08e54061c0455`.
- ZIP CRC test: PASS; `ZipFile.testzip()` returned no corrupt member.
- Exact members: `jobdesk.html` (28,477 bytes) and `START_HERE.txt` (3,733 bytes); no duplicate or unexpected members.
- Release manifest and included verifier from `Calderform_Launch_Operations_Kit.zip` both passed against the recovered archive.
- ZIP member `jobdesk.html` is byte-identical to the separately stored Library HTML; SHA-256 `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`.
- Extracted inline JavaScript: one block; `node --check` PASS; no external script dependencies; zero `replaceChildren` or `replaceAll` occurrences.
- This closes archive identity and static syntax checks only. It does not establish real-browser storage persistence, downloads, restore, printing, browser-version support, mobile usability or commercial readiness. The managed Chromium navigation restriction remains a blocker; do not bypass it.

### Existing complementary products — artifact search result
- Quote Follow-up Tracker: no exact implementation/source artifact located in the inspected repository or Library search. Website source labels it idea stage / concept only.
- Job Scope & Change Pack: no exact implementation/source artifact located. Website source labels it a research prototype and explicitly says it is not a legal document. Treat as a document concept until the actual artifact is identified.
- Job Cost Review Sheet: no exact worksheet/source artifact located. Website source labels it private testing, but that label is not evidence that a testable artifact exists. Do not call it tested or build-ready.
- Free Job Pricing Calculator: embedded in current website source, not a separate standalone artifact. Root `index.html` and `public/index.html` currently share blob SHA `2e42d035006bccf1a21856263d2cf1f4187233d9`; the page identifies itself as Public beta 0.20. This establishes source-copy parity, not live deployment parity.

### Calculator source-level review
- One inline JavaScript block and no external script tags.
- Uses integer-pence BigInt arithmetic and ceiling division; the target margin is calculated against selling price, not as markup.
- Edits invalidate the previous result and disable copy/print until recalculation.
- Includes three presets, quote comparison, copy fallback and print action.
- Source inspection is not a browser test. The eight arithmetic vectors and 20 boundary/interaction vectors remain a test plan until executed against the exact source in a functioning browser.

### Search limitation
The Library search is broad but not a forensic guarantee that no artifact exists in another folder, device, repository, Payhip account or external storage. The three complementary products remain **artifact not located**, not proof of non-existence. No files were recreated or overwritten during this audit.




## 11. Follow-up portfolio artifact and prototype check — 29 November 2026

A recursive Git tree inspection of the current default branch confirmed that the repository contains no tracked implementation/source artifacts for Quote Follow-up Tracker, Job Scope & Change Pack or Job Cost Review Sheet. GitHub code searches for their exact product names and related phrases returned no matching files. This is repository evidence only; it does not establish absence from every external storage location. No replacements were created.

A TaxDesk MTD Readiness Planner paper prototype has now been added at [TAXDESK_MTD_READINESS_PLANNER_PAPER_PROTOTYPE_v0.1_2026-11-29.md](TAXDESK_MTD_READINESS_PLANNER_PAPER_PROTOTYPE_v0.1_2026-11-29.md). It includes six conceptual screens, four fictional scenarios, a neutral moderated script, scorecard and explicit discovery decision gate. It is internal research material only; no code, customer outreach or public deployment has occurred.

Current TaxDesk status: discovery brief + paper prototype ready for internal review; customer validation not started; implementation not authorised.




## 12. JobDesk Job Reality Review paper prototype — 29 November 2026

Created [JobDesk Job Reality Review Paper Prototype v0.1](JOBDESK_JOB_REALITY_REVIEW_PAPER_PROTOTYPE_v0.1_2026-11-29.md). It defines a six-step paper workflow, a reduced alternative, a fictional JOB-104 scenario, a moderated test, scorecard and evidence-based continue/redesign/stop gate. It explicitly distinguishes partial direct-cost remainder from profit and labels missing data. The paper prototype is not implemented and does not change JobDesk v0.10. Customer validation has not started.
