# JobDesk v0.10 — First-Run Onboarding and Customer Help Draft
**Prepared:** 29 November 2026  
**Status:** Internal draft — not approved for publication  
**Applies to:** JobDesk release candidate 0.10  
**Release gate:** JobDesk remains on HOLD pending approved real-browser, storage, export, restore, print, multi-tab and accessibility testing.

This guide is written from the inspected v0.10 source. It must be checked against the final release build and actual customer-device tests before publication.

## 1. What JobDesk does

JobDesk is a local browser tool for independent service businesses. It helps users:
- Estimate a job price from labour value, materials, travel and other costs, contingency and target margin.
- Save labelled job estimates in the current browser's local storage.
- Record actual revenue and actual cost for completed jobs.
- Review estimated and recorded figures.
- Export a CSV of saved job records.
- Create a JSON backup and restore records later.

It does not provide cloud synchronisation, customer management, scheduling, invoicing, payment collection, tax calculations, VAT calculations or accounting advice.

Use neutral labels such as **recorded surplus** rather than implying a complete measure of net profit. Results can exclude overheads, tax, owner drawings and costs that the user has not entered.

## 2. Before using it for real work

JobDesk stores records in the browser, not in a Calderform cloud account. Storage depends on the browser and the location from which the HTML file is opened. Records may not follow the file if it is moved, renamed or opened in another browser. Clearing browser data can erase them.

Complete this one-time check before relying on JobDesk:

1. Extract the supplied ZIP to a stable folder. Keep the HTML file in that folder.
2. Open that same extracted `jobdesk.html` file in the browser you intend to use.
3. Expand **Before your first job: check this browser**.
4. Select **Check browser storage**. A successful result confirms a temporary write/read test only; it does not prove long-term persistence.
5. Create a clearly labelled test estimate, for example `TEST — remove me`, and save it.
6. Close and reopen the same file from the same location. Check that the test job appears under **Saved jobs**.
7. Create a JSON backup.
8. Delete the test job, then use the restore control in **Merge** mode to import the backup. Confirm that the test job returns.
9. Delete the test job again before entering real records.

If any step fails, do not rely on JobDesk as the only copy of business records. Keep a separate backup and resolve the issue before use.

## 3. Creating a useful estimate

For each job, enter:

| Field | What to enter |
|---|---|
| Job label | A short reference you can recognise. Do not enter customer names, addresses, phone numbers or other personal details. |
| Work hours | Your estimated time for the work, in hours. |
| Hourly labour value | The value you want to assign to each hour of your labour. |
| Materials | Materials and consumables expected for the job. |
| Travel & other | Travel and other costs you want included. |
| Contingency | A percentage allowance for uncertainty or unexpected costs. |
| Target margin | The intended margin as a percentage of the selling price, not a markup percentage on cost. |

Review the entered values before calculating or saving. Include the costs that are relevant to the job; do not assume the calculator can account for costs you have not entered.

**Margin is not markup.** A 20% target margin means the intended surplus is 20% of the selling price. It does not mean adding 20% to the cost.

The suggested price is a calculation based on your inputs. It is not a guarantee that a customer will accept the price or that the price covers every business expense.

## 4. Saving and reviewing jobs

- Use a short, non-personal job label.
- Save the estimate only after checking the inputs.
- Open **Saved jobs** to review saved records.
- Edit a saved estimate when the underlying estimate needs correction.
- Record actual revenue and actual cost when the job is complete, using the figures available to you.
- Compare the estimate with the actual figures, while remembering that omitted overheads and other unrecorded costs affect the result.

Do not use JobDesk as the only official accounting record. Keep invoices, receipts and source documents in the systems you already use.

## 5. Backups and exports

### CSV export
Use the CSV export when you want a spreadsheet-friendly copy of the saved job list. The exported columns are:
- Job
- Quoted GBP
- Estimated cost GBP
- Actual revenue GBP
- Actual cost GBP

The CSV is a summary export, not a full editable backup. Keep the JSON backup as well.

