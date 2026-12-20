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


## ICO fee and regulator-address recheck — 10 December 2026

The ICO's current official guidance was rechecked after the earlier legal-readiness note.

- The ICO states that organisations, including sole traders, that use personal information generally need to pay the data protection fee unless an exemption applies. Complete the official [fee self-assessment](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/) rather than assuming either payment or exemption.
- Current published annual tiers are £52 (tier 1), £78 (tier 2) and £3,763 (tier 3). The tier depends on staff numbers, turnover and organisation type. A £5 direct-debit discount is available. Do not assign Calderform a tier until the actual operator's circumstances are known. Source: [ICO guide to the data protection fee](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee).
- The ICO's current fee page states that the head office relocated from Wilmslow to Manchester in September 2026 and asks organisations to update references to its address in privacy notices and other materials. Any Calderform privacy notice draft that reproduces an old ICO postal address must be checked before publication. Source: [ICO data protection fee information](https://ico.org.uk/for-organisations/data-protection-fee/).
- This research does not establish whether Calderform is a controller, which exemption (if any) applies, whether a fee is due, or what tier would apply. Those decisions depend on the real operating entity and its actual personal-information processing.

### Updated release gate
Before the privacy notice is published, recheck all ICO contact/address references against the current ICO site, complete the ICO self-assessment for the real operator, and retain the result. Do not claim ICO registration or exemption until confirmed.

## Operator structure update — 11 December 2026

The owner has stated that Calderform operates under the owner's own name and is not being operated through a limited company.

**Working legal position:** an individual sole trader operating under their own legal name and using **Calderform** as a trading name. This is the appropriate working model for these internal drafts, but do not describe the owner as HMRC-registered unless that has separately been confirmed. GOV.UK states that a sole trader can trade under their own name or a trading name, can start without registering, and must register for Self Assessment if trading income exceeds £1,000 in a tax year. See:
- https://www.gov.uk/become-sole-trader
- https://www.gov.uk/become-sole-trader/choose-your-business-name

### Draft disclosure structure — internal only

> [Full legal name] is a sole trader operating under the trading name Calderform.  
> Business establishment address: [geographical business address to be confirmed].  
> Email: calderform.digital@gmail.com.

Do not publish this wording until the exact legal name and appropriate geographical address have been confirmed and the wording has been checked against the actual service and applicable rules. Do not describe Calderform as a limited company, use Ltd, or invent a company number.

Regulation 6 of the Electronic Commerce Regulations requires an information-society service provider to make its name, geographical establishment address and effective contact details easily, directly and permanently accessible: https://www.legislation.gov.uk/uksi/2002/2013/regulation/6. The current Government guidance on the Provision of Services Regulations also describes disclosure of business name, legal status/form, geographic address and direct contact details where those regulations apply: https://assets.publishing.service.gov.uk/media/6ae9efaac4e9914878121f41/guidance-on-the-provision-of-services-regulations.pdf.

### Remaining legal-identity actions

1. Confirm the exact spelling of the owner's full legal name for official business documents.
2. Decide which genuine geographical business address can be used for public business disclosures. Do not substitute a mailbox or email address for a geographical address. Do not publish a home address until privacy implications and any legitimate alternative have been checked.
3. Confirm whether and when Self Assessment registration is required based on actual trading income; do not infer registration status from the trading name.
4. Complete the ICO fee self-assessment based on the actual personal-data processing. Sole-trader status alone does not establish an exemption.
5. Keep all public legal notices unpublished until the identity and address fields are resolved and the live site is checked.

**Owner instruction:** no customer interviews. The current business-development route must use existing product signals, opt-in feedback, genuine inbound enquiries and public market evidence instead.

### Business-address privacy research — 11 December 2026

The remaining address issue is not solved by the Gmail mailbox. Regulation 6 refers to a geographical establishment address. A PO Box or email-only contact should not be treated as a substitute.

A Trading Standards-backed Business Companion guide for online businesses notes that where a home-based trader does not want to publish their home address, an address of a business they have regular contact with (for example, an accountant or solicitor) may be an acceptable replacement; it warns against PO Boxes and mail-forwarding companies. This is practical guidance, not a guarantee that any commercial address service will qualify: https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms.

**Action:** before paying for an address service, investigate whether the owner has a genuine professional/business relationship whose premises can lawfully be used for business correspondence and service of documents, with express permission. Confirm the address is geographic, receives business/legal post reliably, and is appropriate for the actual website/service obligations. Do not use a random virtual office, PO Box or mail-forwarding address on assumption alone.

The ICO's public-register address rules are a separate issue from the website's establishment-address disclosure. An address acceptable for one purpose is not automatically acceptable for the other.

