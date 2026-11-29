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
