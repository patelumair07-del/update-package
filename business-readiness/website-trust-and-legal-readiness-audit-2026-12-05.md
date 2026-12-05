# Calderform website trust and legal-readiness audit

**Status:** Internal working assessment — 5 December 2026  
**Scope:** Public Calderform homepage and free Job Pricing Calculator on `https://calderform.netlify.app/`  
**Evidence reviewed:** Current `main/index.html` source, current website copy and official UK guidance linked below. This is not legal advice or a formal compliance certification.

## Executive finding

Calderform has a useful, low-friction first product: a free browser-based job pricing calculator. The current page is unusually clear about product availability and calculator limitations. It says the calculator needs no account, does not save or submit entered figures, does not calculate VAT or tax, and is an estimate rather than an invoice or binding quote.

However, the site is **not yet launch-ready as a complete business website**. The most important gap is not another feature: visitors cannot easily find a complete privacy notice, business identity/contact information, or clear terms for the website and calculator. The footer currently links to a privacy-contact email route, not a privacy notice. The FAQ says a feedback route is still being developed.

Do not publish a generic policy by guessing. Calderform needs to confirm its real data flows, service providers, business identity and contact arrangements first.

## What the current source supports

### Positive controls already present

- The calculator is embedded on the homepage; the standalone `/calculator.html` route is not the correct destination.
- The calculator logic runs in the visitor's browser. Its calculation inputs are not submitted to a Calderform application endpoint in the inspected source.
- The source contains no visible analytics, advertising pixels, account registration, newsletter form or customer database integration.
- The calculator says it does not save job details; the source uses in-memory JavaScript state and does not write the entered values to local storage.
- The page tells users hosting providers may process technical request information.
- The page explicitly says VAT and tax are not calculated and examples are illustrative.
- JobDesk is labelled private testing / not available to buy; other concepts are also labelled accurately as unavailable.
- The source includes keyboard focus styles, a skip link, labels, status announcements, responsive layouts and reduced-motion handling.

These are source-level observations, not a live network/cookie audit. Hosting/CDN logs, DNS providers, embedded third-party resources, browser extensions and future changes may create additional processing.

### Gaps and risks

1. **No public privacy notice.** A mailto link is not a substitute for explaining what data is processed, why, by whom, for how long, and what rights people have.
2. **Business identity is incomplete.** The page identifies the Calderform brand but does not provide a complete, verified legal/business identity and postal contact route.
3. **No accessible website terms or calculator-use terms.** The calculator has useful disclaimers, but there is no consolidated page explaining permitted use, limitations, intellectual property, availability and contact route.
4. **No documented cookie/third-party inventory.** No tracking scripts were visible in the inspected source, but a live browser/network scan and hosting configuration review have not been completed.
5. **No usable feedback route.** The FAQ currently says the route is still being developed. Do not invite feedback until a real monitored route and handling process exist.
6. **No clear accessibility contact route.** The site has several good accessibility implementation choices, but no obvious way to report an access problem.
7. **Search/social metadata still needs its separate correction.** Draft PR #21 changes the canonical and Open Graph URLs from the old Netlify hostname to the current Calderform hostname. It is not merged or deployed.

## Required work before public promotion

### P0 — Confirm the facts before writing policies

- [ ] Confirm the legal business/trading identity to display (Calderform brand and the correct sole-trader/business wording).
- [ ] Decide what postal/business address and non-email contact method can legitimately be published. Do not invent an address or expose a private home address without making a deliberate decision about the implications.
- [ ] Confirm the monitored business contact email and who handles requests.
- [ ] Confirm the hosting, DNS, CDN and any other service providers that receive visitor technical data; check their data-processing terms and retention information.
- [ ] Run a live cookie/storage/network inventory on the deployed website, including first load and calculator interaction. Check cookies, local storage, session storage, requests and third-party scripts.
- [ ] Confirm whether any analytics, monitoring, anti-spam, embedded media or future marketing tools are enabled outside the HTML source.

### P1 — Publish accurate trust information

- [ ] Write a plain-English privacy notice based on the confirmed processing inventory. Cover controller identity/contact details, data categories and sources, purposes, lawful bases, recipients/processors, international transfers where applicable, retention, rights, complaint route and how to make a request.
- [ ] Add a cookie/technologies explanation that matches the actual inventory. Do not add a consent banner merely for appearance; first establish whether non-essential storage/access is actually used.
- [ ] Add website and calculator terms with clear estimate limitations, no tax/VAT calculation, no guarantee of a particular price or profit, and no claim that the tool replaces professional advice.
- [ ] Make privacy and terms links easy to find from the footer and any future data-collection point.
- [ ] Create a monitored feedback/accessibility contact route, or remove wording that suggests users can submit feedback.

### P2 — Only when paid digital products are genuinely ready

- [ ] Before selling downloads, confirm trader identity/contact details, product description and functionality, compatibility/access information, full price and taxes, payment arrangements, delivery, support, contract terms and cancellation/refund information.
- [ ] If offering immediate digital downloads, implement the required explicit pre-download consent/acknowledgement workflow where the law requires it; do not assume a generic checkbox is sufficient.
- [ ] Confirm the actual Payhip/Stripe merchant configuration and checkout disclosures before advertising a paid offer.
- [ ] Keep JobDesk private until the separate real-browser, persistence, backup/restore, export, printing, mobile and release checks are completed.

## Product and messaging recommendations

Keep the free calculator as the single public product for now. The current positioning is credible:

> Estimate a selling price from your working time, job expenses and target profit margin.

Retain the distinctions already made in the page:
- estimated cost is not the same as actual cost;
- estimated surplus is not guaranteed net profit;
- a target margin is not a market-rate recommendation;
- VAT and tax are outside the calculator's scope;
- the calculator does not save job details.

Do not add newsletter capture, accounts, analytics or a feedback form just to make the site look more established. Each new data flow adds operational and privacy obligations. First make the current simple product trustworthy.

## Release gate

The website should not be described as fully launch-ready until P0 is resolved, P1 trust pages are drafted from verified facts and reviewed, the live cookie/network inventory is complete, and the main user journey is tested in a real browser on desktop and mobile.

This audit does **not** authorise a production deploy, public policy publication, new data collection, paid launch or customer outreach.

## Official guidance consulted

- ICO, [How to write a privacy notice and what goes in it](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it/). The ICO lists identity/contact details, data categories, purposes, lawful bases, recipients, retention, rights and complaint information as key inputs.
- ICO, [What privacy information should we provide?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/).
- ICO, [Cookies and privacy notices in detail](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail).
- GOV.UK, [Online selling](https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling). Relevant if Calderform later sells digital products or services online; pre-contract information and digital-content requirements must be checked against the actual offer.
- GOV.UK, [Distance selling](https://www.gov.uk/online-and-distance-selling-for-businesses).

**Currency note:** ICO guidance states that some small-organisation privacy/cookie guidance is under review following the Data (Use and Access) Act. Recheck current guidance before publishing final policies.