**ICO register clarification — 11 December 2026:** GOV.UK expressly says a home-based business can provide a PO Box or alternative address instead of its home address for the ICO data-protection public register. This is a regulator-register option only; it does not displace the separate geographical establishment-address requirement in Electronic Commerce Regulations regulation 6. Do not treat a PO Box as Calderform's website establishment address. Sources: https://www.gov.uk/data-protection-register-notify-ico-personal-data and https://www.legislation.gov.uk/uksi/2002/2013/regulation/6.


## Release-gate status recheck — 14 December 2026

This section supersedes any older checklist wording that could imply these items are already complete. It records the evidence available to the Calderform project; it is not a legal-compliance certification.

| Requirement | Current evidence | Status |
|---|---|---|
| Operating structure | Owner confirmed operation under their own name, not through a limited company; working model is sole trader using Calderform as trading name | Confirmed working model |
| Exact legal name for disclosure | Exact legal spelling has not been explicitly confirmed for publication | **Owner confirmation required** |
| Geographical establishment address | No approved public address is recorded. The earlier statement about keeping an address did not clearly authorise publishing a residential address | **Unresolved — do not publish** |
| Contact mailbox | Owner confirmed access to calderform.digital@gmail.com and ability to see incoming messages | Mailbox access owner-confirmed; monitoring cadence and response commitment not agreed |
| Public contact route | Existing live site inspection found no clearly visible email/contact route | **Not verified as live** |
| Privacy notice and website terms | Internal drafts/issues exist; not approved or published | **Release blocker** |
| ICO fee self-assessment | No completed assessment or confirmed exemption/fee tier is recorded | **Owner action required** |
| Netlify plan and account settings | Public pricing researched, but actual Calderform plan, usage, logs, retention and settings are not verified | **Unverified** |
| Live privacy/browser audit | Limited homepage inspection only; no complete current-build privacy audit | **Incomplete** |
| Paid-sales compliance | No checkout, payment account or paid offer approved | Future gate; not required to add a checkout to the current free calculator |

### Decisions that can be made without publishing personal details

1. Keep the current public site unchanged while its release gate is unresolved.
2. Keep the support mailbox accessible to the owner, but do not advertise a response SLA or claim continuous monitoring.
3. Keep the legal name and establishment-address fields as placeholders in internal drafts until the owner deliberately confirms them.
4. Complete the ICO fee self-assessment against the real processing activities and retain its outcome. Do not assume an exemption from sole-trader status.
5. Verify the actual Netlify account plan and settings from the authenticated owner dashboard; public pricing pages cannot establish the account's plan.
6. Before a website release, publish accurate privacy and terms pages, provide an effective contact route, and perform a fresh live browser review of the exact candidate build.

### Release decision

**No-go for the next public website release at present.** This is not a finding that the existing site is unlawful; it means the available evidence is insufficient to approve a changed public release. The website candidate also has an unresolved hosted CI failure and no verified deploy preview.

No home address, exact legal name, ICO status, Netlify plan, response SLA or legal-compliance claim is to be invented or published to clear this gate.


## Alternative establishment-address guidance — rechecked 14 December 2026

The Business Companion online-business guidance (Trading Standards-backed) states that a home-based trader who does not want to publish their home address may be able to use the address of a business with which they have regular contact, such as an accountant or solicitor. It cautions against PO Boxes and mail-forwarding companies. This is practical guidance and does not certify a particular virtual-office or address-provider arrangement.

For Calderform, do not purchase an address service or publish an address based on marketing claims alone. Any proposed alternative should be a real geographical business address, used with express permission, where physical legal/business correspondence can be reliably received and brought to the operator's attention. If that cannot be established, keep the website release on hold and obtain qualified advice. An address option permitted for the ICO public register is a separate question and is not automatically sufficient for website disclosures.

Sources checked 14 December 2026:
- Business Companion / Trading Standards guidance: https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms
- Electronic Commerce Regulations 2002, regulation 6: https://www.legislation.gov.uk/uksi/2002/2013/regulation/6

No change to the release gate: exact operator name and suitable address remain unconfirmed. This note does not constitute legal advice or a determination that any particular address meets the law.

## Calderform name and trade-mark clearance — 17 December 2026

**Status: NOT CLEARED. No application submitted and no registration claimed.**

A preliminary public-web search for the exact word “Calderform” did not produce a reliable, register-backed result that establishes whether the name is available. The official UK Intellectual Property Office search service was located, but an exact-name and similar-mark register search has not been completed or recorded. Do not interpret the absence of useful general-search results as evidence that the name is clear.

The official GOV.UK service allows searches by keyword, phrase or image and is the correct starting point for UK registered and pending trade marks:
- Search for a trade mark: https://www.gov.uk/search-for-trademark
- Direct IPO keyword/phrase search: https://trademarks.ipo.gov.uk/ipo-tmtext/start

