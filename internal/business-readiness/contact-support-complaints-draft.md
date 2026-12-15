# Calderform contact, support and complaints — internal draft

**Status: INTERNAL OPERATING PROCEDURE — NOT YET PUBLISHED.**

## Current public route

The website candidate in PR #25 now uses `calderform.digital@gmail.com` as the single contact route for general enquiries, support, calculator feedback, privacy questions and complaints. This is a draft-branch change only; it has not been merged or published. The owner confirms they can access the mailbox and see incoming messages. A regular checking routine and service-level commitment have not been agreed; do not imply continuous monitoring or promise a response time.

Do not add a form: the repository's operating instructions explicitly say not to add forms or data collection without an explicit request.

## Proposed public contact wording

The selected mailbox is `calderform.digital@gmail.com`. Access is owner-confirmed. Before publication, agree who will check it and how often; do not promise a response time until that routine is in place. Use this single route for:
- calculator support and accessibility issues;
- general product questions;
- privacy requests;
- complaints about the website or a product.

Suggested label: “Contact Calderform”. Do not promise a response time until someone is committed to monitoring the inbox.

## Suggested complaint-handling procedure

1. **Log the complaint securely.** Record the date, contact route, issue category, relevant product/version and the minimum information needed to investigate. Do not request passwords, payment-card details or unnecessary sensitive information.
2. **Acknowledge receipt.** Proposed target: within 5 working days. This is a proposed service target, not a current promise.
3. **Investigate.** Reproduce technical issues where possible, check whether calculator outputs or website content are affected, and keep a short record of findings.
4. **Respond clearly.** Explain the outcome, any correction or workaround, and any next step. If more time is needed, tell the complainant why and when they can expect an update.
5. **Escalate serious issues.** Security incidents, suspected personal-data breaches, threats to safety, or legal complaints should be escalated promptly to the operator and handled under an appropriate incident process.
6. **Close and retain proportionately.** Record the outcome and delete complaint records when the approved retention period expires, unless a legal obligation or dispute requires longer retention.

## Proposed response standards to approve

- Routine support acknowledgement: 5 working days.
- Substantive update: within 10 working days where reasonably possible.
- Complex complaint: provide a progress update at least every 10 working days until resolved.

These are suggested operating targets only. Do not publish them until staffing and monitoring make them realistic.

## Before this can go live

- [x] Owner-confirmed mailbox access and visibility of incoming messages.
- [ ] Agree and document a realistic mailbox-checking routine.
- [ ] Confirm who is responsible for handling complaints and privacy requests.
- [ ] Approve realistic response targets.
- [ ] Decide what records are kept and for how long.
- [ ] Prepare a basic security/privacy incident escalation procedure.
- [ ] Add the legal operator identity and geographical contact address to public legal information.
- [ ] Test the mailto links on desktop and mobile.
- [ ] Update the homepage FAQ so it no longer says the feedback route is still being developed once the route is operational.


## Operational triage sheet — internal use only

Use this sequence when the owner chooses to review the mailbox. It does not create a response-time promise or imply that the mailbox is monitored continuously.

### 1. Classify before replying

| Category | Examples | First action |
|---|---|---|
| Product fault | Incorrect calculator result, broken control, page unavailable | Reproduce using fictional/test values; record browser, device, page version and steps |
| Accessibility barrier | Keyboard trap, unreadable control, layout/zoom issue | Record the affected task and assistive technology details only if volunteered; do not ask for medical information |
| Privacy request | Access, correction, deletion, objection or other data-rights request | Restrict access to the message; identify what data and systems are actually involved; verify identity proportionately before disclosing or changing personal data |
| Complaint | Misleading wording, poor experience, unresolved fault | Preserve the original message; record issue, evidence, decision and remedy considered |
| Security/data incident | Suspected unauthorised access, exposed information, lost records | Stop routine handling; preserve relevant evidence; restrict access where safe; assess promptly under the incident procedure and seek specialist advice where needed |
| Commercial enquiry | Price, paid feature, availability | Do not imply a product, price or launch date exists unless approved |
| Other | General question or unrelated message | Reply only if relevant and within Calderform's capability; avoid collecting extra information |

### 2. Minimum internal record

