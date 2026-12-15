# Calderform website and free calculator terms — internal draft

**Status: NOT APPROVED FOR PUBLICATION.** Confirm the legal operator identity and review this draft before linking it from the live site.

Last reviewed: 11 December 2026.

## 1. About this website

Calderform provides information and practical digital tools for independent service businesses. At the date of this draft, the only product described as available is the free Job Pricing Calculator. JobDesk and the other products shown on the website are not available to buy.

Working model: [full legal name], sole trader operating under the trading name Calderform. The owner has confirmed operation under their own name, not through a limited company. Insert and verify the exact legal name and geographical establishment address before publication; do not use a company name or company number.

## 2. Using the calculator

The calculator uses the figures entered by the visitor to produce an indicative estimate. Results depend on the accuracy and completeness of those inputs and on the assumptions built into the tool.

The calculator is a planning aid, not a quote, invoice, contract, accounting system, tax calculation or professional financial advice. It does not determine VAT or tax obligations, market rates, or what a customer will agree to pay.

Visitors are responsible for checking the inputs, reviewing the result and deciding whether it is suitable for their circumstances. Do not rely on the estimate as the sole basis for a business or financial decision.

## 3. Local processing and records

The current calculator is designed to calculate entries in the visitor's browser. It does not provide a Calderform account or cloud-synchronised job record. Visitors may choose to copy or print their own estimate. They should avoid entering confidential or sensitive information that is not needed for a pricing calculation.

## 4. Availability and changes

The website and calculator may be updated, suspended or withdrawn to maintain, improve or protect the service. The operator should take reasonable care when making changes, but should not promise uninterrupted availability.

## 5. Intellectual property — publication review required

Do not publish a licence grant or make a blanket claim that every part of the website is owned by Calderform until the operator has checked the ownership and licence position for the actual release build.

Before publication, create a short asset register covering at least:
- original copy, illustrations, layout and branding, including who created or supplied each item and whether any assignment or permission is needed;
- source code and any code copied, adapted or generated from external examples, templates or tools;
- fonts, icons, photographs, illustrations, logos and other media, including embedded or data-URI assets;
- libraries, frameworks, snippets and other third-party components, with the applicable licence, attribution and redistribution conditions;
- any customer-supplied or platform-provided material and any restrictions on its use.

For each item, record its source, rights holder where known, licence or permission, required attribution, modification status and the evidence location. Check that the licence permits the actual commercial use, hosting, modification and distribution planned. Do not assume that an asset being publicly accessible or generated with a tool makes it unrestricted.

Once the inventory is complete, write a narrow and accurate statement explaining what visitors may do with Calderform's original material and what third-party terms continue to apply. Visitors must not misrepresent the site or attempt to disrupt, compromise or misuse it. Any restriction must remain consistent with third-party licences and applicable law.

## 6. Liability and statutory rights

Nothing in these terms is intended to exclude or restrict liability where the law does not allow it, including applicable statutory consumer rights. Any final limitation-of-liability wording must be reviewed for fairness and enforceability under the law applicable to the operator and visitor.

## 7. Contact

The selected general contact route is [calderform.digital@gmail.com](mailto:calderform.digital@gmail.com). The owner confirms access to this mailbox and visibility of incoming messages. A regular checking routine has not yet been agreed; do not publish a response-time promise or imply continuous monitoring. The website candidate currently uses this address in an unmerged draft. Add the operator's legal identity and geographical address before this page is made public.

## 8. Governing law

**Do not publish a governing-law clause until the operator's establishment and intended customer market have been confirmed.** Any final clause must preserve mandatory consumer protections that apply to the visitor.

---

## Publication checklist

- [ ] Confirm the legal operator and business address.
- [ ] Build an asset register for the exact release build, covering copy, design, branding, code, fonts, icons, images, embedded assets and third-party components.
- [ ] Record source, rights holder, licence/permission, attribution and modification conditions for each item; retain evidence.
- [ ] Confirm any code adapted from external examples/templates and check that its licence permits the intended commercial use and distribution.
- [ ] Only then approve a narrow intellectual-property statement and visitor licence; do not claim blanket ownership or grant rights over third-party material.
- [ ] Confirm intended audience and governing-law position.
- [ ] Check that all product availability statements match the live site.
- [ ] Review liability and consumer-rights language with a qualified UK adviser.
- [ ] Add effective date and a clear contact route.


## 9. Intellectual-property evidence review — 15 December 2026

A read-only inventory was checked against the exact PR #25 website candidate commit `aeb1f32f06e4126b72a0d17727d7ab271ff13e75`. The exact Netlify publish configuration was checked at that commit: `publish = "public"`, with the build command `node scripts/test-calculator.cjs && cp index.html public/index.html`. The tracked `public/` directory contains exactly four files at that commit:

| Release output path | SHA-256 | Review note |
|---|---|---|
| `public/index.html` | `e7fa3fcfcb98b04b5e81df7bd0523b0a395896a0bdd312a59c3ac32467aa54aa` | Homepage; byte-identical to root `index.html` after the configured copy |
| `public/favicon.svg` | `fb3736320185571bff43bfd3c4abd9f4d4b3f4387c31ba2603db812508e85698` | In-repository SVG; creator/rights evidence still needed |
| `public/robots.txt` | `ee3039e4b8c0a391fa98301cd5560c3eea32fa6ca20d9b89056397b162a55718` | Plain-text crawler instructions |
| `public/sitemap.xml` | `a7d071c0c5c701cef3c2c993f82ba471b14b2dfe24b1281ecd6286814bb7383c` | XML sitemap |

