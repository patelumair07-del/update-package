# CALDERFORM — PAYHIP STORE PREPARATION
Date: 26 November 2026
Status: Internal preparation only — no Payhip account connected, no products published, no payment settings changed.

## Decision
Use Payhip as the planned checkout and digital-delivery platform for Calderform's first paid digital product, subject to seller account setup, payment-gateway eligibility, product QA and compliance readiness. Keep the existing Calderform website as the main brand and product-information site. Once a real Payhip store exists, link to its product pages or use Payhip's generated direct-checkout/embed code. Do not invent a store URL, product key or checkout link.

Official integration options:
- Link the Calderform navigation to the Payhip storefront.
- Link a product card to its Payhip product page.
- Use a Payhip-generated direct checkout URL.
- Use Payhip's generated embed button code. Its documentation says the code has a head snippet and a placement snippet; only add actual generated code after the product exists.
Source: https://help.payhip.com/article/68-add-payhip-to-your-website

## Platform economics and payment dependencies
Payhip's published plans (checked 26 Nov 2026):
- Free Forever: $0/month + 5% Payhip transaction fee.
- Plus: $29/month + 2%.
- Pro: $99/month + 0%.
Stripe/PayPal processing fees are additional on all plans. Start on Free if/when ready; do not upgrade to a monthly plan without actual sales data showing the maths works.
Source: https://payhip.com/pricing

Payhip says it supports UK digital VAT collection/reporting/remittance. This does not replace Calderform's own income-tax, recordkeeping, privacy, consumer-rights or other legal obligations.
Source: https://payhip.com/faq

Payhip requires at least one payment processor to accept payments. Stripe and PayPal are available options in supported regions. Processor verification and payout schedules are separate from Payhip.
Source: https://help.payhip.com/article/396-resolve-payment-issues-as-a-seller

## Product release decision
Do NOT publish or accept payments for JobDesk yet.
Current JobDesk candidate is a private release candidate. Static checks and a 21-test core regression suite passed, but interactive browser/device tests remain outstanding: real localStorage persistence, backup/restore, actual CSV download/opening, print preview, clipboard, keyboard/screen-reader, Chromebook and Android. The current release candidate is not yet ready to upload as a customer deliverable.

The free Job Pricing Calculator remains the only public product. Do not add it to Payhip as a paid item.

Other products remain unavailable:
- Quote Scope & Change Pack — research prototype; not legal advice or a contract.
- Quote Follow-up Mini Tracker — concept, demand unvalidated.
- Job Cost Review Sheet — private prototype, further QA outstanding.

## Payhip listing draft — Calderform JobDesk
This is prepared copy, not a live listing.

### Product title
Calderform JobDesk — Job Pricing & Cost Tracking Toolkit

### Short description
A practical browser-based toolkit for independent service businesses to estimate job prices, prepare printable estimates, record jobs and compare planned costs with actual results.

### Long description
Calderform JobDesk is being developed for independent service operators who want a clearer view of what a job should cost and how it performed.

The intended workflow is:
1. Estimate a job price using labour, expenses, contingency and a target margin.
2. Prepare a printable estimate summary.
3. Save a job record in the browser.
4. Enter actual revenue and costs after the work is complete.
5. Compare the original estimate with the recorded result.
6. Export records and create a backup.

### Intended feature list
- Job pricing calculator.
- Printable estimate summaries.
- Locally saved job records.
- Actual revenue and cost tracking.
- Estimated-versus-actual comparison.
- CSV export.
- JSON backup and restore.

### Important limitations to disclose prominently
- Not currently available for purchase.
- Browser-based; records are stored locally on the device/browser and are not cloud-synchronised.
- Clearing browser data or changing devices/browsers can affect access to locally stored records. Users should create and safely store backups.
- Not accounting, bookkeeping, CRM, booking, payment-processing, VAT, tax-return or Making Tax Digital software.
- No claim of Android/iOS compatibility until tested.
- No guaranteed earnings, profitability or business outcomes.

### Listing assets required before publication
- Final tested ZIP package.
- Version number and release notes.
- Clear installation/getting-started guide.
- Product cover image and genuine screenshots.
- Tested compatibility statement.
- Support contact and response expectations.
- Accurate price, refund/cancellation information and terms.
- Privacy notice and business identity disclosures as legally required.

## Store configuration checklist — only after user creates/authorises account setup
- Confirm storefront currency is GBP.
- Choose Free Forever plan initially; no paid subscription.
- Complete seller identity and payment-provider verification directly in Payhip/processor.
- Do not connect payment gateways until the business bank/payout route and provider terms have been reviewed.
- Keep product visibility Invisible during preparation. Payhip says Invisible is seller-only; Unlisted is accessible by direct link and therefore is not appropriate for a private unreleased product if a link leaks.
- Upload only a final QA-approved package.
- Set customer-facing description, support email, product version and refund information.
- Test checkout with Payhip's supported test method before publication. Note that Payhip's help page says 100%-off test orders remain visible in the Customers page and cannot be deleted.
- Publish only after all commercial/compliance gates pass and the user explicitly authorises launch.
- Add actual Payhip product URL or generated embed code to Calderform site only after verified.

## Open blockers
1. User needs to confirm whether a Payhip seller account already exists and provide the public store URL if one exists. Never ask for passwords, card data or identity documents in chat.
2. Mettle application outcome/payout route has not yet been checked; prior instruction was to wait until 28 Nov 2026.
3. Payment gateway and identity verification must be completed by the account holder.
4. JobDesk interactive QA is incomplete.
5. Legal identity, privacy, consumer terms, refund/cancellation and support readiness are incomplete.
6. No product price has been approved or validated.
7. No public launch or payment acceptance is authorised by this preparation document.

## Website integration plan
After a real Payhip URL/product key is supplied:
- Add a restrained “Shop” link to the Calderform navigation.
- Keep the public product catalogue accurate.
- Link JobDesk's product detail/Buy CTA to its Payhip page or generated direct checkout URL.
- Prefer a normal link initially over an embedded widget; fewer scripts and easier accessibility/performance.
- Do not display a Buy button while the product is unavailable.
- Verify the live Netlify deployment after the website commit.

## References
- Payhip website integration: https://help.payhip.com/article/68-add-payhip-to-your-website
- Add digital products: https://help.payhip.com/article/59-adding-a-digital-product
- Payhip pricing: https://payhip.com/pricing
- Payhip FAQ: https://payhip.com/faq
- Payment processor setup/troubleshooting: https://help.payhip.com/article/396-resolve-payment-issues-as-a-seller
