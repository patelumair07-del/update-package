# Calderform privacy notice — internal draft

**Status: NOT APPROVED FOR PUBLICATION.** This draft must be completed against the real operator identity, hosting configuration and retention practices before it is linked from the live site.

Last reviewed: 11 December 2026.

## 1. Who is responsible?

Calderform is the trading name shown on the website. The owner has confirmed that Calderform operates under the owner's own name, not through a limited company. Working model: an individual sole trader using Calderform as a trading name. Insert the exact full legal name and geographical establishment address before publication; do not describe the operator as a company.

**Before publication:** insert the operator's full legal name and an appropriate geographical contact address. The owner confirms access to [calderform.digital@gmail.com](mailto:calderform.digital@gmail.com) and confirms incoming messages are visible. A regular checking routine and response-time commitment have not been agreed. Do not promise an SLA or imply continuous monitoring. The website candidate change is still a draft and has not been published.

## 2. What information does the calculator collect?

The current Job Pricing Calculator runs in the visitor's browser. Its inputs are used to calculate an estimate on that device. The current implementation does not submit those figures to Calderform, create an account, or save the figures to a Calderform database. The visitor can copy or print the estimate themselves.

Do not describe this as a guarantee that no technical data is processed anywhere: the website still has to be delivered over the internet, and the hosting provider may process technical request data.

## 3. Website hosting and technical information

The public website is hosted using Netlify. The hosting provider may process technical information needed to deliver, secure and troubleshoot the site, such as request and device/network information.

**Before publication:** inspect the actual Netlify account configuration and applicable contract/privacy terms. Confirm what technical logs are generated, who can access them, their retention period, and whether any international transfers or subprocessors are relevant. Do not invent a retention period or claim that Netlify does not process personal data.

## 4. Messages sent by email

If a visitor emails Calderform, the message may contain their email address, name and any information they choose to include. The information is used to read and respond to the enquiry, handle a support request or complaint, and keep records where reasonably necessary.

The selected support channel is a Gmail address. If it is used, Google and the email service configuration must be reflected accurately in the final recipient/processor description.

**Before publication:** choose a retention period for routine enquiries and a separate period for complaints or records that must be retained for legal reasons. Delete messages securely when no longer needed, subject to any applicable legal hold or obligation.

## 5. Lawful basis

The lawful basis must be recorded for each actual processing purpose before publication. A likely basis for responding to a message initiated by a visitor is taking steps at their request or legitimate interests, depending on the nature of the request. Do not publish a blanket lawful-basis claim without checking the actual processing and purpose.

No marketing mailing list, newsletter signup or marketing form is currently offered by the site. Do not use an enquiry email address for unrelated marketing without a separate lawful basis and any required consent.

## 6. Who may receive information?

Based on the current design, the relevant service providers to verify are:
- Netlify, for website hosting and delivery;
- Google/Gmail, if the selected Gmail address is used as the support mailbox.

No payment processor or analytics provider is intentionally integrated into the current static site. Recheck the deployed site and account configuration before relying on this statement.

## 7. Cookies and similar technologies

The repository's current page code does not intentionally add analytics or advertising scripts. This code review does not prove that the deployed site or hosting layer sets no cookies or similar technologies.

**Before publication:** run a live browser inspection on the production domain, record each cookie/local-storage item and third-party request, identify its purpose, and add consent controls if any non-essential storage/access requires consent. Do not claim “no cookies” until this has been checked.

## 8. How long information is kept

Calculator entries are not intentionally transmitted to or stored by Calderform.

For email messages and technical hosting data, exact retention periods are not yet confirmed. Set and document those periods before publication. Keep information only for as long as needed for the stated purpose and applicable legal obligations.

## 9. Your rights and complaints

Depending on the circumstances and the lawful basis used, people may have rights to access, correct, erase or restrict the use of their personal information, and to data portability. These rights are not absolute and do not all apply in every situation. The final notice must describe only the rights that apply to Calderform's actual processing.

**Right to object — assess and explain separately before publication.** If Calderform relies on legitimate interests or another basis that gives people a right to object, explain that right in a distinct, clearly visible statement rather than burying it in a general list of rights. State how a person can exercise it and what happens next. Do not claim that the right applies to every processing purpose without checking the lawful basis for that purpose.

**Right to withdraw consent — if applicable.** If any processing relies on consent, explain how consent can be withdrawn and ensure withdrawal is as easy as giving consent. Do not include a generic consent statement if Calderform does not rely on consent.

Privacy requests should be sent to the confirmed privacy contact address. The final notice should explain that people can complain to the UK Information Commissioner's Office (ICO): [ico.org.uk/make-a-complaint](https://ico.org.uk/make-a-complaint/).

## 10. Changes

The final published notice should show its effective date and be updated when the site's data practices, providers or contact details change.

---

## Publication checklist