Before investing further in the brand or applying to register it:
1. Search the exact word **Calderform**.
2. Search close spellings, phonetic equivalents, spacing variants and visually similar marks.
3. Review the goods and services descriptions and relevant classes for software, downloadable tools, business services and any future products actually intended; do not select classes solely from a generic list.
4. Check each potentially relevant result's current status, owner, filing/priority dates and exact goods/services. Include pending applications and comparable UK rights.
5. Search for unregistered use of similar names in the relevant market. A register search cannot identify every unregistered right or passing-off risk.
6. Record the date, search terms, relevant results and official record links. Escalate a material conflict to a UK trade-mark attorney before committing to the name or filing.

The UK government's business guidance says a search should cover identical or similar marks in relevant goods/services and warns that unregistered marks may also be protected through passing off. A search is a risk check, not a guarantee of availability:
https://www.nibusinessinfo.co.uk/content/how-search-trade-marks

The IPO's published fee schedule reviewed on 17 December 2026 lists a standard online UK trade-mark application at £205; the IPO search service is free. This is a cost reference only, not a recommendation to apply before clearance and class selection:
https://www.gov.uk/government/publications/trade-mark-forms-and-fees/trade-mark-forms-and-fees

**Current decision:** keep Calderform as the working trading name, but mark formal brand clearance as outstanding. Do not claim the name is trade-mark registered, legally protected, exclusive or cleared. No application or paid search has been authorised.


## Official-source recheck and release-scope correction — 17 December 2026

This addendum records a fresh read of the official sources on 17 December 2026. It is an issue-spotting update, not legal advice or owner approval.

### 1. Current free website: provider information is a distinct release gate

The latest available text of the Electronic Commerce (EC Directive) Regulations 2002, Regulation 6, requires an information-society-service provider to make specified information easily, directly and permanently accessible. The text includes:
- the service provider's name;
- the geographical address at which the provider is established; and
- contact details, including an email address, that allow rapid and direct/effective communication.

Official source: https://www.legislation.gov.uk/uksi/2002/2013/regulation/6

The legislation site also exposes an amended text dated 7 May 2026. The search result continues to show the Regulation 6 provider-name, geographical-address and contact-details requirements. Do not confuse the 2026 omission of Regulation 5 with removal of Regulation 6. Recheck the consolidated legislation and obtain qualified advice if the application to this particular service or a proposed address is uncertain.

**Practical consequence:** a working email alone does not resolve the known candidate gap. The candidate still needs the actual legal operator name and a suitable geographical establishment address, with the information accessible from the public site. Do not invent the name, publish a residential address without explicit owner approval, or assume a PO Box/mail-forwarding address satisfies the establishment-address requirement.

### 2. Privacy notice: minimum information must match real processing

The ICO's current privacy-information page was checked on 17 December 2026. It says the required information includes controller identity/contact details, purposes, lawful basis, retention periods or criteria, applicable individual rights (with the right to object clearly and separately where relevant), and the right to complain to the supervisory authority. Other items apply depending on the actual processing, including recipients, international transfers, legitimate interests, consent withdrawal and statutory/contractual requirements.

Official source: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/

**Important currency warning:** the ICO page expressly says this guidance is under review following changes made by the Data (Use and Access) Act. Recheck the live guidance and applicable law immediately before approval. The current draft correctly leaves several facts unresolved rather than inventing providers, transfers, lawful bases or retention periods.

### 3. ICO data-protection fee: complete the self-assessment, do not guess

The ICO's current self-assessment page says organisations, including sole traders, that use personal information need to pay the fee unless exempt. The self-assessment determines whether a fee is due and the amount.

Official source: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/

No Calderform exemption, fee tier, payment or registration is established by this research. The operator must complete the assessment for the real processing and retain its outcome. Do not claim registration or exemption until verified.

### 4. Paid-sale rules: future gate, not current calculator work

GOV.UK's current online-selling guidance describes requirements before an online order is placed, including trader and contact information, product/service description, price and contract/order information. It separately describes additional steps for paid digital downloads or streaming, including express agreement to immediate supply and acknowledgement of the cancellation-right consequence where applicable.

Official source: https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling

Calderform currently has no checkout, payment, paid download or subscription. Do not build payment/cancellation flows now or describe them as current release blockers. Re-open this gate before any paid offer is approved.

### 5. Evidence-based candidate review

The PR #25 changed-file list was checked on 17 December 2026. Its tracked public output currently consists of:
- `public/index.html`
- `public/favicon.svg`
- `public/robots.txt`
- `public/sitemap.xml`

