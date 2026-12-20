# Calderform — sole-trader operating and recordkeeping runbook

**Prepared:** 11 December 2026  
**Status:** Internal operating draft. Not tax, legal or accounting advice.  
**Operator model:** Individual sole trader using Calderform as a trading name, as confirmed by the owner. This is not a limited company.

## Purpose

Create a small, repeatable operating routine before Calderform accepts payments. The aim is accurate records, clear separation of business and personal activity, prompt handling of genuine enquiries, and a reliable view of whether the business is becoming commercially viable.

This is an operating process, not a new software build. A protected spreadsheet and a secure folder are sufficient at the current low-transaction stage.

## 1. Financial records to retain

HMRC says a self-employed person must keep records of all sales and income, business expenses, relevant VAT/PAYE records if applicable, and personal income. Records should be accurate and business transactions identifiable.

Keep the underlying evidence, not just a monthly total:
- Sales invoices, receipts, payment processor statements and bank records.
- Supplier invoices and receipts for business purchases.
- Hosting, domain, software and subscription invoices.
- Refund, chargeback and payment-fee records if payments are introduced.
- Evidence for business travel or other claimed expenses where relevant.
- Records of money introduced from personal funds and money withdrawn for personal use.
- Any grants or other business income, if applicable.
- A note explaining unusual, corrected or refunded transactions.

Do not record personal purchases as business expenses merely because they were paid from an account used for business. Where a cost has mixed personal/business use, retain the evidence and establish the allowable business proportion before claiming it.

HMRC recordkeeping guidance: https://www.gov.uk/self-employed-records/what-records-to-keep

## 2. Simple ledger structure

Maintain one transaction row per movement. Suggested columns:

| Field | What to enter |
|---|---|
| Transaction ID | Internal unique reference |
| Transaction date | Date money entered or left the account |
| Invoice/bill date | Date invoiced or billed, retained for reference and for any traditional-accounting treatment |
| Type | Income / Expense / Refund / Owner funds introduced / Owner withdrawal |
| Category | Hosting, domain, software, advertising, payment fee, sale, etc. |
| Description | Short factual explanation |
| Counterparty | Supplier or payer name; avoid unnecessary personal data |
| Gross amount | Amount paid or received |
| VAT amount | Only where supported by a valid VAT record and relevant |
| Net amount | Amount excluding VAT where applicable |
| Payment method | Bank transfer, card, processor, cash |
| Evidence reference | Filename or secure storage reference |
| Product | Calculator / JobDesk / TaxDesk / ParcelDesk / General |
| Reconciled | Yes / No |
| Notes | Correction or context |

Keep owner contributions and personal withdrawals separate from sales and operating expenses. They are not customer revenue or ordinary supplier costs.

Suggested expense categories:
- Hosting and infrastructure
- Domain and email
- Software and subscriptions
- Payment processing (only when relevant)
- Advertising and promotion
- Professional advice
- Equipment and peripherals
- Other business costs (explain in notes)

Do not create fictional transactions to populate the ledger. If there has been no income or expenditure in a period, record no transactions rather than inventing entries.

## 3. Weekly close — 15 minutes

Once a week:
1. Collect receipts and invoices from the week.
2. Enter every business-related money movement in the ledger.
3. Save the supporting document using a consistent filename, for example `2026-12-11_supplier-purpose_12.00_GBP.pdf`.
4. Match ledger entries to the relevant bank or payment statement.
5. Mark each row reconciled only after checking the evidence.
6. Record missing receipts or unexplained differences as open actions; do not silently guess.
7. Review new Calderform enquiries and support issues separately from financial records.

Use a secure backup location. Do not store passwords, full payment-card details or unnecessary customer information in the ledger.

## 4. Monthly business review

At month end, calculate:
- Total customer income received.
- Refunds and payment reversals.
- Operating expenses by category.
- Net cash movement from business activity.
- Owner funds introduced and owner withdrawals (shown separately).
- Outstanding supplier bills or customer amounts due, if using an accounting method that tracks them.
- Enquiry count by type: purchase intent, product question, support issue, complaint, feature request, other.
- Product incidents and unresolved support issues.
- Any recurring cost that can be cancelled or reduced.

