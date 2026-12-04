# Calderform — Customer Support and Feedback Experience Specification

**Prepared:** 30 November 2026  
**Status:** Internal design specification only — not published, not a live support commitment  
**Applies to:** Calderform website and current free Job Pricing Calculator  
**Release rule:** Do not add a public contact route or publish this copy until a dedicated business support address and the privacy information are confirmed.

## 1. Decision

Calderform needs one understandable customer-support route, separate from privacy enquiries. The current website says the feedback route is still being developed; that is accurate and should remain until the route is genuinely ready.

Do not add a general-purpose website form at this stage. A form would create a new collection and retention obligation, require spam protection and operational monitoring, and potentially invite customers to submit personal or commercially sensitive information. The current calculator itself does not save or submit its inputs.

The preferred minimum viable route is a dedicated business support email address controlled by Calderform, with a clear subject and a short set of optional details. Do not use the founder's personal mailbox as the long-term public support identity unless that is a deliberate, informed decision.

## 2. Route design

### Customer-facing navigation

- Footer link: **Help & feedback**
- Separate footer link: **Privacy**
- Help & feedback opens a dedicated support email route once the address is verified.
- Privacy opens a real privacy notice and privacy contact route, not merely a mailto link.

Do not label one generic email link as both support and privacy.

### Suggested customer copy — not yet approved for publication

**Help & feedback**

> Need help using the Job Pricing Calculator, or spotted something that could be clearer? Contact Calderform using the support address below.
>
> Please do not email customer names, addresses, access codes, payment details, or other confidential information. The calculator does not need those details to help you estimate a job price.
>
> If you report a calculation issue, include the figures you entered only if you are comfortable sharing them. You can also describe the steps using fictional example figures.

**Suggested email subject:** Calderform — Calculator help or feedback

**Optional details to include:**
- What were you trying to do?
- What did you expect to happen?
- What happened instead?
- Browser and device, if relevant.
- Calculator figures, only if necessary and preferably fictional.

Do not require customers to disclose their identity, business name, customer details, or job address to send ordinary product feedback.

## 3. Minimum operational process

1. Check the mailbox on a predictable schedule on business days.
2. Categorise each message: access/use question, calculation concern, defect, accessibility issue, feature suggestion, privacy request, complaint, or unrelated/spam.
3. Acknowledge the message without promising a resolution date that cannot be met.
4. Reproduce calculation reports using fictional data and the exact reported product version/source.
5. Record only the minimum information needed to resolve the issue.
6. Remove or redact unnecessary personal or customer information from internal notes.
7. Close the loop with the sender when a fix or explanation is available.
8. Escalate privacy requests to the designated privacy contact rather than treating them as ordinary product feedback.

Do not publish a response-time promise until there is a reliable process to meet it.

## 4. Privacy and data-minimisation controls

Before launch, document:
- The data controller's correct identity and contact details.
- Which mailbox provider processes incoming messages.
- Who can access the mailbox.
- What personal information may be received incidentally.
- The purpose and lawful basis for handling support messages.
- A proportionate retention and deletion schedule.
- How access, erasure and other rights requests are recognised and handled.
- Any processors and relevant privacy information.

Do not claim that support emails are anonymous or that messages are never retained. Email is not an anonymous channel.

Do not invite screenshots by default. Screenshots can expose names, addresses, notifications, account details and other sensitive information.

## 5. Calculator-specific support playbook

For calculation concerns, request a reproducible example with fictional values:
- Working hours
- Hourly allowance
- Other job costs
- Target margin
- Contingency percentage
- Proposed quote, if quote comparison is involved

Expected calculation model:
- Labour allowance is rounded up to the nearest penny.
- Estimated cost is labour plus other entered costs plus the reserve.
- Selling price is rounded up to the minimum penny amount that meets the target margin on selling price.
- Surplus is shown before overheads, tax and other unentered costs.

Never describe the Calculator's surplus as net profit or take-home pay. It does not calculate VAT or tax.

## 6. Release checklist

- [ ] Dedicated business support address created and tested by the owner.
- [ ] Mailbox access and recovery arrangements checked.
- [ ] Privacy notice accurately describes support-email processing.
- [ ] Privacy contact route is separate and functional.
- [ ] Public copy reviewed against actual support operations.
- [ ] Internal issue log has a minimal-data policy and access restrictions.
- [ ] A test message has been received and handled end-to-end.
- [ ] No unapproved form, analytics, tracking or third-party data collection added.
- [ ] User explicitly approves publication of the support route.

## 7. Explicit non-actions

No mailbox has been created or connected. No email has been sent. No customer data has been collected. No public website, privacy policy, Payhip listing or production setting has been changed. This document is internal preparation only.
