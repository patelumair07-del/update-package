# Calderform privacy notice — working draft (NOT FOR PUBLICATION)

**Status:** Internal draft only. Do not publish or link from the live website until every `[CONFIRM]` item is resolved and the controller identity is approved.
**Prepared:** 26 November 2026
**Website:** https://update-package.netlify.app/
**Business:** Calderform (sole-trader business)

> This is a practical drafting aid, not legal advice. It deliberately contains unresolved items rather than inventing facts.

## 1. Who is responsible for your information?

**[CONFIRM AND APPROVE BEFORE PUBLICATION]** Calderform is a trading name operated by **[SOLE TRADER'S FULL LEGAL NAME]**, a sole trader in the United Kingdom. The data controller is the sole trader operating Calderform.

Privacy contact: **patel.umair07@gmail.com**.

A trading name is not a separate legal person. The controller's identity must be stated accurately. Do not publish this notice with the placeholder still present. No home address or personal name is to be published without the proprietor's explicit approval.

**Public-register and address planning:** The ICO states that its fee-payer register publishes the controller's name and address, plus any other trading names. It also says sole traders and small organisations can provide a PO Box or alternative address instead of a domestic address if they do not want their home address published. An alternative address can therefore protect the home address, but it does not remove the need to identify the controller accurately. Confirm the correct controller name and a suitable business correspondence address before registration or publication. Sources: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/information-we-will-collect-and-publish/ and https://ico.org.uk/global/privacy-notice/pay-a-data-protection-fee/.

**DPO assessment (internal):** Based on the current small sole-trader scope, ordinary website analytics and absence of large-scale special-category processing, Calderform appears unlikely to meet the mandatory UK GDPR DPO appointment criteria. This is a provisional assessment, not a formal legal determination. Record the assessment internally and revisit if the scale or nature of monitoring or data processing changes. Do not publish DPO details unless a DPO is actually appointed or the law requires one. ICO guidance: https://ico.org.uk/for-organisations/advice-for-small-organisations/getting-started-with-gdpr/data-protection-advice-on-common-topics/.

## 2. What this website does and what information it handles

The public website provides a browser-based job-pricing calculator and information about Calderform and JobDesk.

- Calculator values (such as hours, hourly labour value, costs, margin and contingency) are processed in the visitor's browser. The calculator code does not submit those values to Calderform or save them as website records.
- The site does not currently provide a contact form, account registration, checkout or feedback submission form.
- The site is hosted by Netlify. Netlify's older published Self-Serve Subscription Agreement (1 October 2025), which may still govern this account on 26 November 2026, defines Customer Content broadly as data transmitted and processed through the customer's account and says the DPA applies if applicable. The current published Netlify DPA (9 June 2026) expressly lists visitors to customer websites hosted by Netlify and IP addresses in its processing description. However, the exact agreement accepted by this account and whether that DPA applies to this Free Usage Tier account must be confirmed before publication. Netlify published an updated Self-Serve Agreement on 4 November 2026, but its changelog says the changes take effect on 4 December 2026; do not treat its revised wording as already governing this account. From 4 December, if the updated agreement applies, it expressly includes end-user request logs in Customer Content and says the DPA applies to personal data Netlify processes on the customer's behalf. The DPA's Exhibit II states that system logs are retained online for 90 days and offline for one year; confirm whether this applies to the exact visitor-request records relevant to this site. The DPA provides for the UK Extension to the EU-US Data Privacy Framework where applicable, and otherwise an IDTA for restricted UK transfers. Do not describe all processing as UK-only.
- Do not send customer records, sensitive information or payment details through the calculator; it is not designed to collect them.

## 3. Optional website analytics — Metricool

**Current proposed configuration:** Metricool Website Tracker is loaded only after a visitor affirmatively selects **Allow analytics** in the consent panel. It is not loaded for a visitor who rejects or has not yet chosen. The visitor can reopen **Cookie settings** and reject analytics later.

Metricool's published privacy policy says its Website Tracker may process:
- IP address;
- requested page URL;
- referrer information, where available; and
- browser viewport dimensions.

Metricool states that the Website Tracker does not install, read or use cookies, localStorage or sessionStorage, and does not assign persistent visitor identifiers. It states that IP addresses are processed in identifiable form for a maximum of 36 hours, after which they are deleted or irreversibly anonymised.

The tracker JavaScript currently referenced by the proposed site branch was inspected on 26 November 2026. Its visible code reads the current page URL, viewport width and height, and document referrer, then sends these values and the configured site hash to Metricool using an image request to `tracker.metricool.com/c3po.jpg`. The inspected script does not itself call cookie, localStorage or sessionStorage APIs. This is source inspection only; a live browser/network test has not yet been completed.

Metricool's current public Legal Terms (updated 3 November 2026) identify METRICOOL SOFTWARE, S.L. in Madrid as the provider and set out Website Tracker processing in section 16.2. The terms state that this processing is performed on the customer's behalf; the DPA forms part of the terms, and a signed copy can be requested from Metricool. The published subprocessor list for Website Tracker requests names Amazon Web Services EMEA, S.à r.l. in Luxembourg (hosting, storage, networking and related infrastructure) and STR Sistemas y Desarrollos en Internet, S.L. in Spain (server management and technical infrastructure). The terms say processing outside the EEA requires prior written customer approval and appropriate safeguards; the separate Cloudflare US transfer applies to a Customer-Owned Domain used for Metricool White Label/Integration, not the ordinary Website Tracker configuration described here. Obtain the signed DPA and confirm that these terms and locations apply to Calderform's actual Metricool account before activation.

**Working PECR / UK GDPR assessment — conservative position:** The tracker is a JavaScript tag that reads the current page URL, referrer and viewport dimensions. The ICO's current guidance says PECR Regulation 6 applies when scripts or tags access or store information on a user's device; the absence of cookies does not, by itself, settle the question. The Data (Use and Access) Act 2025 introduced a narrow statistical-purposes exception for analytics that is solely for aggregate statistics and service improvement, with clear information and a simple, free means to object. That exception does not cover tracking or profiling individual visitors, including tracking based on IP addresses or pages visited. Metricool's published terms say its Website Tracker processes IP address, page URL, referrer and viewport dimensions, and uses IP information to avoid counting the same visitor more than once in a reporting day. This creates a material question about whether the tracker distinguishes or tracks individual visitors for unique-visitor measurement. Until Metricool confirms the exact aggregation process and the exception is assessed against the current implementation, Calderform should **keep analytics opt-in and not rely on the statistical-purposes exception**.

**[CONFIRM BEFORE PUBLICATION]**
- Adopt and document the lawful basis for the tracker under UK GDPR. The conservative working option is valid consent, provided it is freely given, specific, informed, unambiguous, recorded and as easy to withdraw as to give. Do not switch to legitimate interests merely to avoid the PECR consent question.
- Confirm the PECR analysis against the exact tracker behaviour and current ICO guidance; obtain provider clarification if the unique-visitor/IP processing is unclear.
- Confirm the actual tracker/network behaviour matches the inspected script and Metricool's current documentation.
- Confirm Metricool's retention period for aggregated analytics and how long Calderform will retain reports in its Metricool account.
- Obtain/review the signed Metricool DPA and confirm the legal entity, subprocessors and applicable international-transfer safeguards.

## 4. Cookie and local storage choices

The proposed consent interface stores one first-party preference in browser local storage under the key `calderformAnalyticsConsent`, with the value `accepted` or `rejected`. It is used only to remember the visitor's analytics choice and to prevent the optional tracker from loading without an affirmative choice.

This preference remains until the visitor changes it or clears browser storage. If browser storage is unavailable, the proposed code fails closed and does not enable analytics.

Metricool's Website Tracker itself is documented as not using cookies, localStorage or sessionStorage. The consent preference described above is Calderform's own local storage entry, not a Metricool cookie.

Visitors can change their choice using the **Cookie settings** control. On withdrawal, the page reloads so that future page loads do not start the tracker. The implementation does not erase historical requests already received by Metricool; requests already sent cannot be recalled by the website.

**[CONFIRM]** Browser testing must establish that acceptance, rejection, withdrawal, reloads, repeat visits and blocked storage all behave as described. Inspect cookies and browser storage before and after each test.

## 5. Why we use information and our lawful bases

| Purpose | Information | Proposed basis — must be confirmed |
|---|---|---|
| Deliver and secure the website | Technical request and device information handled by Netlify | Legitimate interests in operating and securing the website, subject to confirming the actual processing and completing an assessment where required |
| Remember analytics preference | The `accepted` / `rejected` value in first-party local storage | Necessary to remember and apply the visitor's choice; confirm the applicable PECR exception and document the purpose |
| Optional traffic measurement | IP address, page URL, referrer (if available), viewport dimensions | Consent is the conservative proposed basis while the tracker is gated; confirm the UK GDPR/PECR analysis before release |

No advertising profiling, sale of visitor data, automated decisions with legal or similarly significant effects, or user account profiling is intended by this website.

## 6. Who receives information?

- **Netlify** provides website hosting and may process hosted-site visitor request data. Confirm which Self-Serve Agreement and DPA govern the account before stating its precise processor role, subprocessor arrangements or transfer safeguards.
- **Metricool Software, S.L.** receives Website Tracker data only if the visitor opts in and the tracker is enabled. Its published Website Tracker subprocessors are AWS EMEA in Luxembourg and STR Sistemas y Desarrollos en Internet, S.L. in Spain, subject to confirmation against the signed DPA.
- Information may also be disclosed where required by law or to protect the website, business or individuals.

**[CONFIRM]** Check the actual Netlify service agreement/DPA and Metricool DPA, including subprocessors and any international transfers. Do not make a blanket statement that all data remains in the UK or EEA.

## 7. How long information is kept

- Calculator inputs: not transmitted to Calderform and not stored by the website calculator.
- Analytics preference: until changed or cleared by the visitor.
- Metricool identifiable IP address: Metricool states a maximum of 36 hours before deletion or irreversible anonymisation.
- Aggregated Metricool reports: **[CONFIRM retention period and account deletion policy]**.
- Netlify system logs: the current DPA's Exhibit II states 90 days online and one year offline. **[CONFIRM whether the exact visitor-request data for this site is covered by this retention and whether the current account terms apply.]**

## 8. Your data protection rights

Depending on the circumstances and applicable law, you may have rights to request access to, correction of or deletion of your personal information, restriction of processing, objection to processing, and data portability. Where processing relies on consent, you can withdraw consent at any time; withdrawal does not make earlier processing unlawful.

To make a request, contact **patel.umair07@gmail.com**. We may need to verify your identity before acting.

You can also complain to the UK Information Commissioner's Office (ICO): https://ico.org.uk/make-a-complaint/

## 9. Security

Reasonable technical and organisational measures will be used to protect information processed for Calderform. No internet transmission or storage system can be guaranteed completely secure.

## 10. Changes

This notice will be reviewed when the website, analytics configuration, providers or data practices change. Material changes will be brought to visitors' attention before new processing begins where required.

---

# Internal release checklist — do not publish until complete

- [ ] Confirm and approve the proprietor/controller name to be displayed publicly.
- [ ] Confirm a suitable public contact route and whether a postal address is needed.
- [ ] Retain the provisional DPO assessment; reassess if processing scale or nature changes.
- [ ] Complete a data map for Netlify, Metricool and any future services.
- [ ] Confirm which Netlify Self-Serve Agreement currently governs the account (the 2026 update is stated to take effect on 4 December 2026); confirm whether the 9 June 2026 DPA applies to this Free Usage Tier account, then check subprocessors, UK transfer mechanisms and whether stated system-log retention applies to this site's visitor request logs.
- [ ] Request and review a signed copy of Metricool's DPA; confirm the published Website Tracker subprocessors, transfer safeguards, 36-hour identifiable-IP limit, aggregated analytics retention and controller/processor roles.
- [ ] Decide and document the lawful basis for Metricool analytics; complete a legitimate interests assessment if that basis is selected.
- [ ] Assess the exact tracker against the ICO's current PECR storage/access technology guidance.
- [ ] Test the actual website in a real browser with DevTools Network and Application/Storage panels:
  - [ ] First visit: no request to `tracker.metricool.com` before opt-in.
  - [ ] Reject: no tracker request on the current or subsequent visit.
  - [ ] Accept: tracker script and image request occur only after the affirmative choice.
  - [ ] Inspect all cookies, local storage, session storage and IndexedDB before/after.
  - [ ] Withdraw via Cookie settings: future requests stop after reload.
  - [ ] Repeat visits preserve the selected preference.
  - [ ] Storage blocked: analytics remains off.
  - [ ] Verify mobile and desktop.
- [ ] Add a visible Privacy notice link and keep Cookie settings available.
- [ ] Confirm the published wording accurately describes the final deployed code.
- [ ] Re-run accessibility and regression checks after any changes.
- [ ] Obtain appropriate legal review if uncertain about PECR/UK GDPR interpretation.

## Implementation QA checkpoint — 26 November 2026

The private consent-gate branch received a further hardening change for browser-storage failures:
- Removed a direct window.localStorage property check that could throw in restricted browsers; the guarded read helper is now the single path for checking the saved choice.
- Added an in-memory withdrawal guard so a failed attempt to save a changed choice prevents a pending tracker script from making its initial tracking call.
- Updated failure messaging so it does not falsely claim that no request could already have been sent during a visit where analytics had previously been enabled.

A local Node-based mocked-DOM test harness passed 10 state-flow and accessibility checks: first visit, saved rejection, saved acceptance, accepted tracker invocation, blocked-storage opt-in failure, reopening settings moves focus to the first choice, successful withdrawal/reload returns focus to Cookie settings, acceptance returns focus to Cookie settings, failed withdrawal while tracker load is pending, and a throwing storage getter. This is **not** a real-browser test and does not verify actual network requests, cookies, storage panels, mobile behaviour, or Metricool's live runtime. Those checks remain outstanding. The public main branch was confirmed unchanged; the consent work remains isolated on its private feature branch and is not deployed.

## Source references reviewed on 26 November 2026

- ICO, What are storage and access technologies?: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-storage-and-access-technologies/
- ICO, What are the PECR rules?: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-pecr-rules
- ICO, What are storage and access technologies? (scripts and tags): https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-storage-and-access-technologies/
- ICO, What are the exceptions? (statistical purposes exception): https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/
- ICO, Legitimate interests (updated 23 March 2026): https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/legitimate-interests
- ICO, Right to be informed: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- ICO, Data protection advice for small organisations (DPO criteria): https://ico.org.uk/for-organisations/advice-for-small-organisations/getting-started-with-gdpr/data-protection-advice-on-common-topics/
- Metricool, Privacy Policy (updated 3 November 2026): https://metricool.com/privacy-policy/
- Metricool, Legal Terms & Conditions (updated 3 November 2026), section 16.2: https://metricool.com/legal-terms/
- Netlify, Self-Serve Subscription Agreement (1 October 2025): https://www.netlify.com/pdf/self-serve-subscription-agreement.pdf
- Netlify, November 4, 2026 terms update notice (effective December 4, 2026): https://www.netlify.com/changelog/updates-to-our-terms-and-privacy-statement/
- Netlify, Self-Serve Subscription Agreement (updated 4 November 2026): https://www.netlify.com/pdf/self-serve-subscription-agreement.pdf
- Metricool, Website Tracker help article: https://help.metricool.com/why-dont-the-numbers-match-between-metricool-and-google-analytics-d89hl
- Netlify, Privacy Statement (updated 4 November 2026): https://www.netlify.com/privacy/
- Netlify, Data Processing Agreement: https://www.netlify.com/pdf/netlify-dpa.pdf


## Internal provider update — 27 November 2026 (not public notice text)

Metricool Legal supplied the English Website Tracker DPA PDF on 26 November 2026 and confirmed in writing that the signed DPA is available to Free Plan customers. The signed process is not completed. Do not describe Calderform as having an executed DPA until it has been reviewed, approved and signed by the authorised controller.

Metricool confirmed for standard Website Tracker:
- Data: IP address, requested URL/page, referrer where present, and viewport dimensions.
- Purpose: audience measurement service only; Metricool says it does not use the data for its own purposes.
- Identifiable IP: maximum 36 hours, then deleted or irreversibly anonymised.
- No cookies, localStorage, sessionStorage or persistent visitor identifiers.
- Standard Tracker subprocessors: AWS EMEA SARL and STR Sistemas y Desarrollos en Internet, S.L.
- Cloudflare is only relevant to Customer-Owned Domain White Label/Integration configurations, not standard Website Tracker.

The DPA requires the controller to determine the legal basis, provide required information before use, and prevent identifying/special-category/criminal-conviction data from appearing in URLs or query parameters. It also sets out processor assistance, breach notification, audit and subprocessor-change provisions.

**Implementation decision remains unchanged:** do not enable the tracker until the PECR/UK GDPR analysis is complete, the privacy notice is accurate and approved, URL hygiene is checked, and real browser/network behaviour is verified. The DPA alone does not determine whether consent is required. Keep the existing conservative opt-in design as the working approach.

Netlify support has not confirmed account-specific DPA coverage. Support stated its Trust Center compliance documents must be requested from a company email address; the request from the current personal email was not actioned. No paid email/domain service has been created and no additional identity details have been shared.