For each item that needs follow-up, record only:
- Internal reference (for example, CF-2026-001)
- Date received and date reviewed
- Category and product/version
- Priority: routine / time-sensitive / potential incident
- Short factual summary without unnecessary personal details
- Next action, owner and current status
- Date of final response and closure reason

Keep the original email in the restricted mailbox. Do not paste full message threads, customer records, passwords, payment details or identity documents into the general ledger, GitHub issues or public repositories. The register should not become a second copy of the inbox.

### 3. Reproduction and response discipline

- Reproduce faults with fictional inputs wherever possible. Do not ask a customer to send real customer records when a description or redacted screenshot is sufficient.
- Separate confirmed facts from the sender's account and from internal hypotheses.
- Do not claim a fix is complete until the relevant behaviour has been retested.
- If the fault cannot be reproduced, say so plainly and state what additional non-sensitive detail would help.
- Do not promise compensation, refunds, legal outcomes or delivery dates before checking the actual circumstances and applicable rights.
- If an issue affects the accuracy of a public calculator result, assess whether the calculator should be temporarily withdrawn or accompanied by a warning. Record the decision and reason.
- Close only when the response/action is recorded and any promised follow-up is completed.

### 4. Safe first-response structure

A first reply should contain:
1. Confirmation that the message was received (only after it has actually been reviewed).
2. A short restatement of the issue to check understanding.
3. The next step being taken, without promising an unapproved deadline.
4. A request for only the minimum additional information needed.
5. A warning not to send passwords, payment-card details or unredacted customer records.

Do not use an automatic acknowledgement unless a real system is configured and tested. Do not say that a case is being monitored if nobody has accepted responsibility for doing so.

### 5. Incident escalation boundary

A suspected personal-data breach or security incident is not an ordinary support ticket. Preserve evidence, limit further exposure where safe, document when the issue was discovered, what information/systems may be affected and what containment has occurred. Assess whether notification to the ICO or affected individuals is legally required within the applicable timeframe; do not assume every incident is reportable or that none is. Seek qualified advice if the assessment is uncertain. Do not publish technical details that could increase exposure.

### 6. Decisions still requiring owner approval

- Mailbox review frequency and named responsibility.
- Whether any acknowledgement or response target will be adopted.
- Approved complaint/remedy and refund policy if paid products are later introduced.
- Retention period for support and complaint records, with legal requirements checked.
- Incident escalation contact and specialist support route.

Until these are decided, the public wording must remain limited to the working email address and must not promise monitoring or response times.


## 7. Mailbox security and review controls — internal checklist

Before treating the mailbox as an operational support channel, the owner should verify and record the following in the account itself. These are checks to perform, not claims that the settings are already enabled:

- [ ] Enable and test multi-factor authentication using a method the owner can reliably access.
- [ ] Review recovery email/phone details and ensure they are controlled by the owner; store recovery codes securely outside the mailbox.
- [ ] Review signed-in devices/sessions and revoke anything unrecognised or no longer needed.
- [ ] Review forwarding rules, filters, delegated access, connected apps and app passwords; remove anything unrecognised or unnecessary.
- [ ] Use a unique password stored in a password manager; never put credentials or recovery codes in GitHub, the business ledger or support case notes.
- [ ] Restrict access to the mailbox and any case register to the operator; do not forward customer messages to personal or shared accounts without a defined need and appropriate safeguards.
- [ ] Choose a realistic manual review cadence and record who is responsible. Until this is done, do not describe the mailbox as monitored or promise a response window.

## 8. Suspected support-mailbox compromise — operator response

This procedure applies if the owner sees an unfamiliar sign-in, unexpected password/MFA or recovery change, suspicious forwarding/filter/delegation, messages sent without permission, loss of account access, or another credible sign that the support mailbox may be controlled by someone else. Treat it as an urgent security incident. Do not assume that a suspicious message alone proves account takeover.

