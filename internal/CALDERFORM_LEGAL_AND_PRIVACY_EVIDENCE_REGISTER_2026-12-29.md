# Calderform legal and privacy readiness — evidence register

**Review date:** 29 December 2026  
**Scope:** Internal readiness review for the existing free Job Pricing Calculator and Calderform website.  
**Status:** Working evidence register; not legal advice, a compliance certification, or permission to publish.  
**Release decision:** HOLD. No legal page, identity, address, fee declaration or public commitment is approved by this document.

## 1. Current operating boundary

- One public offer is intended: the free Job Pricing Calculator.
- It has no account, checkout or payment flow.
- JobDesk remains private/HOLD; no paid product or offer is authorised.
- The business contact mailbox `calderform.digital@gmail.com` is owner-confirmed for public contact.
- The public legal operator name and geographical establishment address are not confirmed for publication. Do not expose a residential address or invent a substitute.
- No response-time commitment has been agreed.

## 2. Source inspection findings

The current PR 33 candidate source was inspected on 29 December 2026. This is a source-code review, not a browser/network capture or a hosting-provider audit.

| Area | Observed evidence | What this does not prove |
|---|---|---|
| Calculator inputs | Inline JavaScript reads values from form controls and calculates in the page. | It does not establish what the hosting provider logs or what browser extensions do. |
| Browser storage | No `localStorage`, `sessionStorage`, `document.cookie` or storage API use found in the candidate homepage source. | It does not prove no cookies/storage are set by the host, browser, DNS/CDN or injected scripts. |
| Outbound transmission | No `fetch`, `XMLHttpRequest`, `sendBeacon`, form submission endpoint, iframe, external script or external stylesheet reference found in candidate homepage source. | It does not establish actual runtime network traffic or host-level processing. |
| Feedback/contact | Email links open a user-controlled `mailto:` draft. The page says calculations are not attached or sent automatically. | It does not establish Gmail account configuration, access controls, retention, deletion or mailbox processor arrangements. |
| Hosting | Site is hosted on Netlify; live HTML inspection previously showed Netlify-injected markup. | Netlify log fields, IP processing, log retention, support access, subprocessors and transfer arrangements remain unverified. |
| Search verification | Candidate contains a Google Search Console verification meta tag. | A verification token is not, by itself, evidence of analytics or user-level tracking. Search Console account access and data configuration were not inspected. |
| Data categories | If someone emails Calderform, the mailbox may receive their email address, name/signature and whatever they choose to include. Hosting requests may involve technical identifiers such as IP address and user-agent data. | Actual fields, access, retention and lawful bases need confirmation from the mailbox and hosting settings/contracts. |

**Safe wording boundary:** The calculator source does not intentionally save or transmit the entered calculation values. Do not claim “we collect no data”, “no cookies”, “fully private”, “no personal data is processed” or “nothing leaves your device” until runtime and hosting/mailbox handling have been checked.

## 3. Legal and regulatory readiness register

