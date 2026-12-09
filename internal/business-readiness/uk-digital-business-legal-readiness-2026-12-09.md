# Calderform — UK digital-business legal readiness research
**Prepared:** 9 December 2026  
**Status:** Internal issue-spotting only. Not legal advice. No public notice approved.

## What changed after checking the live site

The live Calderform homepage currently offers one free browser-based Job Pricing Calculator. It has no checkout, payment, account creation or customer-data submission flow. JobDesk and the other products are explicitly unavailable or in research/private testing.

The live page currently has no visible email address, contact form or feedback link in its scraped link list. Its FAQ says the feedback route is still being developed. This conflicts with an older internal README statement that a privacy-enquiry Gmail link is publicly exposed. The README has been corrected; do not rely on a public contact route until one is deliberately established and tested.

## Official UK sources reviewed

1. GOV.UK — [Online selling: information to provide](https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling)
   - For online sales, the business must provide clear trader/contact information, product/service description, total price and relevant order, payment, delivery and contract details before the customer is bound.
   - The customer must be able to store/reproduce terms and correct order errors; the business must confirm the contract.
   - For paid digital downloads/streaming, additional rules apply to express consent for immediate supply and acknowledgement of loss of the 14-day cancellation right in the circumstances described by the rules.

2. Consumer Contracts Regulations 2013 — [Schedule 2](https://www.legislation.gov.uk/uksi/2013/3134/schedule/2)
   - Relevant pre-contract information includes trader identity, geographical address, email/contact details, complaints policy where applicable, total price, payment/delivery/performance arrangements, cancellation information and digital-content functionality/compatibility where applicable.

3. Electronic Commerce Regulations 2002 — [Regulation 6](https://www.legislation.gov.uk/uksi/2002/2013/regulation/6)
   - Information society service providers must make the provider name, geographical establishment address and contact details (including email) easily, directly and permanently accessible. Relevant registration details and pricing clarity also apply where relevant.

## Immediate Calderform decisions

### Before the next public website release
- Decide and verify the legal operator: individual/sole trader or company; use the actual legal identity, not an invented trading identity.
- Decide what geographical business address can lawfully and practically be displayed. Do not publish a residential address casually; investigate a legitimate alternative address if appropriate.
- Establish a monitored support/privacy/complaints email address and verify that it works. The current live page does not visibly expose one.
- Provide a durable privacy notice and website terms that accurately describe the current free tool and hosting.
- Decide how complaints and privacy requests are received, acknowledged, assigned and closed.
- Check actual Netlify configuration, technical logs, retention and relevant processor terms.
- Check the live site in a browser for cookies, local storage and third-party requests; a source-only scan is insufficient.
- Complete the ICO data protection fee self-assessment; pay only if the ICO determines a fee is due.

### Before any paid digital product or subscription
- Revisit the exact product type: browser service, downloadable software, subscription, digital content or a combination.
- Set out full trader identity/contact details, product functionality, compatibility, total price including applicable taxes, payment and supply timing, duration/renewal/cancellation terms and complaint route.
- Implement compliant checkout and order correction.
- Provide a confirmation on a durable medium.
- For digital content supplied immediately, implement the required express consent/acknowledgement flow where applicable; do not assume a generic terms checkbox is sufficient.
- Review consumer rights, conformity obligations, refunds and cancellation treatment for the actual product.
- Get qualified legal review before accepting payment.

## Important boundary

The current free calculator is not a paid digital download and has no checkout. The paid-download cancellation flow is therefore a future launch gate, not a feature to add to the current free calculator without a real commercial reason.

No claim is made that Calderform is legally compliant. This document is a checklist of issues to verify against the actual operating entity, product and implementation.
