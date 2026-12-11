# Calderform — initial commercial cost and pricing model
**Prepared:** 9 December 2026  
**Status:** Illustrative scenario model only. No price or paid product approved.

## 1. Current operating-cost baseline

### Website hosting

Netlify's current public pricing page lists a Free plan at $0/month with a hard monthly credit limit, including 300 credits and unlimited deploy previews. Paid plans are listed separately. Netlify's documentation says the free plan cannot exceed its hard limit or incur usage charges, while paid plans may use auto-recharge if enabled.

Sources:
- https://www.netlify.com/pricing/
- https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/
- https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/

**Current pricing recheck — 11 December 2026:** Netlify's current public pricing page lists Free at $0 with 300 monthly credits and a hard limit; Free has no auto-recharge and cannot incur usage charges. Reaching the limit pauses projects until the next billing cycle. Personal is currently shown from $9/month with 1,000 credits; Pro from $20/month with a 3,000-credit starting tier. Existing accounts created before 4 September 2025 may keep legacy plans, so the public table cannot identify Calderform's actual billing arrangement. Current Free plan observability includes one-day history; function and edge-function log retention are shown as 24 hours. These are plan-level summaries, not proof of the settings or data retention on Calderform's site. Source: https://www.netlify.com/pricing/ and https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/.

**Action:** verify Calderform's actual Netlify team/site plan, usage, project settings and any applicable legacy-plan terms in the account. Public pricing does not prove which plan Calderform currently uses. Do not upgrade solely for vanity or analytics.

### Payment processing

Stripe's public UK standard online card pricing currently lists:
- Standard UK cards: 1.5% + £0.20 per successful transaction.
- Premium UK cards: 2.8% + £0.20.
- EEA cards: 2.5% + £0.20.
- International cards: 3.15% + £0.20, with a further 2% if currency conversion is required.

Source: https://stripe.com/gb/pricing

Use the standard UK-card rate below only as a planning assumption. Actual card mix and payment method will change the cost.

## 2. Fixed-fee impact on small digital purchases

Illustrative Stripe fee formula for a standard UK card:
`payment fee = sale price × 0.015 + £0.20`

| Customer price | Estimated Stripe fee | Remainder after fee | Fee as % of price |
|---:|---:|---:|---:|
| £5.00 | £0.275 | £4.725 | 5.50% |
| £10.00 | £0.35 | £9.65 | 3.50% |
| £15.00 | £0.425 | £14.575 | 2.83% |
| £20.00 | £0.50 | £19.50 | 2.50% |
| £30.00 | £0.65 | £29.35 | 2.17% |
| £50.00 | £0.95 | £49.05 | 1.90% |

Amounts are shown to three decimal places where the formula produces fractional pence; actual settlement rounding and fee treatment must be checked against the processor's transaction records. This is not a complete margin calculation. It excludes VAT/tax treatment, refunds, disputes, platform subscriptions, support, acquisition, development and any other operating cost.

**Implication:** very low one-off prices are disproportionately affected by the fixed transaction fee. Calderform should not price a future paid product at £1–£3 merely to appear cheap without modelling support and acquisition costs.

## 3. Contribution model

For each product and sales channel, calculate:

- Gross customer payment.
- Less payment processing.
- Less applicable VAT/tax provision (depending on the actual business and product circumstances).
- Less refunds, chargebacks and variable platform costs.
- Less customer-specific hosting/support/onboarding costs.
- Result: contribution per sale or per paying customer.

For recurring products, calculate monthly contribution after all recurring variable costs and monitor cancellations and support time.

Break-even:
`monthly break-even customers = monthly fixed operating cost ÷ monthly contribution per customer`

Do not scale acquisition if contribution is zero/negative or if support burden grows faster than recurring revenue.

## 4. Pricing approach — decision rules, not invented prices

1. Validate a recurring, costly customer problem before selecting a paid product.
2. Observe what customers currently spend in money and time to manage it.
3. Test whether a narrow paid workflow would replace an existing cost or reduce a repeated loss.
4. Calculate a price floor using processing, tax treatment, support and hosting costs.
5. Test a small number of price points with real customers only after a working prototype exists.
6. Do not infer willingness to pay from likes, compliments, survey hypotheticals or free-tool usage.

## 5. Current commercial decision

- Free Job Pricing Calculator remains the only public offer.
- JobDesk remains private HOLD.
- No paid product is approved.
- No payment account, checkout, subscription or billing configuration was changed.
- No price has been published.

The next commercial milestone is evidence of a recurring problem and a prototype that operators can use, not a payment integration.