- [ ] Insert legal operator name and suitable geographical address.
- [x] Owner-confirmed access to the selected support/privacy mailbox; incoming messages are visible.
- [ ] Agree a realistic checking routine before publishing any response-time commitment.
- [ ] Confirm Netlify terms, configuration, subprocessors, log access and retention.
- [ ] Confirm Google/Gmail processing and any relevant transfer information.
- [ ] Perform live cookie/storage and third-party request inspection.
- [ ] Decide and record email and complaint retention periods.
- [ ] Record lawful basis for each actual processing purpose.
- [ ] Check whether the right to object applies to each purpose and, where it does, explain it clearly and separately.
- [ ] If any processing relies on consent, explain how consent can be withdrawn and verify withdrawal is as easy as giving it.
- [ ] State whether providing information is a statutory or contractual requirement where relevant, and explain the consequence of not providing it.
- [ ] Check whether the operator must pay the ICO data protection fee.
- [ ] Recheck the ICO privacy-information guidance immediately before approval; the ICO currently flags that guidance as under review following the Data (Use and Access) Act.
- [ ] Final review against ICO guidance and actual operations.

## 11. Source-code privacy review — 11 December 2026

A source review was completed against the PR #25 website candidate branch, `calderform/google-search-console-verification-2026-12-07`, using its `index.html`, `scripts/test-calculator.cjs` and `netlify.toml`.

Observed in the candidate source:
- Calculator values are read from the page's form controls and processed by the page's inline JavaScript.
- The calculator does not call `fetch`, XMLHttpRequest or a third-party API, and the form has no configured submission endpoint.
- No calculator use of cookies, localStorage or sessionStorage was found.
- No external analytics, advertising or third-party JavaScript include was found in the reviewed homepage source.
- Copy and print actions use the browser clipboard and print interfaces.
- The contact route is a `mailto:` link, not a website contact form.

This supports the narrow statement that the calculator implementation does not intentionally transmit or persist the entered job figures. It does not establish that the whole deployed service processes no personal data. Netlify delivery/request logs, any platform-injected behaviour, Gmail messages and any account-level integrations remain separate matters to verify.

**Limitations:** this was a source-code inspection of an unmerged candidate, not a live production browser/network inspection. It does not verify the deployed site's cookies, storage, third-party requests, Netlify log contents or retention, Google/Gmail settings, or the actual public site version. No privacy conclusion should be broadened beyond these observations until those checks are completed.


## 12. Privacy-information review update — 15 December 2026

The rights section and publication checklist were tightened after checking the ICO's current guidance on privacy information. The ICO says the right to object must be brought to an individual's attention clearly and separately; it also says the right to withdraw consent should be explained where consent is used, and that statutory or contractual requirements to provide data should be described where applicable. The current ICO guidance page states that it is under review following changes made by the Data (Use and Access) Act.

This is an internal drafting control, not a finding that the current notice is complete. Calderform's lawful bases, actual email/hosting data flows, transfer arrangements and retention periods remain unverified. Recheck the ICO guidance and actual processing before publication.

Source checked 15 December 2026: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/

## 13. Release-gate data map — 15 December 2026

This is a factual validation checklist, not a completed data protection assessment.

| Data flow | What the current source review establishes | What must be verified before publication |
|---|---|---|
| Calculator entries and results | The reviewed static candidate calculates in page JavaScript; no application account or server-side calculator submission is implemented in the source. | Confirm with a live deployed browser/network check that values are not transmitted, stored in browser storage, or sent to third parties. Recheck after any code or hosting change. |
| Website request data | The site is served by Netlify. | Identify actual logs, fields, access roles, retention, support access, subprocessors and international transfer safeguards from the account configuration and applicable terms. |
| Email enquiries | Visitors initiate a `mailto:` message to the Gmail support address; no site form posts message content to Calderform. | Confirm Google account configuration, recipients/processors, access controls, recovery, retention, deletion and any relevant transfers. |
| Cookies and browser storage | Static source review found no deliberate analytics, advertising, cookie or browser-storage integration in the candidate source reviewed. | Verify the actual production response and browser behaviour; check host/platform features and any injected scripts or cookies. Do not turn a source scan into a blanket no-cookies claim. |
| Security and incidents | Internal procedures exist for mailbox and personal-data incidents. | Verify actual account security controls and operational practice; policy documents do not prove controls are enabled. |

The ICO's current privacy-information guidance says the notice must accurately explain the controller identity/contact details, purposes, lawful basis, recipients, applicable transfers, retention, rights and complaint route. The right to object must be clearly and separately brought to attention where applicable. ICO guidance is marked as under review following the Data (Use and Access) Act; recheck immediately before publication. Do not fill gaps with generic vendor assumptions.

Official references checked 15 December 2026:
- ICO, *What privacy information should we provide?*: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/
- ICO, *Checklists*: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/checklists/
- ICO, *How should we draft our privacy information?*: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/how-should-we-draft-our-privacy-information/

**Release gate:** no public privacy notice until the operator identity/address, actual processing purposes and lawful bases, Netlify and Google data flows, retention criteria, transfer details (if applicable), rights/contact route, and ICO fee position have been checked and approved.