| Requirement | Current evidence / rule | Status | Required next evidence or decision |
|---|---|---|---|
| Service-provider identity and address | Electronic Commerce Regulations 2002, regulation 6(1), requires covered service providers to make their name, geographical establishment address and effective contact details easily, directly and permanently accessible. | **BLOCKED** | Confirm the legal operator name and an appropriate establishment address that may lawfully be published. Do not publish a residential address without explicit owner approval. Obtain advice if uncertain about the application or address solution. |
| Effective contact route | Owner-confirmed `calderform.digital@gmail.com`; current candidate uses it for enquiries, feedback, privacy questions and complaints. | **PARTIAL** | Confirm mailbox is monitored, who can access it, how requests are triaged, and a realistic operating process. No response SLA is promised. |
| Privacy notice | ICO guidance for SMEs/sole traders asks for contact details, personal-data categories, sources, purposes, lawful bases, recipients, retention, rights and complaint route. ICO guidance is under review following the Data (Use and Access) Act 2025. | **BLOCKED** | Complete the actual data map first; use the ICO's current general-business privacy notice generator (updated 7 July 2026) as a drafting aid; review and approve before publication. |
| Hosting and mailbox data map | Netlify hosting and Gmail contact are known; actual logs, settings, processors and retention have not been inspected. | **BLOCKED** | Obtain authorised Netlify and Google account settings / current service terms; document data fields, purposes, access, retention, subprocessors and international transfers as applicable. |
| ICO data protection fee | ICO says organisations including sole traders using personal information generally need to pay unless an exemption applies. The self-assessment determines whether a fee is due. | **NOT ASSESSED** | Complete the ICO self-assessment using actual processing purposes. Do not infer exemption merely because the calculator is free or has no account. Do not pay or make a declaration without explicit approval. |
| Cookies / terminal storage | Candidate homepage source contains no explicit cookie, local/session storage, analytics, external script or iframe implementation. Netlify-injected markup and runtime behaviour remain outside source review. ICO cookie guidance is under review following the Data (Use and Access) Act. | **PARTIAL** | Perform an authorised real-browser storage/cookie/network inspection on the actual live site and candidate preview. Identify host-injected items and whether any non-essential storage/access requires consent. |
| Privacy requests and complaints | Candidate routes enquiries, support, feedback, privacy questions and complaints to the same business mailbox. | **PARTIAL** | Create a simple internal handling procedure: identify request type, acknowledge without SLA promise, restrict access, verify identity proportionately, record action, escalate where needed, and securely delete when no longer needed. Confirm applicable response deadlines before publishing them. |
| Retention and deletion | No retention periods or mailbox deletion process have been verified. | **BLOCKED** | Set defensible retention periods for enquiries, complaints and operational records based on purpose and legal requirements; configure and verify deletion/archive processes. |
| Customer terms / refunds | There is no paid offer, checkout or customer contract in scope. | **NOT CURRENTLY APPLICABLE TO FREE CALCULATOR** | Reassess before any paid product, account, download or contract is introduced. Do not publish generic “no refunds” wording. |
| VAT / trader status | No VAT number or VAT status has been confirmed. Calculator clearly says it does not calculate VAT or taxes. | **UNCONFIRMED** | Do not claim VAT registration or non-registration. Reassess before quoting prices or undertaking VAT-relevant activity. |

## 4. Practical data map to complete

### A. Calculator visitor

- **Candidate-side input:** hours, hourly rate, other costs, target margin, contingency and proposed price.
- **Candidate-side processing:** calculation in page JavaScript; no source evidence of persistence or outbound submission.
- **Potential host-side technical data:** request metadata, potentially IP address, user-agent, timestamps and requested paths. Exact fields and retention are not verified.
- **Action:** validate with a real browser and hosting account evidence before making definitive privacy claims.

### B. Person who emails Calderform

- **Potential data:** sender email address, name/signature, message content, attachments if voluntarily supplied, and subsequent correspondence.
- **Purpose:** respond to enquiry, feedback, support, privacy request or complaint; any additional use must be assessed separately.
- **Recipient/processor:** Gmail/Google mailbox service is used; exact account configuration, access and retention remain unverified.
- **Action:** confirm access list, security controls, retention and deletion. Tell people not to send passwords, payment details, customer records or sensitive information unless necessary.

### C. Website operator / owner data

- Do not put private residential details into a public page or a draft privacy notice by default.
- Establish which legal name and geographical establishment address are appropriate for the website's legal disclosures. Do not assume a PO box, mail forwarding address or virtual office automatically satisfies the legal test; verify before use.

## 5. Official sources checked on 29 December 2026