1. **Use a trusted device and connection.** Do not follow sign-in or recovery links in an unexpected email or message. Open the provider's account-security page directly using a known address.
2. **Regain and secure control.** If access remains available, change the account password to a unique password not used elsewhere. Review and correct recovery email/phone details, re-check multi-factor authentication and replace exposed recovery codes. If locked out, use the provider's official account-recovery process from a familiar device/location.
3. **Revoke unauthorised access.** Review active sessions/devices and sign out anything unrecognised. Review third-party account access, app passwords, delegated access, forwarding addresses, filters and mail rules. Remove unauthorised or unnecessary entries. Check whether an attacker changed recovery or security settings.
4. **Check mailbox activity.** Review recent security events and sent, draft, archive, spam and trash folders for unauthorised activity. Look for messages or attachments sent to customers, password-reset messages, altered support replies, and rules that hide or redirect incoming mail. Preserve relevant evidence before deleting suspicious items where it is safe to do so.
5. **Contain business impact.** If control cannot be restored promptly, stop relying on the mailbox for sensitive support or privacy requests. Do not send customer records, credentials or backup files while its integrity is uncertain. Use a separately verified channel only if one already exists; do not invent a replacement address.
6. **Assess data exposure.** Establish what messages, attachments and personal data may have been accessible, whether messages were read/exported/forwarded/deleted, the earliest plausible access and when the owner became aware. Record known facts separately from assumptions. Consider whether customers or requesters need a safe warning about suspicious messages; do not send a notice until its accuracy and channel are checked.
7. **Start the personal-data breach assessment.** If personal data may have been accessed, disclosed, altered, lost or destroyed, follow the incident decision clock below immediately. Record the awareness time, risk assessment, containment, notification decision and reasons. Do not wait for complete forensic certainty before escalating.
8. **Verify recovery.** After securing the account, re-check sessions, recovery methods, MFA, forwarding, filters, delegated access and connected apps. Send a test message from an independent account and confirm it arrives in the inbox and is not redirected. Record the checks and date.
9. **Close only with evidence.** Record the incident timeline, actions, remaining uncertainty and any follow-up. If the provider cannot confirm account integrity or the scope is unclear, seek appropriate technical or legal support.

Do not publish technical incident details, copy customer messages into GitHub, or store passwords/recovery codes in the incident record. No account inspection or security-setting change is claimed by this procedure; the owner must perform these checks in the provider account.

Provider guidance: [Google — Secure a hacked or compromised Google Account](https://support.google.com/accounts/answer/6294825). For personal-data impact, use the ICO breach guidance linked in the following section.

## 9. Personal-data incident decision clock and records

Treat any suspected loss, unauthorised disclosure, alteration, destruction or unauthorised access involving personal data as an urgent escalation, not an ordinary support case. Record when the operator first became aware, preserve relevant evidence, contain exposure where safe, and assess promptly whether a personal-data breach has occurred and the likely risk to individuals.

If a breach is notifiable to the ICO, the controller must report it without undue delay and, where feasible, within 72 hours of becoming aware. If the breach is unlikely to result in a risk to individuals' rights and freedoms, the ICO notification duty does not apply; that conclusion must be reasoned and documented. A high-risk breach may also require communication to affected individuals without undue delay. Record all personal-data breaches, including those not reported to the ICO, with facts, effects, risk assessment, decision and remedial action. Do not wait for a complete forensic investigation before escalating or assessing the reporting deadline; further information may be supplied in phases.

This is an escalation aid, not a substitute for a case-specific legal assessment. If the incident's scope, risk or reporting duty is uncertain, seek qualified advice promptly.

Sources checked 14 December 2026:
- ICO, [Personal data breaches: a guide](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/)
- Data Protection Act 2018, [section 67](https://www.legislation.gov.uk/ukpga/2018/12/2026-09-30/data.html)

## 10. Retention decision — deliberately not invented

No fixed support/complaint retention period is approved yet. Do not keep all correspondence indefinitely, but do not delete evidence needed for an active complaint, legal claim, security investigation or data-rights request. The owner must set a justified period by record category, document the purpose and review point, and securely delete or anonymise records when no longer needed, subject to applicable legal holds and obligations. Until a schedule is approved, minimise case-register content and review open/closed records regularly rather than copying full emails into another system.

The ICO says the UK GDPR does not prescribe one universal retention period; the controller must justify retention against purpose and regularly review whether the data is still needed. Source: [ICO storage limitation guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/storage-limitation/).
