# JobDesk v0.10 — Private Demonstration Script
**Prepared:** 29 November 2026  
**Status:** Internal demonstration draft — not public launch material  
**Audience hypothesis:** Independent solo service operators  
**Purpose:** Show the real workflow in under four minutes without overstating the product.

## Rules before recording or demonstrating
- Use only the exact release candidate that has passed the applicable test gate.
- Until real-browser testing is complete, this script is for planning and controlled internal rehearsal only.
- Use fictional data. Never display customer names, addresses, contact details, invoices or real business records.
- Do not imply cloud sync, accounting integration, tax calculations, customer management or automatic tracking.
- Do not call recorded surplus complete net profit.
- Do not describe the product as released or invite purchases while the release is on HOLD.

## Demo scenario
A fictional solo operator estimates a small service job:

| Input | Example |
|---|---:|
| Job label | TEST — kitchen clean |
| Work hours | 4 |
| Hourly labour value | £20 |
| Materials | £15 |
| Travel & other | £5 |
| Contingency | 10% |
| Target margin | 20% |

Expected reference calculation:
- Labour value: £80.00
- Contingency allowance: £10.00
- Estimated cost: £110.00
- Suggested price: £137.50
- Intended surplus at target margin: £27.50

These values are a reference fixture, not proof of the browser UI. Confirm them against the exact tested build before using them in a recording.

## Four-minute storyboard

### 0:00–0:25 — State the problem
**Show:** JobDesk opening screen.

**Narration:**  
“Small service jobs can look profitable until you account for your time, materials and travel. JobDesk gives you a simple place to estimate a price and later record what actually happened.”

**Avoid saying:** “This guarantees profit” or “This replaces your accounts.”

### 0:25–1:20 — Build the estimate
**Show:** Enter the fictional values above and calculate.

**Narration:**  
“Start with the time you expect to spend and the value you place on that time. Add materials and travel or other costs. Then set a contingency allowance and a target profit margin. The margin is a percentage of the selling price, not a markup on cost.”

**Show:** The estimated cost and suggested price. Pause long enough for the figures to be read.

### 1:20–2:00 — Save the job
**Show:** Save the fictional estimate, then open Saved jobs.

**Narration:**  
“Give the job a reference you recognise, without entering customer personal details. You can return to the saved estimate in this browser.”

**On-screen caveat:**  
“Records are stored locally in this browser. They are not cloud-synchronised. Test storage and keep backups.”

### 2:00–2:50 — Record the outcome
**Show:** Open the fictional saved job and enter actual revenue £140 and actual cost £115.

**Narration:**  
“Once the work is complete, record the revenue and cost figures you have. You can then compare the estimate with the recorded outcome. The result only reflects the figures entered; overheads, tax and other omitted costs are not automatically included.”

**Expected example:** Recorded surplus £25.00 if the application defines it as actual revenue minus actual cost. Verify the exact displayed label and calculation against the release build before recording.

### 2:50–3:30 — Show exports
**Show:** CSV export and JSON backup controls, without claiming success unless the actual browser download is verified.

**Narration:**  
“CSV gives you a spreadsheet-friendly summary. JSON is the backup format for restoring saved jobs. Keep backups separately from the browser and the application file.”

**Show:** Merge and Replace options only after real restore tests have passed. Explain that Replace replaces the current list.

### 3:30–4:00 — Close honestly
**Show:** Product overview and support route, once approved.

**Narration:**  
“JobDesk is a focused local tool for estimating and reviewing service jobs. It is not a cloud accounting package, invoicing system or tax calculator. Check the supported-browser guidance and keep your own records and backups.”

## Questions to ask after the demonstration
Do not lead the participant toward positive feedback.

1. “What do you think this tool helps you do?”
2. “Which part would you actually use in your current workflow?”
3. “What would you still need to do somewhere else?”
4. “What is confusing or missing?”
5. “How do you currently compare the estimate with the final job outcome?”
6. “What would make you trust or distrust saving records in a browser?”
7. “Would you use this again next week? Why or why not?”
8. “At a one-off price of £9.99, what would you need to see before deciding whether to buy?”

Record the participant's words accurately. A polite compliment is not evidence of willingness to pay. A stated intention is weaker than a completed paid purchase.

## Recording and publication acceptance
- [ ] Exact build version and SHA-256 recorded.
- [ ] All figures checked against the exact application build.
- [ ] Real browser and device identified.
- [ ] Storage, save, reopen, actuals, CSV, JSON and restore actions genuinely demonstrated.
- [ ] No real customer or personal data visible.
- [ ] Captions and readable zoom included.
- [ ] Keyboard focus and text are visible where relevant.
- [ ] Caveats remain on screen long enough to read.
- [ ] No unsupported claims, testimonials or endorsements.
- [ ] Publication separately approved after release, privacy and legal gates pass.

## Current decision
This script is a production aid only. It does not establish product readiness, customer validation or permission to publish. JobDesk v0.10 remains **HOLD** pending real-browser verification.
