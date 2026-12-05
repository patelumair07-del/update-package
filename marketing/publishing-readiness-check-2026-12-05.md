# Calderform — Social publishing readiness check

**Checked:** 5 December 2026  
**Scope:** Organic campaign publication gate only  
**Status:** HOLD — content production may continue; public posting is blocked by destination/account readiness.

## What is ready

- The internal 14-day content production pack exists at `marketing/first-14-day-content-production-pack-v0.1.md`.
- The first hero creative is generated in Canva: [Calderform Job Pricing Hero Post](https://www.canva.com/d/V6uOR__ZnRsSgd1).
- The five-check educational carousel is in Canva generation; do not treat it as ready until Canva reports completion and its pages have been inspected.
- Campaign copy is limited to practical job-pricing education. No guaranteed profit, earnings, tax, VAT or market-rate claims are authorised.

## Verified website candidate findings

Reviewed `multipage/index.html` and `multipage/calculator.html` on branch `calderform/multipage-clean-main-2026-12-01`.

- Both pages set `robots` to `noindex,nofollow`.
- The homepage describes itself as a pre-launch website draft and labels the calculator and other resources as candidates.
- The homepage states that no paid products are currently available and that JobDesk remains in private testing.
- The calculator page labels itself a “Pre-launch preview”.
- The calculator describes estimates based on user-entered time, labour allowance, other job costs/overhead allowance, target margin and reserve.
- The calculator says entries are processed in the browser and are not sent; optional saved setups are stored in the browser only.
- The calculator explicitly does not determine VAT or tax obligations and explains that estimated surplus is not net profit or take-home pay.
- The candidate homepage's canonical URL is `https://calderform.netlify.app/`, but the candidate branch is not evidence that this URL currently serves these files.

## Publication blockers

1. **No verified public landing destination.** The candidate pages are noindex/pre-launch and the branch has not been verified as the live site. Do not send social traffic to a protected preview or assume the canonical URL is live.
2. **No Calderform social publishing identity is connected.** Metricool currently exposes one brand labelled `um41r_p4t3l_213`, with personal-profile connections for Facebook, Instagram, LinkedIn, TikTok and YouTube. Do not publish Calderform content to those personal destinations.
3. **Alternative scheduler unavailable.** Ahrefs social channel access returned “Insufficient plan”. Do not retry it as a publishing route.
4. **Public policy/contact review remains outstanding.** Candidate footer labels Privacy, Terms and Refunds as drafts; public contact route and seller identity require final review before launch.

## Operating decision

- Continue creating and checking organic assets and platform-specific captions.
- Do not publish or schedule until a real Calderform business account and a verified public calculator URL are available.
- No paid ads, spend, DMs, customer outreach, research recruitment or prospect contact.
- Do not release or promote JobDesk as available to buy.
- User has authorised autonomous social posting without individual post-by-post approval; that authorisation does not make personal accounts or an unverified website acceptable destinations.

## Next verification

Re-check the live public domain against the candidate branch after the website release is separately cleared. Confirm the calculator route works on mobile and desktop, and verify the social scheduler is connected to Calderform-owned business accounts before scheduling the first post.

## Live public-site verification update — 5 December 2026

A live fetch of `https://calderform.netlify.app/` succeeded and returned the current single-page Calderform homepage with the Job Pricing Calculator embedded on the same page.

- The public homepage labels the calculator “Available now · Free” / “Public beta”.
- The page describes browser-only calculation and says entered figures are not saved or sent.
- The calculator section is reachable at `https://calderform.netlify.app/#calculator`.
- The standalone route `https://calderform.netlify.app/calculator.html` returns HTTP 404. Do not use that URL.
- The homepage's canonical and Open Graph URL metadata incorrectly point to `https://update-package.netlify.app/`.
- The public page has no visible Privacy / Terms / Refunds pages in its footer; it includes a privacy-contact mailto route. The FAQ says feedback route is still being developed.

### Corrective code change opened

Draft PR #21 updates only the canonical and Open Graph URL values to the public Calderform domain:
https://github.com/patelumair07-del/update-package/pull/21

The PR is not merged or deployed. No production settings or deployments were changed.

### Revised traffic decision

The homepage and embedded calculator are publicly reachable, so the verified campaign destination is `https://calderform.netlify.app/#calculator` — not `/calculator.html`. Before publishing, correct the canonical metadata and finish a live interactive browser smoke test. The browser automation test could not start because its connected wallet balance is negative; this was not retried.

### Static calculation cross-check

The public `main` branch source contains the calculator logic. Independently applying its rounding formula to the values 3 hours, £18/hour, £12 other costs, 25% target margin and 10% reserve gives:
- Labour allowance: £54.00
- Base entered cost: £66.00
- Reserve: £6.60
- Estimated cost including reserve: £72.60
- Suggested selling price at 25% margin: £96.80

This is a source-level arithmetic cross-check, not a live browser interaction test. The interactive browser smoke test remains unverified because the connected automation wallet could not start a run.

### Metricool publishing connection re-check

Metricool's available scheduler supports publishing/scheduling to Facebook, Instagram, LinkedIn, Pinterest, YouTube, TikTok, X, Bluesky, Threads and Google Business Profile. However, the only connected brand currently returned is `um41r_p4t3l_213`, with the personal account's Facebook, Instagram, LinkedIn, TikTok and YouTube identities. Its timezone is Europe/London. Do not use this brand for Calderform content. No Calderform-owned business brand is connected yet.


## Additional preparation — 5 December 2026, evening

The owner has asked for continued preparation while they decide whether to begin posting today, tomorrow or later. This is a hold on publication timing, not a cancellation of the campaign.

- Added `marketing/social-comment-community-response-playbook-v0.1.md` to the campaign branch. It provides approved replies for common pricing questions, tax/VAT boundaries, calculator support issues, privacy concerns and moderation escalation.
- Started a three-frame Instagram Story design in Canva. It is still generating in Canva's design workflow; it must be checked for exactly three separate pages and legible mobile-safe text before it is called ready.
- Re-checked Metricool. The only returned brand remains `um41r_p4t3l_213`, owned by the user's personal profile. No Calderform business brand is connected. No post has been scheduled or published.
- The campaign remains organic-only. No DMs, outreach, customer recruitment, paid ads or spending.
- The owner has explicitly said they will decide when to post. Do not infer a date or schedule posts in advance.


### Copy accuracy review — 5 December 2026, evening

A review of the seven-post production pack found references to supporting worksheets/checklists that have not been verified as publicly available products. Those CTAs have been replaced with the verified free Job Pricing Calculator CTA, or removed where no CTA is needed. The campaign must not imply that an unbuilt downloadable resource exists.

The social comment playbook also makes the calculator's boundaries explicit: estimates based on user-entered assumptions, not a guarantee of net profit, not a tax/VAT calculator and not a universal market-rate recommendation. The playbook is internal and does not authorise private contact.