Do not call revenue "profit". Do not treat owner contributions as sales. Do not treat likes, views or compliments as customers or sales leads.

## 5. Accounting method and tax boundary

For tax years from 2024–25, cash basis is the default method for most sole traders and partnerships without corporate partners. Under cash basis, income and expenses are generally recorded when money is received or paid. A business can elect to use traditional accounting instead, and certain trades or circumstances are excluded from cash basis. Traditional accounting generally records income and expenses when earned or owed. Do not elect to change the method solely for convenience without checking current HMRC rules and the consequences for Calderform's actual circumstances.

Official guidance:
- Business records: https://www.gov.uk/self-employed-records
- Cash basis overview and default method: https://www.gov.uk/simpler-income-tax-cash-basis
- Who can use cash basis: https://www.gov.uk/simpler-income-tax-cash-basis/who-can-use-cash-basis
- Records to keep: https://www.gov.uk/self-employed-records/what-records-to-keep

Keep business records for at least five years after the 31 January submission deadline for the relevant tax year, subject to longer periods where an enquiry or other rule applies. For a late return, HMRC's retention rule differs; check the current guidance for the relevant case.

Retention guidance: https://www.gov.uk/self-employed-records/how-long-to-keep-your-records

For an individual, HMRC's trading allowance is up to £1,000 of gross trading income per tax year. If gross trading income is more than £1,000, HMRC says to register for Self Assessment; the usual deadline is 5 October in the tax year after the one in which the income arose. Gross income is measured before expenses. At £1,000 or less, there can still be circumstances requiring a return (for example, certain claims or other Self Assessment criteria), so do not treat the allowance as a blanket exemption. Keep records even where the allowance applies.

HMRC guidance: https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income

This runbook does not calculate tax, National Insurance, VAT, allowable expenses, pre-trading expenditure or determine Calderform's actual Self Assessment registration status. The owner must compare actual gross trading income and circumstances with current HMRC rules. The fact that Calderform uses a sole-trader model does not establish that Self Assessment registration has been completed.

## 6. Business and personal money

A sole trader is not legally required in every case to have a separate business bank account. However, separating business transactions makes reconciliation and tax records substantially easier. Before using any personal account for business transactions, check that the bank's terms permit it.

Do not imply that Calderform is a separate legal person or limited company. Record owner funds introduced and personal withdrawals transparently.

Guidance: https://www.business.gov.uk/support/accounting-tax-cashflow/getting-a-business-bank-account/

## 7. Enquiries, support and complaints

Use the Calderform mailbox for genuine inbound contact. Keep a minimal register with:
- Date received
- Enquiry category
- Product involved
- Status (new / investigating / awaiting reply / resolved)
- Date resolved
- Short non-sensitive summary

Do not copy full email threads or personal details into general business trackers. Keep the original email in the mailbox with access restricted. Do not promise a response time until the owner has chosen and can consistently meet one.

For complaints, record the issue, what was checked, the decision, any remedy/refund considered, and closure date. Do not delete relevant records while a complaint or dispute is unresolved.

## 8. Product and operational incidents

Maintain a short incident record for:
- Calculator errors or misleading outputs
- Data loss or unexpected browser storage behaviour
- Security/privacy incidents
- Broken links or unavailable support route
- Payment/refund failures if payments are later enabled

Record date, affected product/version, impact, action taken, whether users need to be notified, and verification after the fix. Do not put passwords, card details or unnecessary personal data in incident notes.

## 9. Current Calderform constraints

- Free Job Pricing Calculator is the only public product.
- JobDesk remains private HOLD; no customer access, sale or public pilot.
- TaxDesk and ParcelDesk remain discovery-only.
- No checkout, payment processor or subscription is currently approved/configured.
- No customer interviews or cold outreach. Commercial evidence comes from genuine inbound contact, privacy-safe existing product behaviour, public market evidence and organic performance from Calderform-owned accounts once they exist.
- Do not add analytics or new personal-data collection merely to create business metrics.
- Do not publish legal drafts, change the live site, merge PRs or deploy production without explicit owner approval.