The homepage scan found inline CSS and JavaScript, a system Georgia font declaration, no remote font/image/third-party script include, and `mailto:` links to the support mailbox. No repository-level `LICENSE`, `LICENCE`, `NOTICE`, `COPYING` or `CREDITS` file was found in the candidate tree. The root page includes the footer statement `© 2026 Calderform. All rights reserved.`; the operator has not yet supplied evidence establishing the relevant rights or approved a final IP policy. Treat that statement as requiring owner/legal review, not as proof of ownership.

The tracked `multipage/` HTML files are not in the current Netlify publish directory; their references to additional local assets were not counted as deployed release assets. The exact candidate publish output contains no privacy, terms or refunds page. These pages must not be implied to exist in the release. Recheck the exact build output if the release directory changes.

This inventory records file identity and technical references only. It does not identify every author or rights holder, establish ownership of the brand/name, verify the provenance of code or copy, or replace asset-by-asset permission and licence checks. The operator must record source and rights evidence for the homepage copy/design/code and favicon before approving the IP clause.

**Decision:** the prior generic visitor-use sentence is not approved as a final licence grant. Keep the IP clause conditional until the operator completes and retains the asset register and confirms rights for the release build. No legal ownership or third-party licence certification is made by this source inventory.


### Exact release-output recheck — 15 December 2026

A second read-only check enumerated the configured `public/` publish directory at the same immutable PR #25 commit. It contains exactly the four files listed above. The build copies the root homepage into `public/index.html`; the two hashes matched byte-for-byte. The output contains no privacy, terms or refunds HTML pages. The homepage footer's `All rights reserved` assertion remains subject to rights-holder evidence and approval. This recheck changed documentation only; it did not alter the website candidate or deployment.

### Repository provenance evidence — 15 December 2026

The PR #25 candidate branch history records homepage development through commits attributed to repository account `patelumair07-del`. The favicon file history records `Add Calderform brand favicon`, dated 9 December 2026 and attributed to the same account. The homepage's inline CSS/JavaScript, CSS-generated decorative grid, text wordmark (`calderform` and `c.`), and SVG favicon are traceable to repository changes.

This is provenance evidence, not proof of the human author's identity, originality, contractual rights or absence of third-party material. Git commit attribution can be configured by a committer. The operator must confirm who created or commissioned the name/wordmark, `c.` mark, favicon, copy, layout and code; whether external templates, stock assets, third-party components or other sourced material were used; and whether contributors assigned or licensed their rights. No external fonts, image files or third-party scripts were identified in the exact four-file publish output scan. The font stack uses system fonts and Georgia; the decorative grid is CSS-generated.

**Owner confirmation required before approving the website IP clause:** confirm the human creator(s) and rights holder(s); identify any externally sourced or generated material and review applicable terms; identify any contractor, collaborator or prior-employer contributions and obtain appropriate written rights; and confirm that the footer copyright statement and proposed visitor-use licence are accurate. Until then, keep the IP wording internal and do not treat repository history or the footer notice as legal proof of ownership.

### E-commerce identity disclosure — legal checkpoint, 15 December 2026

Regulation 6 of the Electronic Commerce (EC Directive) Regulations 2002 requires covered service providers to make the provider's name, geographical establishment address and effective contact details (including email) easily, directly and permanently accessible. This is not limited to a paid checkout. The current public candidate's trading name and email alone do not complete that identity/address disclosure. The exact operator name and a suitable geographical establishment address remain unresolved; do not publish an invented identity or a PO Box/mail-forwarding address as a substitute. Obtain qualified advice if the operator cannot safely provide an appropriate establishment address.

Business Companion's online-business guidance explains that a home-based trader may be able to use the address of a business with which they have regular contact, such as an accountant or solicitor, but treats this as guidance rather than a universal guarantee. It advises against PO Boxes and mail-forwarding companies. Verify permission and that physical correspondence can reliably be received and brought to the operator's attention before relying on an alternative.

The current site has no checkout or paid digital-content order. Do not add invented purchase, cancellation, refund or delivery terms as if a sale flow exists. If Calderform later sells to consumers online, separately review the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013 and the requirements for the actual product/service and ordering journey before enabling checkout.

Official references checked 15 December 2026:
- Electronic Commerce (EC Directive) Regulations 2002, regulation 6 (current consolidated text): https://www.legislation.gov.uk/uksi/2002/2013/body/2026-05-07
- Business Companion, *Selling goods via online platforms* (identity and geographical address guidance): https://www.businesscompanion.info/focus/guidance-for-online-businesses/selling-goods-via-online-platforms
- Business Companion, *Model contract terms* (seller identity and address guidance): https://www.businesscompanion.info/focus/guidance-for-online-businesses/model-contract-terms
- Business Companion, *Consumer contracts: distance sales*: https://www.businesscompanion.info/en/quick-guides/distance-sales/consumer-contracts-distance-sales?region=england

**Release gate:** keep this draft unpublished until the legal operator name and acceptable geographical establishment address are confirmed, the contact route is checked, and the final wording is reviewed for the actual free service. Reassess consumer pre-contract information before any paid consumer offer or checkout is introduced.
