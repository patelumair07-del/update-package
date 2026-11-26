# Calderform — Metricool Website Tracker Legitimate Interests Assessment

**Status:** Draft assessment; founder approved the proposed lawful-basis approach in chat on 26 November 2026. This is an operational record, not legal advice or a guarantee of compliance. Do not activate the tracker until the open items below are resolved.

## 1. Processing covered

Metricool's JavaScript Website Tracker on https://update-package.netlify.app/ only. This assessment does not cover social-media analytics, advertising pixels, customer records, or any other tracking tools.

## 2. Parties and roles

- **Proposed controller:** the sole trader operating under the Calderform trading name. The proprietor's legal identity has not yet been approved for public disclosure and must be resolved before activation.
- **Processor:** METRICOOL SOFTWARE, S.L. Metricool's published terms/privacy materials describe it as processing website visitor data on the customer's behalf when its Website Tracker is used.
- **Contact:** patelumair07@gmail.com (approved by the founder for publication as Calderform's privacy contact).

## 3. Purpose test

**Specific legitimate interest:** understand aggregate visits and page usage on Calderform's public website so the founder can improve site content, navigation and the public JobDesk demonstration, and assess whether the site is reaching its intended audience.

This is a limited commercial and service-improvement interest. It is not a purpose of identifying individual visitors, behavioural advertising, cross-site profiling, selling data, or making decisions about visitors.

## 4. Data and operation

Metricool's current published privacy materials list the Website Tracker data as:
- visitor IP address;
- requested URL/page;
- referrer information, where available;
- browser window/viewport dimensions.

Metricool states that country and viewed page can be detected through the IP address. Its Website Tracker does not install, read or use cookies, localStorage or sessionStorage, and does not assign persistent visitor identifiers. Metricool states that IP addresses are processed in identifiable form for a maximum of 36 hours and are then deleted or irreversibly anonymised.

The Calderform implementation is a page-view tracking tag only. It does not intentionally send calculator field values or customer/job data to Metricool. The public calculator operates in the browser and does not submit its values to the site.

**Retention limitation:** the published materials reviewed specify the 36-hour limit for identifiable IP addresses but do not state a single fixed retention period for all resulting analytics history. Metricool's help documentation says removing the tag stops new collection but does not itself delete historical website data. This must be clarified against the applicable DPA/account settings before relying on any deletion or retention claim.

## 5. Necessity test

Page-level traffic information is useful for understanding whether the public pages are visited and which sections receive attention. Metricool's tracker provides that limited measurement without cookies, browser storage or persistent visitor IDs.

The necessity case is modest, not absolute. Reassess if a less intrusive, reasonably available alternative can provide the same useful information. Do not enable additional Metricool features, advertising integrations, heatmaps, session replay, or other tracking under this assessment.

## 6. Balancing test

**Visitor interests and expectations**
- A visitor may reasonably expect a public business website to measure aggregate traffic, but may not expect their IP address and page/referrer data to be sent to a named third-party analytics provider unless told.
- An IP address is personal data and may reveal approximate location. A referrer can reveal the previous page. Viewport dimensions are comparatively low sensitivity.
- The site is a public pre-launch software/business site, not a health, financial, children-focused or other sensitive service. The tracker is not intended to collect special-category data.
- The site does not use the tracker for advertising, cross-site profiling, or individual-level decisions.

**Safeguards**
1. Give clear notice before collection, naming Metricool and explaining the data, purpose and lawful basis.
2. Use only the supplied page-view tag; do not enable additional tracking features.
3. Rely on Metricool's stated absence of cookies, localStorage, sessionStorage and persistent visitor identifiers.
4. Rely on Metricool's stated maximum 36-hour identifiable-IP period, while not implying that all analytics history is deleted after 36 hours.
5. Provide a working privacy contact and a clear route to object.
6. Review the tracker and this assessment after 90 days, and sooner if the service, data categories, retention or purposes change.
7. Remove the tag if the assessment no longer supports the processing.

**Provisional conclusion:** the limited processing may be proportionate for the specific site-improvement purpose, given the restricted data, lack of persistent identifiers, short identifiable-IP period and transparent notice. This is a provisional pass only. The founder must resolve the controller-identity disclosure, confirm the applicable territorial regime, and review the current Metricool DPA/subprocessor and retention information before the tracker is activated. If these conditions cannot be met, do not activate the tag.

## 7. Rights and objections

Visitors can contact Calderform at patelumair07@gmail.com to ask questions or object to analytics processing. An objection must be assessed promptly. Because the tracker does not assign persistent visitor IDs, it may not be possible to isolate an individual retrospectively in historic aggregate reports. If a valid objection cannot be honoured through a reliable individual exclusion, disable the tracker rather than claim an unsupported opt-out mechanism.

## 8. Controller-identity clarification research (26 November 2026)

The official ICO material reviewed gives a useful but not completely conclusive distinction:

- The ICO's small-organisation transparency checklist expressly applies to sole traders and says a privacy notice must include the **name and contact details for the business**. It does not expressly say in that checklist that a sole trader must publish their full personal legal name: https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/are-you-transparent-about-how-you-use-peoples-data/
- UK GDPR Article 13 requires the **identity and contact details of the controller** when personal data is collected: https://www.legislation.gov.uk/eur/2016/679/body/2025-08-20?view=extent
- The ICO confirms that an individual sole trader can be a data controller: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/controllers-and-processors/controllers-and-processors/what-are-controllers-and-processors/
- Separately, the ICO's data-protection-fee registration process asks for a sole trader's full name, treats trading names as an additional field, and says controller details are published on its register: https://ico.org.uk/for-organisations/data-protection-fee/register/new-registration/

**Assessment:** these sources do not conclusively answer whether a public website privacy notice can identify this controller as “Calderform (sole trader)” with the approved business contact email, without publishing the proprietor's full legal name. The ICO checklist supports naming the business; Article 13 requires identification of the actual controller; the fee-register process is a separate transparency mechanism and should not automatically be treated as the rule for website privacy notices.

Do not describe the trading-name-only approach as legally confirmed. If the founder wants to keep their personal name private, seek clarification from the ICO's small-organisation advice service before activating the tracker, or leave tracking disabled. Do not publish a home address as a workaround.

## 9. Open items before activation

- [ ] Resolve the controller-identity question: either obtain ICO clarification that “Calderform (sole trader)” plus the approved contact email is an adequate privacy-notice identity, or obtain the founder's explicit permission to publish the exact legal name.
- [ ] Confirm whether UK GDPR alone applies or whether EU GDPR obligations also apply based on the controller's establishment and targeting.
- [ ] Review the current Metricool DPA, subprocessor list, international-transfer terms and retention for aggregate analytics; request a signed DPA if appropriate.
- [ ] Check whether Calderform must pay the ICO data protection fee or qualifies for an exemption.

**Fee-exemption research (26 November 2026):** the ICO self-assessment lists advertising, marketing and public relations for your own business, and accounts/records for your own business, among the exempt purposes. It says the exemption applies only where personal information is used or stored solely for the listed purposes; use for any other purpose means answering “no” to that question. Calderform's aggregate website measurement may be related to its own marketing, but this has not been confirmed by the ICO and the founder's other business processing must be considered. Complete the official self-assessment rather than assuming exemption: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/shared/questions/q12/
- [ ] Confirm the privacy notice is live and the tag is installed exactly once.
- [ ] After installation, complete Metricool's Verify connection flow and exclude the founder's own visits where possible.

## 10. Review record

- Assessment prepared: 26 November 2026.
- Founder approval: approved the proposed use of legitimate interests for aggregate website traffic measurement on 26 November 2026.
- Next review: 26 February 2027, or earlier on a material change.
- Reference guidance: ICO, *Legitimate interests* — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/legitimate-interests/
- Metricool tracker guidance: https://help.metricool.com/how-to-connect-your-website-or-blog-to-metricool-ejuy1
- Metricool privacy policy: https://metricool.com/privacy-policy/
- Metricool legal terms: https://metricool.com/legal-terms/
