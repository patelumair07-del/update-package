# Calderform — UK Compliance & Operating Readiness Triage v0.1
**Date:** 26 November 2026  
**Status:** Internal working checklist — not legal, tax or accounting advice  
**Scope:** UK sole-trader digital business; pre-commercial stage

## 1. Data protection fee — decision required before wider collection
Official starting point: https://www.gov.uk/data-protection-register-notify-ico-personal-data  
ICO exemptions: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions

- A business/sole trader processing personal data as a controller generally needs to pay the ICO data protection fee unless an exemption applies.
- ICO lists limited fee exemptions, including processing only for advertising/marketing/PR or accounts and records. These are purpose-specific; they are not a general exemption from UK GDPR / Data Protection Act duties.
- Calderform's use of analytics, website feedback, prospect correspondence and business operations needs to be assessed as a whole. Do not assume the marketing/accounts exemptions cover all processing.
- Complete the official ICO fee self-assessment using the actual purposes and systems in use. Do not pay or submit a public registration until the correct legal controller details and public-address implications have been reviewed.
- ICO public register can display organisation name and address. GOV.UK notes a PO Box or alternative address may be used if operating from home and the home address should not appear.
- Outstanding: exact controller identity/public contact/address decision; Metricool and Netlify processor/DPA clarifications; final privacy notice.

## 2. Privacy notice and website collection
Before collecting more feedback or enabling analytics:
- Identify each data category collected by the site, feedback form, email, hosting, analytics and social platforms.
- Map purpose, lawful basis, retention, recipients/processors, international transfers (if any), and user rights.
- Keep analytics consent opt-in and fail-closed as currently drafted; do not merge/deploy the draft until real-browser and network tests pass.
- Ensure the notice matches the actual deployed website and actual provider configuration.
- Minimise feedback fields; do not solicit sensitive personal data or unnecessary customer/vehicle details.
- Publish only after the legal controller identity and contact details are accurate and authorised.

## 3. Sole-trader records and tax operations
Official sources:
- https://www.gov.uk/set-up-as-sole-trader
- https://www.gov.uk/self-employed-records/what-records-to-keep
- https://www.gov.uk/self-assessment-tax-returns/who-must-send-a-tax-return
- https://www.gov.uk/government/collections/making-tax-digital-for-income-tax-for-sole-traders-and-landlords-step-by-step

- GOV.UK says sole traders generally need to register for Self Assessment if gross trading income exceeds £1,000 in a tax year, subject to the detailed rules and exceptions.
- Keep accurate records of all sales/income and business expenses, plus supporting evidence such as receipts, invoices and bank statements.
- Separate identifiable business transactions and reconcile them regularly.
- Making Tax Digital for Income Tax began from 6 April 2026 for qualifying income over £50,000; thresholds and phased expansion need to be checked against the relevant tax year and HMRC's current guidance. Do not assume Calderform JobDesk is MTD-compatible: it is not designed or represented as tax-filing software.
- No tax registration, filing, payment or accounting changes are made by this checklist.

## 4. Trading and customer-facing readiness
Do not open checkout or claim the paid JobDesk is available until:
- Product scope, compatibility and backup/restore behaviour have been tested on real target devices.
- Price and offer have been validated with target users.
- Accurate trader identity and contact details are available where legally required.
- Privacy notice, terms, refund/cancellation information, support route and delivery process are reviewed.
- Checkout, payment, receipt, failed-payment and refund flows have been tested end-to-end.
- Any claims about data storage, security, offline use, tax/VAT or customer outcomes are demonstrably accurate.
- JobDesk is not described as accounting, CRM, booking, payments, VAT or Making Tax Digital software.

## 5. Business continuity and basic controls
- Maintain a business-only folder/repository for product, customer research, supplier correspondence and finance evidence.
- Keep customer research notes anonymised; do not place identifiable customer data in public GitHub.
- Use strong unique passwords and multifactor authentication on email, GitHub, hosting, social and payment accounts.
- Maintain tested backups of product source and operational records.
- Review connected third-party app permissions and remove unused access.
- No paid subscriptions, ad spend, banking/payment changes or public legal disclosures without explicit approval.

## 6. Immediate next actions
1. Await substantive Netlify and Metricool DPA/privacy replies already requested; do not send duplicates yet.
2. Complete the ICO fee self-assessment privately, using actual data purposes and provider flows.
3. Resolve controller identity and safe public contact/address before publishing the privacy notice.
4. Complete real-browser testing of the analytics consent gate before merging or deploying.
5. Keep Mettle application untouched until the user-requested 28 November 2026 check date.
6. Continue customer discovery without duplicate contact; existing Daz Valeting and Z Detailing outreach is still awaiting response.

## 7. Official guidance checked 26 November 2026
- GOV.UK — Pay the data protection fee: https://www.gov.uk/data-protection-register-notify-ico-personal-data
- ICO — Fee exemptions: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions
- ICO — Data protection for sole traders: https://ico.org.uk/for-organisations/advice-for-small-organisations/news-blogs-and-events/blogs/data-protection-when-it-s-just-you-top-three-tips-for-sole-traders/
- GOV.UK — Set up as a sole trader: https://www.gov.uk/set-up-as-sole-trader
- GOV.UK — Records to keep: https://www.gov.uk/self-employed-records/what-records-to-keep
- GOV.UK — Self Assessment obligations: https://www.gov.uk/self-assessment-tax-returns/who-must-send-a-tax-return
- GOV.UK — Making Tax Digital for Income Tax: https://www.gov.uk/government/collections/making-tax-digital-for-income-tax-for-sole-traders-and-landlords-step-by-step
