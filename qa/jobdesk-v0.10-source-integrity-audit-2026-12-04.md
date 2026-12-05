# JobDesk v0.10 — source integrity and static release audit

**Date:** 4 December 2026  
**Status:** Static verification only — PRIVATE / HOLD  
**Source:** Personal Library file `jobdesk.html`  
**Source size:** 28,477 bytes  
**SHA-256:** `952dfbbde560a59618f347c04287806e80eb9b51862dce3c0db4269d510a3be0`

## What was verified in this run

| Check | Result | Evidence |
|---|---|---|
| Exact source bytes | PASS | Materialised source is 28,477 bytes and SHA-256 matches the recorded source digest above |
| Inline JavaScript extraction | PASS | One inline script extracted to a temporary file |
| JavaScript syntax | PASS | `node --check` completed with exit code 0 under Node v22.16.0 |
| Duplicate HTML IDs | PASS | Static scan found no duplicate ID attributes |
| External script dependencies | PASS | No script `src` dependencies found |
| External stylesheet dependencies | PASS | No stylesheet `href` dependencies found |
| Key feature markers | PASS | Source contains CSV, backup, restore, print, actuals, margin and contingency implementations |
| Original ZIP package | NOT VERIFIED | No matching JobDesk ZIP artifact was found in the available Library search |
| Real browser / file-origin test | NOT RUN | This run did not have an available browser automation runtime |
| Physical mobile / desktop devices | NOT TESTED | No physical-device test was performed |
| Live Payhip checkout / payout | NOT VERIFIED | No live payment account or checkout verification was performed |

## Interpretation

The exact HTML source is now independently integrity-checked against its recorded SHA-256. Its inline JavaScript parses successfully. It is self-contained with respect to external JavaScript and stylesheet references, and the static scan found no duplicate IDs.

This is useful evidence about the source file only. It does not prove the source is the exact file inside the eventual customer ZIP, that the browser will persist local storage when opened from a downloaded file, or that the full customer delivery process works.

## Packaging gate

Before release:
1. Obtain the original intended customer ZIP from its authoritative source.
2. List archive contents and test archive integrity.
3. Extract the HTML and compare its SHA-256 with the source hash above.
4. Check for unexpected extra files, executable content, stale versions or sensitive data.
5. Test the extracted HTML from its real file location in supported browsers.
6. Save a sample job, close the browser, reopen the same file and confirm persistence.
7. Test CSV export, JSON backup, merge, replace and restore from the extracted customer copy.
8. Confirm the delivered version and release notes match the sales listing.

## Release decision

**Remain PRIVATE / HOLD.** Do not upload or activate the Payhip listing, accept payment, or publish marketing that says JobDesk is available until the package and customer delivery path are verified and release approval is given.
