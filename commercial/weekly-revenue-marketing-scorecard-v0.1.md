# Calderform — Weekly Revenue & Marketing Scorecard
**Version:** 0.1  
**Status:** Internal template — no live tracking installed  
**Owner:** Calderform

Use one row per week. Record actual figures only; leave unknown fields blank rather than estimating them.

## Weekly acquisition and conversion

| Week commencing | Channel / campaign | Posts published | Reach | Link clicks | Landing sessions | Calculator starts | Calculator completions | Paid product page views | Checkout starts | Purchases |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| YYYY-MM-DD | | | | | | | | | | |

## Weekly money reconciliation

| Week commencing | Gross customer payments | VAT collected/remitted | Payhip fees | Stripe/PayPal fees | Refunds | Net payout received | Other business costs | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| YYYY-MM-DD | | | | | | | | |

**Source of truth:** use Payhip's monthly Sales Report for product units, UK/EU VAT, processor fees, Payhip fees and affiliate activity. Reconcile net payouts to the relevant bank statement. Do not use a social platform's revenue estimate as accounting evidence.

## Core calculations

- Link click-through rate = link clicks ÷ reach. Only compare consistently defined platform metrics.
- Landing-page click-to-session rate = landing sessions ÷ link clicks.
- Calculator completion rate = calculator completions ÷ calculator starts.
- Paid checkout conversion = purchases ÷ paid checkout starts.
- Visitor-to-purchase conversion = purchases ÷ landing sessions.
- Average gross order value = gross customer payments ÷ purchases.
- Net payout per order = net payout received ÷ purchases.
- Refund rate = refunded orders ÷ purchases (use order counts, not refund value, for this rate).
- Marketing cost per purchase = attributable marketing spend ÷ purchases. If spend is zero, report “organic / no paid spend”, not £0 CAC as a scalable benchmark.

## Illustrative JobDesk target maths

Assumption for planning only: £9.99 customer price including 20% VAT, Payhip Free 5% fee on pre-VAT price, Stripe standard UK card 1.5% + 20p. The theoretical calculation is approximately £7.5589 per order, shown as **£7.56 rounded per order** for this scenario table. The table multiplies that rounded per-order estimate; it is not a forecast of exact aggregate settlement amounts. Actual fee and VAT rounding, account configuration and payment mix may differ.

| Monthly purchases | Estimated seller proceeds using £7.56 rounded per order |
|---:|---:|
| 10 | £75.60 |
| 25 | £189.00 |
| 50 | £378.00 |
| 100 | £756.00 |
| 133 | £1,005.48 |
| 200 | £1,512.00 |

These are proceeds after the assumed Payhip/Stripe fees and VAT element, not net profit or take-home pay. Replace this model with actual transaction and payout records when available.

## Traffic sensitivity — not a forecast

At 133 purchases per month, the number of landing sessions required would be:

| Assumed visitor-to-purchase conversion | Sessions needed per month |
|---:|---:|
| 0.5% | 26,600 |
| 1% | 13,300 |
| 2% | 6,650 |
| 3% | 4,434 |

These percentages are hypothetical sensitivity scenarios, not industry benchmarks or predicted Calderform conversion rates. Replace them with measured data as soon as reliable tracking is available.

## Weekly review questions

1. Which channel produced the most qualified landing sessions?
2. Which post generated clicks, not just views?
3. Where did visitors stop in the free-tool journey?
4. Did any visitor reach the paid product page? What prevented checkout?
5. Were purchases, fees, VAT and payouts reconciled?
6. What single experiment will be changed next week?

## Rules

- No paid advertising until checkout, product delivery, privacy/consent and conversion tracking are verified.
- Do not add analytics cookies or tracking scripts before privacy review and required consent.
- Do not count likes, views, followers or email sign-ups as revenue.
- Do not report estimated proceeds as actual payout.
- Keep customer personal data out of this sheet; use aggregate counts only.
- Never change Payhip, Stripe, tax, payout or bank settings without explicit approval.