### JSON backup
Use the JSON backup to create a restorable copy of the saved jobs. Store it somewhere separate from the HTML file and browser profile—for example, a secure business backup location.

Create backups regularly and after important updates. A backup that has never been tested is not a dependable recovery plan.

### Restore: Merge or Replace
- **Merge** adds new records from the backup. Identical records are skipped. If an incoming record has the same ID as a different current record, the current record is kept and the conflicting incoming record is not added.
- **Replace** replaces all currently saved jobs with the jobs in the backup. This is destructive to the current list. Make a fresh backup first and check the confirmation carefully.

If a restore reports an invalid or unreadable backup, the existing records should remain unchanged. Do not repeatedly retry with different files without first preserving the current data.

## 6. Privacy and safe use

- Do not enter customer names, contact details, addresses, payment details or other personal information.
- Use job references or generic labels instead.
- Job records are stored locally in the browser; they are not synchronised to a Calderform cloud account.
- Anyone with access to the same browser profile or device may be able to access locally stored records.
- Protect the device and backup files using the security controls appropriate to your business.
- Do not treat a local browser record as a substitute for legally required accounting records or source evidence.

## 7. Troubleshooting

| Problem | Safe next step |
|---|---|
| Storage check fails | Use estimates only; do not rely on saved-job history. Check browser storage availability and consult the supported-browser guidance once published. |
| Storage check passes but saved jobs disappear after reopening | Stop entering new records. Check that you reopened the same file from the same location and browser profile. Restore from a known-good JSON backup if available. |
| Browser says storage is read-only or another tab changed the data | Do not continue editing in multiple tabs. Preserve any available backup, close other JobDesk tabs and reload the intended file before checking records. |
| CSV or JSON download does not appear | Check the browser's download interface and download restrictions. Do not assume an export succeeded until the file exists and can be opened. |
| Backup cannot be restored | Keep the current data untouched. Confirm the file is a JobDesk JSON backup and that it has not been altered. |
| Print output is missing or incomplete | Do not rely on printing until it has been tested in the browser and print workflow you use. |

## 8. Known limitations to disclose

- Browser-local storage only; no cloud sync or automatic cross-device transfer.
- Persistence depends on browser behaviour and file location.
- Clearing browser data may remove saved records.
- No client database or customer-contact management.
- No tax, VAT, payroll or accounting calculations.
- No invoice generation or payment processing.
- Actuals are user-entered and are not independently verified.
- CSV is a summary export; JSON is the restorable backup format.
- Browser compatibility, real file downloads, restore, print, multi-tab and accessibility remain subject to release testing.

## 9. Pre-publication acceptance checklist

Do not publish this guide or release JobDesk until all applicable checks have evidence:

- [ ] Exact release ZIP and HTML hashes recorded.
- [ ] First-run storage test completed on a supported desktop browser.
- [ ] Save, edit, delete and saved-job rendering tested.
- [ ] Persistence verified after fully closing and reopening the browser.
- [ ] Same-file-path behaviour and moved-file behaviour documented.
- [ ] CSV downloaded and opened; values and escaping checked.
- [ ] JSON backup downloaded and restored through the real file picker.
- [ ] Merge and Replace modes tested, including cancellation and malformed files.
- [ ] Existing data preserved after failed restore.
- [ ] Print preview and resulting output checked.
- [ ] Multi-tab conflict behaviour tested.
- [ ] Keyboard and screen-reader workflows reviewed.
- [ ] Physical mobile-device behaviour checked or mobile support limitations clearly stated.
- [ ] Product copy, support route, terms and privacy information reviewed.
- [ ] Payhip upload separately authorised and completed only after the release gate passes.

## 10. Source evidence and caution

This draft was prepared from the inspected v0.10 HTML and internal evidence review dated 29 November 2026. The source includes a first-run storage check, a test-job/reopen/backup/restore walkthrough, CSV and JSON export controls, and local-storage warnings.

Static checks and isolated function tests have passed, but the real-browser acceptance checks above remain outstanding. This document is not evidence that JobDesk is ready for sale.
