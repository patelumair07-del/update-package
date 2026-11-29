# Calderform ParcelDesk — Opportunity Assessment v0.1
**Prepared:** 29 November 2026  
**Status:** Research hypothesis only. No build approval, carrier integration, partnership or endorsement.

## 1. Executive decision

Do **not** build another shipping-label or order-import product. Royal Mail Click & Drop and established multi-carrier tools already cover those workflows, with free entry-level options that make competing on basic dispatch difficult.

The only direction worth validating is a narrow **seller-side parcel cost and exception ledger** that sits alongside existing dispatch software rather than replacing it. Its job would be to help a small seller reconcile postage, returns, damaged/lost parcels, refunds/replacements and order contribution across carriers and sales channels.

Even that is not yet a proven gap. Accounting, marketplace and shipping platforms may already cover it. Five seller interviews and a hands-on competitor workflow comparison are required before prototype work.

## 2. Market map and competitive pressure

### Royal Mail Click & Drop
Royal Mail advertises Click & Drop as free to use, with postage as the cost. Its published features include:
- store/marketplace connections;
- spreadsheet and API order imports;
- shipping rules and postage purchase;
- label creation and access to Royal Mail/Parcelforce services;
- reports exportable to Excel;
- collection/drop-off options.

Royal Mail's own partner directory lists a broad ecosystem of shipping and commerce software providers. It describes StoreFeeder as multichannel order and warehouse management, and identifies approved partners including Veeqo, Linnworks, ShipStation, Sendcloud, Shiptheory, Despatch Cloud and others.

### Veeqo
Amazon-owned Veeqo promotes free shipping software and multi-carrier options, with inventory and other operational features available separately. This makes a basic multi-carrier label or shipment dashboard a weak standalone proposition.

### ShipStation / Sendcloud / Shiptheory / StoreFeeder
These vendors already compete in shipment automation, carrier connectivity, marketplace integrations, dispatch reporting and (depending on vendor/plan) returns and analytics. Pricing and features vary by plan and change over time; no exact price comparison is included in this assessment because a current plan-by-plan verification has not been completed.

### Competitive conclusion
ParcelDesk should not duplicate:
- order import and marketplace integrations;
- label creation or postage purchasing;
- carrier service selection and shipping rules;
- shipment tracking portals;
- basic dispatch reports;
- warehouse/stock management.

A new tool in these categories would face mature competitors and strong free alternatives.

## 3. Narrow problem hypothesis to test

**Hypothesis:** some micro-sellers struggle to reconcile what shipping actually cost across carriers and orders, then connect that cost to returns, claims, refunds/replacements and order contribution.

Potential records:
1. Order reference (avoid storing buyer name/address by default).
2. Sales channel.
3. Carrier and service.
4. Dispatch date and tracking reference (reference only; no live tracking promise).
5. Postage amount and source/evidence reference.
6. Packaging cost.
7. Return / damaged / lost / delayed status.
8. Claim or case reference, date opened, current state and recovered amount.
9. Refund/replacement cost.
10. Order-level contribution inputs supplied by the seller (sale amount, item cost, marketplace/payment fees).

Potential outputs:
- postage spend by carrier/service/month;
- unresolved parcel exceptions and age;
- recovered vs unrecovered postage/claim amounts;
- returns and replacement cost summary;
- shipping cost per order and contribution after recorded costs;
- CSV export for reconciliation.

These are hypotheses, not a committed feature list. Avoid the term “profit” unless the seller has entered all relevant costs and exclusions are clear.

## 4. Data and privacy design constraints

- Start with manual entry and user-supplied CSV import only if interviews prove the need.
- Do not request or store customer names, full delivery addresses, phone numbers or email addresses unless essential; current hypothesis does not require them.
- Tracking numbers can be personal data when linked to an identifiable recipient. Treat them as sensitive operational references, explain retention and allow deletion.
- Do not scrape carrier portals or marketplaces.
- Do not request carrier credentials, marketplace passwords or API keys in v0.1.
- No live tracking, automatic claim submission or carrier API integration without a separate security, terms and API feasibility review.
- Store data locally in an initial concept; test backup/export and data-loss recovery.
- No hidden telemetry or customer data transmission.

## 5. Discovery questions

Interview sellers who ship at least weekly and use more than one sales channel or carrier. Ask them to show a fictional or anonymised example.

1. Which marketplaces/web stores do you sell through?
2. Which carriers do you use, and what software creates your labels?
3. Do you use Click & Drop, Veeqo, ShipStation, Sendcloud or another tool?
4. What information do you export from those systems?
5. How do you reconcile actual postage cost against the order?
6. How do you record packaging, returns, refunds and replacements?
7. How do you manage delayed, damaged or lost parcel cases?
8. Can you identify how much money was recovered through claims?
9. Does your accounting or marketplace software already handle this?
10. How much time does the current process take each week/month?
11. What happens if you do not reconcile it?
12. Would a separate tool reduce work or create duplicate data entry?
13. What would you pay for the outcome, if anything?

Do not lead with the proposed solution. Ask the seller to demonstrate their current process first.

## 6. Go / no-go gates

Proceed to a clickable prototype only if:
- five interviews are completed with relevant small sellers;
- at least three independently describe the same recurring reconciliation/exception problem;
- at least two show an existing workaround (spreadsheet, manual reconciliation, etc.) that causes measurable time/cost;
- current shipping/accounting tools do not already solve it adequately;
- at least two agree to test a prototype with anonymised or fictional data.

Stop if:
- users mainly want cheaper postage or labels;
- Click & Drop/Veeqo/marketplace reports already meet the need;
- the only viable solution requires expensive integrations or sensitive customer data;
- sellers do not see a reason to maintain another record system.

## 7. Recommended product decision

Keep ParcelDesk in the portfolio as a research track, but rename the problem internally to **Parcel Cost & Exceptions Ledger** until a product name is justified.

Potentially position it as a small companion to sellers' existing tools, not a carrier replacement. Consider a CSV-first workflow only after observing which exports sellers can actually obtain and how much reconciliation they must do.

No code should be written yet.

## 8. Sources reviewed 29 November 2026

Primary vendor sources:
- Royal Mail Click & Drop: https://parcel.royalmail.com/click-and-drop
- Royal Mail approved third-party shipping partners: https://www.royalmail.com/business/parcels/shipping-solutions/third-party-partners

Secondary market scans used only for competitor discovery, not as sole evidence of product capabilities or pricing:
- Marketplace Ops UK marketplace shipping software comparison (11 September 2026): https://marketplaceops.co.uk/shipping-software-uk-marketplace-sellers
- OrderKrab UK shipping software comparison (27 November 2026): https://orderkrab.com/blog/shipping-software-uk
- Sendcloud shipping software comparison: https://www.sendcloud.com/en-uk/blog/shipping-software-comparison/

Recheck all vendor claims, feature availability and prices before customer-facing use. No hands-on product tests were conducted for this memo.