## 10. First setup checklist

- [ ] Create a private ledger using the fields in section 2.
- [ ] Create a private evidence folder with restricted access.
- [ ] Add only genuine historical business transactions and supporting evidence; do not backfill guesses.
- [ ] Check whether the bank account being used permits business transactions.
- [ ] Choose a weekly reconciliation day.
- [ ] Complete the ICO data protection fee self-assessment separately; this runbook does not determine exemption or fee tier. ICO guidance says a PO Box or alternative address can be supplied instead of a home address for the public ICO register; assess website/legal disclosure requirements separately before relying on that address.
- [ ] Review Self Assessment registration obligations against actual taxable income and trading circumstances.
- [ ] Review the process after the first month and simplify anything that is not useful.

## Sources

- HMRC, [What records to keep](https://www.gov.uk/self-employed-records/what-records-to-keep)
- HMRC, [How long to keep records](https://www.gov.uk/self-employed-records/how-long-to-keep-your-records)
- HMRC, [Business records overview](https://www.gov.uk/self-employed-records)
- Business.gov.uk, [Getting a business bank account](https://www.business.gov.uk/support/accounting-tax-cashflow/getting-a-business-bank-account/)
- ICO, [Data protection fee self-assessment](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/)
- ICO, [Data protection fee self-assessment and exemptions](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/)
- GOV.UK, [Trading and property income allowances](https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income)
- GOV.UK, [Pay a data protection fee — public register address information](https://www.gov.uk/data-protection-register-notify-ico-personal-data)


## 11. Monthly commercial scorecard — use only verified figures

Complete this at month end only when the underlying source is available. Leave a field blank and mark it **unknown** when the data cannot be verified; do not enter zero as a substitute for missing data.

| Measure | Definition | Evidence source | Interpretation |
|---|---|---|---|
| Gross customer receipts | Money actually received from customers in the period, before refunds | Reconciled ledger and bank/payment evidence | Not the same as profit or bookings |
| Refunds/reversals | Customer money returned or reversed in the period | Bank/payment evidence | Show separately; do not silently net away |
| Operating spend | Genuine business expenses paid in the period | Reconciled ledger and receipts | Exclude owner withdrawals |
| Net operating cash movement | Gross customer receipts minus refunds/reversals minus operating spend | Calculated from reconciled ledger | Cash movement, not taxable profit |
| Purchase enquiries | Distinct inbound messages explicitly asking to buy, pay, subscribe or access a paid offer | Restricted mailbox; count only | A question about a free tool is not a purchase enquiry |
| Product questions | Distinct inbound questions about current product use or capability | Restricted mailbox; count only | Do not count automated spam |
| Support cases | Distinct issues requiring investigation or assistance | Restricted mailbox and minimal case register | Count cases, not every reply in a thread |
| Complaints | Distinct expressions of dissatisfaction requiring a response | Restricted mailbox and case register | Do not relabel ordinary feedback as a complaint |
| Feature requests | Distinct unsolicited requests for a product capability | Restricted mailbox; count only | A request is not proof the requester will pay |
| Product incidents | Confirmed or suspected product/operational incidents opened in the period | Internal incident register | Separate suspected from confirmed |
| Calculator usage | Only a privacy-safe aggregate figure from an existing, verified source | Existing platform analytics, if available and lawfully configured | If no reliable source exists, mark unavailable; do not add tracking just to fill this cell |
| Social distribution | Reach, saves, meaningful replies and link clicks for Calderform-owned accounts only | Native platform or Calderform Metricool account analytics | Distribution indicators, not sales or product-market fit |

### Monthly review decisions

At the end of each month, write no more than five short points:

1. **What changed?** State the verified movement in receipts, costs, enquiries and incidents.
2. **What is the strongest signal?** Identify the clearest genuine inbound request or repeated issue; anonymise it and avoid copying message content.
3. **What is still unknown?** State missing traffic, conversion, willingness-to-pay or cost information plainly.
4. **What should stop?** Identify any recurring spend, unsupported product work or activity producing no useful evidence.
5. **What is the next smallest action?** Choose one operational improvement or evidence check; do not automatically create a new product or feature.

### Evidence and counting rules

- Count one person/request once per distinct issue, not once per email reply. Where identity cannot be established without collecting more data, count conservatively and note that the count may include duplicates.
- Exclude spam, automated messages, internal tests and the owner's own messages from inbound demand figures.
- Separate unsolicited paid-product enquiries from requests for free support, general praise, social engagement and hypothetical interest.
- Never infer a sale from a link click, a download, a social follow or a message asking whether a product exists.
- Do not record sender names, email addresses, full message bodies or customer job details in the scorecard. Keep any necessary source material in the restricted mailbox.
- Keep actual figures, estimates and unknowns visibly separate. Record the date and source used for every reported figure.
- Do not publish this internal scorecard or use it in marketing claims without a separate accuracy and privacy review.

**Current baseline:** no verified Calderform sales, paid customers, conversion rate or product-market fit has been established in this runbook. The scorecard is a measurement template, not evidence that these metrics are currently available.


## 12. Calderform mailbox security — setup gate, not an account-status claim

Before using the support mailbox as an operational channel, complete and record these checks in the email account:

- [ ] Multi-factor authentication is enabled and successfully tested.
- [ ] Recovery methods and recovery codes are owner-controlled and stored securely outside the mailbox.
- [ ] Signed-in devices/sessions have been reviewed; unrecognised sessions revoked.
- [ ] Forwarding rules, filters, delegated access, connected apps and app passwords have been reviewed; unnecessary or unrecognised access removed.
- [ ] A unique password is held in a password manager and is not reused.
- [ ] Mailbox access is limited to the operator; no automatic forwarding to personal/shared inboxes unless a defined need and safeguards exist.
- [ ] A realistic manual mailbox-review cadence and responsible person are recorded before any monitoring or response promise is made.

These are outstanding owner-side checks. No claim is made here that the Gmail account's security configuration has been inspected or changed.

## 13. Personal-data breach escalation

If the suspected incident involves the Calderform support mailbox itself (unfamiliar sign-in, changed recovery details, unauthorised forwarding, or messages sent without permission), use section 8, **Suspected support-mailbox compromise — operator response**, in `contact-support-complaints-draft.md` as the account-containment checklist, then complete the personal-data assessment below. Do not treat regaining mailbox access as proof that no personal data was exposed.

A suspected personal-data incident must bypass the routine weekly workflow. Record the first-awareness date/time, preserve evidence, contain exposure where safe, and assess the nature of the incident and risk to individuals promptly. Escalate for a decision on whether it is a personal-data breach and whether ICO/individual notification is required.

Where notification to the ICO is required, it must be made without undue delay and, where feasible, within 72 hours of awareness. A breach unlikely to result in risk to individuals' rights and freedoms does not require ICO notification, but the assessment and reasoning should be documented. High-risk breaches may require communication to affected individuals without undue delay. Record all personal-data breaches, whether notified or not, including facts, effects, decisions and remedial action. Do not wait for a complete investigation before escalating; information may be provided in phases where necessary.

Sources checked 14 December 2026: [ICO personal-data breach guide](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/) and [Data Protection Act 2018, section 67](https://www.legislation.gov.uk/ukpga/2018/12/2026-09-30/data.html).

## 14. Retention schedule — outstanding owner decision

Do not set arbitrary blanket retention periods. For each record category (tax/accounting records, customer/support correspondence, complaints, security incidents, product analytics and marketing records), identify purpose, applicable legal requirement, minimum information needed, justified retention period or review criteria, access controls and deletion method. Review the schedule periodically and delete/anonymise data when no longer needed, subject to legal holds and active disputes. Until the schedule is approved, minimise records, avoid duplicate case notes and review open/closed support records regularly.

The ICO states that UK GDPR does not prescribe a universal retention period; the controller must justify how long data is needed and regularly review it. Source: [ICO storage limitation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/).
