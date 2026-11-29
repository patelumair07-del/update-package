# Calderform — Payment Operations and Reconciliation Control v0.1

**Prepared:** 29 November 2026  
**Business structure:** UK sole trader  
**Status:** Internal operating checklist. Not evidence that payment processing or payouts have been tested.

## 1. Confirmed decisions from the setup conversation

These are user-reported setup choices, not independently verified dashboard settings:

| Item | Reported choice | Verification status |
|---|---|---|
| Payment onboarding | User reports payment setup completed | Dashboard state not independently inspected |
| Main statement description | `CALDERFORM` suggested/entered | Saved value not independently verified |
| Shortened descriptor | `CALDER` suggested | Saved value not independently verified |
| Fraud screening | Lite (included) recommended | Selection not independently verified |
| Climate contributions | No thanks recommended | Selection not independently verified |
| Stripe Tax | Not right now recommended | Selection not independently verified |
| Payout bank | User intends to connect normal Monzo account | Connection and bank-permission status unknown |
| Payhip product status | JobDesk existing £9.99 listing remains Invisible | No change made or verified in this work |

Do not treat a setup-screen choice or user's completion statement as proof that a live payment, payout or refund has succeeded.

## 2. Bank-account permission gate

Calderform is described as a UK sole-trader business. Monzo's current official guidance says personal current accounts are for personal payments only. It explicitly classifies using a personal account as the primary account for a sole trade as business use. Its current-account terms also state that the account must not be used for business purposes. Therefore, do not use a normal Monzo personal current account as Calderform's primary payout account. This is not a vague caution: it conflicts with the published account-use rules. Sources checked 29 November 2026: https://monzo.com/help/business-accounts/using-current-account-for-business and https://monzo.com/legal/files/terms-and-conditions/monzo-terms-and-conditions-2.8.pdf.

The user can keep their normal Monzo account for personal use. Before routing Calderform receipts, choose an account that expressly permits sole-trader business use and verify the payout provider accepts it. Monzo says UK sole traders can apply for Monzo Business, subject to eligibility and approval: https://monzo.com/help/opening-an-account/eligible-businesses.

Record:
- exact Monzo account type;
- whether the terms permit regular business receipts from Payhip/Stripe;
- whether the account can receive payouts from a payment processor;
- any transaction, cash-flow or usage restrictions;
- the date and source of Monzo's confirmation.

Do not assume that sole-trader tax treatment means every personal bank account permits business use. Do not misdescribe the business or payment purpose to the bank. A normal Monzo personal account is not an acceptable Calderform payout destination under the published rules cited above.

No bank-account change, payment routing or transfer is authorised by this checklist.

## 3. Before accepting a live customer payment

Complete these checks in the actual Payhip/payment-provider dashboard:

- [ ] Confirm the connected payment processor and account owner/business details are correct.
- [ ] Confirm payout bank account and beneficiary name are accepted by the provider.
- [ ] Confirm statement descriptor and shortened descriptor are saved exactly as intended.
- [ ] Confirm customer support email and any displayed phone number are accurate and monitored.
- [ ] Confirm product price, currency, tax treatment and visibility for each listing.
- [ ] Confirm JobDesk remains Invisible until its release gate is passed.
- [ ] Confirm fraud-protection setting and any per-transaction charges.
- [ ] Confirm optional climate contribution is disabled unless deliberately enabled later.
- [ ] Confirm Stripe Tax is not activated unless deliberately assessed and approved.
- [ ] Read the current processor/Payhip fees and payout schedule; record gross sale, platform fee, processor fee, refunds and net payout separately.
- [ ] Confirm refund and dispute workflows, response deadlines and evidence requirements.
- [ ] Confirm privacy, terms, product description and support contact information are ready for the product actually being sold.

## 4. Controlled payment test

Do not create a live charge just to test setup unless the user explicitly approves the exact product, amount, payment method and refund plan.

Preferred sequence:
1. Use provider test mode or a documented zero-cost verification mechanism if available.
2. Confirm successful test event and webhook/order record.
3. Confirm customer receipt and descriptor preview where available.
4. Confirm refund test in test mode.
5. Confirm payout instructions and bank verification state without initiating a transfer.
6. If a real transaction is later approved, use a clearly disclosed test purchase, record the full cost, and refund only after confirming provider fees and refund consequences.

No test payment, charge, refund or payout has been made.

## 5. Per-sale reconciliation

For every sale, record the following in a controlled business ledger:

| Field | Purpose |
|---|---|
| Order/payment ID | Reconcile records without exposing unnecessary customer details |
| Sale date | Period and tax records |
| Product/SKU | Product-level performance |
| Gross amount and currency | Customer payment |
| VAT/tax amount and jurisdiction | Tax reporting where applicable |
| Payhip/platform fee | Selling-platform cost |
| Payment-processing fee | Processor cost |
| Refund/chargeback amount | Adjustments |
| Net payout | Amount expected to reach bank |
| Payout date and bank reference | Bank reconciliation |
| Status | Pending, paid, refunded, disputed, failed |

Do not put card details, passwords, full bank credentials or unnecessary customer personal data into the ledger. Reconcile each payout to provider reports and bank statement entries; investigate any difference rather than forcing the figures to match.

## 6. Weekly and monthly controls

**Weekly**
- Review new orders, failed payments, refunds and disputes.
- Reconcile processor balance and payouts against bank credits.
- Check that support requests have an owner and response.
- Record fraud warnings and suspicious order patterns without retaining unnecessary personal data.

**Monthly**
- Reconcile gross sales, refunds, platform fees, processor fees and net payouts.
- Review product-level conversion and refund/support patterns.
- Review business expenses and preserve receipts.
- Update rolling taxable turnover monitoring.
- Review payment provider notices, fee changes and account restrictions.

## 7. UK tax and VAT guardrails

- Keep business income and expenses identifiable even if a bank account is shared, but first confirm that the bank permits the intended use.
- Do not equate payment-provider VAT automation with the full set of UK tax obligations.
- Monitor taxable turnover against the current VAT registration rules and review overseas digital-sales obligations separately.
- Re-check current HMRC guidance before making a registration decision or publishing tax-related product claims.
- Do not present Calderform's tools as tax advice or as a substitute for HMRC or professional advice.

## 8. Release and operational status

**Not yet verified:** saved Stripe settings, connected bank account, bank permission for business use, payment acceptance, customer receipt, statement descriptor display, payout, refund, dispute handling, live fees and actual Payhip integration state.

**Release decision:** Payment onboarding is user-reported as completed, but live payment operations remain unverified until the provider dashboard and a controlled test provide evidence.

This checklist does not authorise any bank change, payment, refund, product publication, paid feature, spending or customer outreach.
