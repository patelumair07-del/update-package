# Calderform — Payment Cost Baseline and Product Unit Economics v0.1

**Prepared:** 29 November 2026  
**Purpose:** Establish a transparent baseline for payment costs before Calderform enables paid sales.  
**Status:** Illustrative calculation only; account-specific fees and live payment setup have not been verified.

## 1. Current pricing inputs

Official pricing pages checked on 29 November 2026:

- Payhip Free Forever plan: 5% transaction fee per sale. https://payhip.com/faq
- Stripe UK standard online card pricing: standard UK cards 1.5% + 20p; premium UK cards 2.8% + 20p; EEA cards 2.5% + 20p; international cards 3.15% + 20p. Stripe states an additional 2% applies if currency conversion is required for relevant international/EEA payments. https://stripe.com/gb/pricing
- Payhip states payment processor fees are separate from Payhip's own transaction fee and that Stripe payouts go to the bank account connected to Stripe. https://help.payhip.com/article/396-resolve-payment-issues-as-a-seller and https://help.payhip.com/article/65-how-do-i-get-paid

These are published standard rates, not confirmation of the rates attached to Calderform's Stripe account. A different agreement, payment method, card class, currency or fee treatment may change the result.

## 2. Illustrative £9.99 JobDesk sale

The existing JobDesk listing has been described as £9.99 GBP and Invisible. It is not currently available to buy. This model is hypothetical and does not authorise publishing it.

| Item | Standard UK card assumption |
|---|---:|
| Customer price | £9.99 |
| Payhip Free plan fee (5%) | £0.50 |
| Stripe standard UK card fee (1.5% + 20p) | £0.35 |
| Estimated combined fees | £0.85 |
| Estimated amount before other costs/tax | **£9.14** |

Calculation uses unrounded fee amounts before rounding the displayed result:
- Payhip: £9.99 × 5% = £0.4995.
- Stripe: £9.99 × 1.5% + £0.20 = £0.34985.
- Combined: £0.84935.
- Remainder: £9.14065, approximately £9.14.

## 3. Card-type sensitivity

Assuming the same £9.99 price and 5% Payhip fee:

| Card/payment category | Stripe fee estimate | Combined Payhip + Stripe | Approx. remainder |
|---|---:|---:|---:|
| Standard UK card | £0.35 | £0.85 | £9.14 |
| Premium UK card | £0.48 | £0.98 | £9.01 |
| EEA card, no currency conversion | £0.45 | £0.95 | £9.04 |
| International card, no currency conversion | £0.51 | £1.01 | £8.98 |

Where the Stripe pricing page's additional 2% currency-conversion fee applies, the illustrative remainder is lower again. The exact fee depends on the transaction's currency and the customer's card/payment method.

## 4. What is not included

The estimates exclude:
- VAT or other taxes that may apply to provider fees;
- refunds and any non-returned processing fees;
- disputes/chargebacks and dispute fees;
- optional paid Radar features (Lite was the recommended no-extra-fee selection, but saved setting is unverified);
- currency conversion unless stated;
- other payment methods such as PayPal, Klarna or bank payments;
- discounts, affiliate commissions, coupons or other commercial costs;
- software development, hosting, support, tax, and business overhead.

Do not treat £9.14 as profit. It is only an illustrative post-platform-and-standard-UK-card-fee remainder before all other costs and obligations.

## 5. Decisions for Calderform

1. Keep JobDesk's £9.99 listing Invisible until its release gates pass.
2. Keep the Payhip Free plan while volume is low unless actual fee data shows an upgrade is economically justified.
3. Use Stripe's actual transaction and balance reports to replace estimates once the first approved sale occurs.
4. Keep payment processor fees, Payhip fees, refunds, disputes and net payouts as separate ledger fields.
5. Do not enable optional paid fraud protection, tax automation or other paid add-ons without a documented cost/benefit reason and explicit approval.
6. Do not route business payouts to a personal Monzo current account. Monzo's published guidance says personal accounts are for personal payments only and expressly classifies use as the primary account for a sole trade as business use: https://monzo.com/help/business-accounts/using-current-account-for-business.
7. Verify a suitable sole-trader business payout account and Stripe bank verification before accepting live payments.

## 6. Release status

- Payment onboarding: user-reported completed.
- Saved payment settings: not independently verified.
- Connected payout account: not independently verified.
- Bank terms compatibility: not verified for any account; normal Monzo personal account is explicitly not suitable under Monzo's published terms.
- Live payment, refund and payout test: not performed.
- JobDesk: remains Invisible and on release HOLD.

**Conclusion:** The £9.99 price can leave approximately £9.14 after the assumed Payhip Free and standard UK Stripe card fees, but the real net amount must be confirmed from actual account fee data. This is a unit-economics baseline, not a sales or release approval.
