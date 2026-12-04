# Calderform — Payhip Unit Economics
**Version:** 0.1  
**Status:** Internal working estimate — verify against live account before sale  
**Prepared:** 4 December 2026

## Known platform fees

Payhip's published plans:
- Free: $0/month + 5% transaction fee.
- Plus: $29/month + 2% transaction fee.
- Pro: $99/month + 0% transaction fee.
- Stripe/PayPal processing fees still apply on every plan.

Stripe's published standard UK online card rate:
- Standard UK cards: 1.5% + £0.20.
- Premium UK cards: 2.8% + £0.20.
- EEA cards: 2.5% + £0.20.
- International cards: 3.15% + £0.20, with a further 2% if currency conversion is required.

Sources checked 4 December 2026:
- https://payhip.com/pricing
- https://help.payhip.com/article/127-digital-eu-vat
- https://stripe.com/gb/pricing

## Important VAT treatment

Payhip states that it automatically collects, reports and remits digital UK/EU VAT, and its help article explains two price configurations:
1. VAT added on top of the displayed product price.
2. VAT included within the displayed product price.

If VAT is included in a £9.99 customer price at 20%, the underlying pre-VAT price is £8.325 and VAT is £1.665. Payhip's worked example applies its 5% platform fee to the pre-VAT price. The Stripe processing fee is assumed here to apply to the full amount charged to the customer.

This is an illustrative calculation, not a confirmed statement about the user's current Payhip tax settings, Stripe account classification or actual payout. Check the live product checkout and payout breakdown before publishing.

## JobDesk at £9.99 — illustrative standard UK card

Assumptions:
- Customer pays £9.99 total.
- 20% VAT is included in that displayed price.
- Payhip Free plan (5%).
- Standard UK card Stripe rate (1.5% + 20p).
- No refunds, disputes, currency conversion or other adjustments.

| Component | Estimate |
|---|---:|
| Customer payment | £9.99 |
| VAT element (20% inclusive) | -£1.665 |
| Payhip fee (5% of £8.325) | -£0.416 |
| Stripe fee (1.5% of £9.99 + £0.20) | -£0.350 |
| **Estimated seller proceeds** | **£7.56** |

If Payhip instead adds VAT on top of a £9.99 pre-VAT product price, the customer pays approximately £11.99. Under the same assumptions, estimated seller proceeds are approximately £9.11 before any other adjustments.

The two outcomes are materially different. Do not treat £7.56 or £9.11 as the verified payout until the actual checkout configuration is checked.

## Payment sensitivity

The standard UK card estimate above is not universal:
- Premium UK business/corporate cards have a higher Stripe percentage.
- EEA and international cards have different fees.
- PayPal has its own fee schedule.
- Refunds, disputes, currency conversion and payout adjustments can change the final amount.

Keep a conservative margin in forecasts. Do not assume every customer pays with a standard UK consumer card.

## When should Calderform upgrade Payhip?

Do not upgrade simply because the business has launched. Compare monthly fee savings with the fixed subscription cost.

Let:
- (R) = monthly sales value subject to Payhip's transaction fee, excluding VAT where applicable.
- Free plan Payhip fee = 5% of (R).
- Plus plan Payhip fee = 2% of (R).
- Pro plan Payhip fee = 0% of (R).

Then:
- Free → Plus monthly saving = 3% × R. Upgrade only when that saving exceeds the GBP-converted equivalent of $29/month.
- Free → Pro monthly saving = 5% × R. Upgrade only when that saving exceeds the GBP-converted equivalent of $99/month.
- Plus → Pro monthly saving = 2% × R. Upgrade only when that saving exceeds the GBP-converted equivalent of the $70/month price difference.

Stripe/PayPal processing fees remain payable on all Payhip plans. Use actual monthly sales and the actual exchange rate when evaluating an upgrade. Until sales justify it, the Free plan avoids fixed subscription overhead.

## Revenue reporting: keep these separate

Track each sale in separate categories:
1. Gross amount charged to the customer.
2. VAT collected/remitted by Payhip.
3. Payhip platform fee.
4. Stripe/PayPal processing fee.
5. Refunds and disputes.
6. Net payout received.
7. Business expenses outside the transaction.
8. Taxable business profit, determined from the full business records and applicable tax rules.

Do not call gross sales or payment payouts "profit". Payhip's VAT handling does not mean it handles the seller's income tax or every other tax obligation.

## Pre-sale payment checks

Before JobDesk is made public:
- Confirm the exact Payhip plan and transaction fee in the account.
- Confirm which payment gateways are connected and which one is active at checkout.
- Confirm whether displayed prices include VAT or have VAT added at checkout.
- Run a controlled test purchase or use the platform's supported test process; verify buyer receipt, download/delivery, seller transaction record and payout reporting.
- Confirm refund and cancellation wording matches the actual digital product configuration.
- Check the customer-facing receipt and support contact.
- Record the actual fee breakdown from a real low-value transaction before forecasting margins.
- Do not change Payhip, Stripe, Monzo, tax or payout settings without explicit approval.

## Commercial implication

At £9.99, JobDesk is a low-ticket product. It can be an accessible first purchase, but the business needs enough volume to make it meaningful. Marketing should first prove that the free toolkit attracts the right audience and that people understand the value of JobDesk. Do not spend heavily on ads until the real per-sale contribution, conversion rate and refund rate are known.

A higher price is not automatically better. Any future price change should be based on verified product value, customer response and measured conversion — not on transaction fees alone.

## Actual sales reconciliation

Payhip's Sales Report is the first place to reconcile actual monthly sales. Its report includes UK/EU VAT collected, Stripe/PayPal fees, Payhip fees, products sold and affiliate activity. Access it from the Payhip dashboard under Customers → Sales Report. Reconcile the reported net proceeds against the corresponding bank payout; do not use the illustrative £7.56 figure as a substitute for actual statements.

Official reference: https://help.payhip.com/article/219-sales-report