1. [Electronic Commerce (EC Directive) Regulations 2002 — regulation 6](https://www.legislation.gov.uk/uksi/2002/2013/regulation/6) — provider identity, geographical establishment address and effective contact information.
2. [ICO — Data protection fee self-assessment](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/) — ICO says organisations including sole traders using personal information need to pay unless exempt; use the self-assessment.
3. [ICO — Exemptions](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions) — exemption is purpose-limited; other data-protection duties remain.
4. [ICO — Guide to the data protection fee](https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/) — current published tiers and fee amounts; do not treat a tier as determined until the assessment is completed.
5. [ICO — How to write a privacy notice](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it/) — required content areas; guidance says it is under review following the Data (Use and Access) Act.
6. [ICO — Cookies and privacy notices in detail](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail/) — website privacy information and cookie transparency; guidance says it is under review.
7. [ICO — Privacy notice generator](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/create-your-own-privacy-notice) — general-business generator update recorded 7 July 2026.
8. [Data (Use and Access) Act 2025](https://www.legislation.gov.uk/ukpga/2025/18/contents) — relevant recent changes; check commencement and current guidance before relying on any specific provision.

## 6. Execution sequence

1. Keep PR 33 and production unchanged; this register is internal only.
2. Obtain authorised hosting and mailbox configuration evidence; complete the data map.
3. Confirm the public legal operator identity and establishment address decision without exposing private details by default.
4. Complete the ICO fee self-assessment from actual facts; record outcome and date. Any payment or declaration requires explicit approval.
5. Draft the privacy notice from verified facts using the current ICO generator; review against the live data map.
6. Define mailbox access, request triage, complaint handling and retention/deletion.
7. Inspect the actual candidate and production in a real browser for cookies, storage and network requests.
8. Only after evidence and owner approval, add legal links/copy to the candidate and rerun the full release gate.

## 7. Decision

**Legal/privacy readiness remains incomplete.** The candidate source has a low-data design, but source inspection alone cannot establish full compliance. The two highest-impact unresolved dependencies are (1) the provider identity/address decision and (2) verified hosting/mailbox processing details. The ICO fee outcome also remains unknown. Do not publish this register or treat it as a customer-facing privacy notice.

## 8. Address decision evidence added on 29 December 2026

The Trading Standards-backed Business Companion guide was rechecked on 29 December 2026. Its December 2026 update explicitly clarifies the address requirement for online traders:

- The Electronic Commerce Regulations require the provider's geographical establishment address and full operator identity to be accessible.
- For a home-based business that does not want to publish its home address, Business Companion says an address belonging to a business with which the operator has regular contact (giving an accountant or solicitor as examples) is likely to be an acceptable replacement.
- The same guidance says PO Boxes and mail-forwarding companies should not be used for this purpose.
- Business Companion notes that its material is guidance, not a substitute for a court's authoritative interpretation.

A separate Business Companion guide on business names says a sole trader using a trading name other than their own surname must disclose the proprietor's full name and an address at which the business can be contacted and legal documents formally served. It lists business websites, invoices, receipts, letters and written orders among the disclosure locations.

**Practical conclusion:** the first route to investigate is a genuine professional relationship with an accountant or solicitor who expressly agrees in writing that their physical business address may be used for Calderform's relevant legal disclosures and service of documents. This is not an assumption that any accountant's address qualifies: permission, actual service arrangements and the precise legal scope must be confirmed. A generic PO Box, mail-forwarding subscription or virtual-office marketing claim is not sufficient evidence. Do not purchase any service, approach a provider, publish an address or disclose a home address as part of this research.

**Current status remains BLOCKED.** No professional adviser/address arrangement has been identified or approved. The owner must decide whether to establish such a relationship, use a suitable business premises address, or obtain tailored legal advice before publication. Calderform's public site and PR 33 remain unchanged.

### Additional sources checked 29 December 2026

9. [Business Companion — Consumer contracts: distance sales, especially Electronic commerce regulations](https://www.businesscompanion.info/en/quick-guides/distance-sales/consumer-contracts-distance-sales) — December 2026 update; guidance on an address belonging to a business with which the operator has regular contact, and warning against PO Boxes and mail-forwarding companies. See the Electronic commerce regulations section.
10. [Business Companion — Company and business names](https://www.businesscompanion.info/en/quick-guides/miscellaneous/company-and-business-names) — sole-trader disclosure requirements when trading under a business name, including full proprietor name and an address where legal documents can be served.
11. [Electronic Commerce (EC Directive) Regulations 2002, regulation 6](https://www.legislation.gov.uk/uksi/2002/2013/regulation/6) — primary legislation requiring provider name, geographical establishment address and effective contact details to be easily, directly and permanently accessible.


## 9. Address provider research update — 29 December 2026

A further public-source scan identified several local or nearby possibilities. This is a shortlist only; no provider was contacted, no terms were negotiated, and no address arrangement is approved.

- **Titan Business Centres, Central House, Victoria Court, Cleckheaton BD19 5DN:** Titan's official website advertises virtual offices for small businesses operating from home. Instant Offices describes a physical business address, mailing, reception and ad-hoc meeting rooms and currently lists £50/month. The price is third-party indicative evidence, not a Titan quote. The legal suitability of the package for a sole trader's geographical establishment address and service of formal documents remains unconfirmed.
- **Regus Cleckheaton:** the official page advertises business-address and virtual-office products, optional mail handling/forwarding, and says a centre can be used as a business address. It displays prices from £3/day. The exact package, billing basis, physical address, and suitability for sole-trader website/legal disclosures and formal service remain unconfirmed.
- **CJA Accountants Limited, 56 Westgate, Cleckheaton BD19 5HB:** business listing describes sole-trader and start-up accountancy support. No address-use offer or price was found.
- **TaxAssist Accountants Cleckheaton, Titan Business Centre, 8–9 Central Arcade, Cleckheaton BD19 5DN:** official practice page says it supports sole traders and offers an initial consultation. No address-use offer or price was found.
- **HUB26, Hunsworth Lane, Cleckheaton BD19 4LN:** workspace/coworking option. Previously published coworking prices from £175 + VAT/month make it poor value if the only requirement is an address; current terms and legal suitability need confirmation.

**Assessment:** a genuine ongoing professional relationship with an accountant or solicitor remains the route most closely aligned with the Business Companion guidance. A virtual-office product may be commercially useful, but its label or physical mailing address alone does not prove it meets Calderform's legal requirement. Ask providers to confirm the exact intended use and formal-document handling in writing. Do not assume a virtual office, mail-forwarding package or Companies House registered-office service is sufficient.

**Updated research note:** see [CALDERFORM_ADDRESS_OPTIONS_2026-12-29.md](CALDERFORM_ADDRESS_OPTIONS_2026-12-29.md). Public sources include Business Companion's electronic-commerce guidance, Titan's official website, Instant Offices' Titan listing, Regus' official Cleckheaton page, and official TaxAssist/HUB26 pages. No outreach, appointment, contract or payment was made.

**Status remains BLOCKED.** The public legal operator name and establishment address remain unresolved. Do not publish the residential address, invent a substitute, or update the public site until the legal position and provider permission are verified and the owner explicitly approves.

## 10. Candidate privacy/security source recheck — 31 December 2026

The candidate homepage and its automated checks were re-reviewed after the 30 December evidence capture.

**Candidate-source findings:**
- The page contains no embedded analytics or advertising pixel implementation identified by the static checks.
- The page contains no external script or iframe reference.
- The calculator does not use browser local/session storage and has no calculator submission endpoint.
- The contact/feedback links use mailto drafts. The feedback link does not encode calculator input fields.
- Netlify candidate configuration contains CSP, anti-framing, nosniff, referrer and restricted device-permission headers.
- The candidate's six calculator inputs and estimate-summary textarea now reference explanatory help text with aria-describedby.

**Hosted automated evidence:** On 31 December 2026, candidate code commit 2c935b498e14c8e409ecc346c295b71a6fe1e136 passed the 60-check regression suite and 11-check Playwright suite in both hosted push and PR runs. The logs show 60/60 deterministic checks and 11/11 browser checks, with zero browser smoke failures. All six calculator numeric inputs and the estimate-summary textarea have explanatory help associations.

**Limits remain:** Playwright runs against a local static server in GitHub Actions, not the live Netlify origin. The no-cookie/no-storage/no-third-party-request observations therefore apply to the tested candidate page in that test environment. They do not establish Netlify host/CDN logs, injected runtime behaviour on the production domain, Google Search Console account settings, Gmail processing, retention or international transfer details. Do not turn these checks into a blanket “we collect no data” or “no cookies anywhere” statement.

The standalone privacy notice, verified operator/address, hosting/mailbox data map, retention schedule and ICO fee self-assessment remain unresolved. No public privacy or legal copy is approved by this recheck.