The candidate homepage source uses `calderform.digital@gmail.com`, but its footer/source does not currently link to a privacy notice or website terms. The two legal drafts remain in the separate internal PR #26 branch and are not release assets. This is a source/repository observation, not a live-site test.

The live production site must remain unchanged until the owner has approved the operator identity/address and the factual privacy-notice inputs, the exact public output includes approved notices and accessible provider details, hosted CI has completed successfully, a deploy preview is available, and real-browser checks have been completed.

### 6. Release decision

**NO-GO remains in force.** This is a business release-control decision, not a legal conclusion that the current live site is unlawful.

Do not:
- merge PR #25 or publish the legal drafts;
- add placeholder legal identity or address details;
- claim that the ICO fee has been paid or that an exemption applies;
- add payment, checkout, subscription or digital-download cancellation functionality;
- promote the calculator through the new campaign while the website release hold remains.

Owner decisions remain: exact legal operator name; approved geographical establishment address; actual Netlify/Gmail processing and retention facts; ICO fee self-assessment result; and a realistic mailbox-checking routine. Hosted GitHub Actions remains blocked by the previously confirmed account billing/spending-limit restriction and requires owner-side review.


### 7. Address privacy: evidence-based alternative to publishing a home address

Business Companion's current Trading Standards-backed guidance says the geographical address requirement remains, but where a business is run from home it is likely that the address of a business with which the trader has regular contact (for example, an accountant or solicitor) may be an acceptable replacement. It specifically says PO Boxes and mail-forwarding companies should not be used.

Sources checked 17 December 2026:
- https://www.businesscompanion.info/en/quick-guides/distance-sales/consumer-contracts-distance-sales
- https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms

This is guidance, not a blanket guarantee that any virtual office, registered-office package or mail service is acceptable for Regulation 6. The operator would need permission, a genuine regular relationship where relying on this guidance, and a reliable process ensuring legal correspondence is received and brought to the operator's attention. Confirm the exact arrangement with a qualified adviser if uncertain.

**Practical owner decision:** if the operator does not want a residential address displayed, first check whether an existing accountant or solicitor is willing to provide an appropriate address and handle correspondence. Do not buy a virtual-office or mail-forwarding service on the assumption that it solves this requirement. No address provider has been selected or contacted by Calderform.


## Address decision — privacy-preserving default, 17 December 2026

**Operating decision:** do not publish the owner's residential address by default. Do not purchase an address service or contact a third party without explicit owner approval. This is a privacy preference and investigation route, not a claim that the website's legal address requirement has been met.

### Distinguish the two address questions

1. **Website / service-provider disclosure:** Regulation 6(1)(b) of the Electronic Commerce Regulations requires the geographical address at which the service provider is established to be easily, directly and permanently accessible. Business Companion's Trading Standards-backed guidance says a home-based trader may be able to use the address of a business with which they have regular contact (for example, an accountant or solicitor); it says PO Boxes and mail-forwarding companies should not be used. This is guidance, not a statutory safe harbour or guarantee that a virtual-office product qualifies.
2. **ICO public register:** GOV.UK's ICO fee guidance says a home-based business that does not want its home address on the ICO public register may provide a PO Box or alternative address. That is an ICO-register privacy option; it does **not** establish that the same address meets Regulation 6 for the public website.

Sources rechecked 17 December 2026:
- Regulation 6 consolidated legislation: https://www.legislation.gov.uk/uksi/2002/2013/body/2026-05-07
- Business Companion, consumer contracts / distance sales: https://www.businesscompanion.info/en/quick-guides/distance-sales/consumer-contracts-distance-sales
- Business Companion, model contract terms: https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms
- GOV.UK, pay the data protection fee / public register address: https://www.gov.uk/data-protection-register-notify-ico-personal-data

### Order of investigation — no purchase or contact authorised

1. Check whether the owner already has a genuine, regular professional relationship with an accountant or solicitor who is willing to provide an appropriate geographical address and handle official correspondence.
2. If such a relationship exists, verify permission, the exact address format, physical receipt of legal correspondence, forwarding/notification arrangements, and whether the arrangement is appropriate for the operator's actual establishment and service. Obtain qualified advice if uncertain.
3. If no existing professional relationship qualifies, pause and obtain advice on lawful alternatives before paying for any virtual office or address product. Do not assume a registered-office-only service, PO Box, mail drop or mail-forwarding provider is suitable.
4. Separately, when completing the ICO fee self-assessment, decide what address may be used for the ICO public register under the ICO/GOV.UK process. Do not copy that choice into the website footer without separately checking Regulation 6.
5. Until a suitable website address and the operator's exact legal name are verified, keep the website release on HOLD and do not publish placeholder details.

No accountant, solicitor, address provider or regulator has been contacted by this work. No address service has been purchased. No owner address has been inserted into public or repository content.
