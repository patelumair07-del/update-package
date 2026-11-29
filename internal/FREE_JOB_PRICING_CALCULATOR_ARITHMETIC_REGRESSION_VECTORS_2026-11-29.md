# Free Job Pricing Calculator — Independent Arithmetic Regression Vectors
**Date:** 29 November 2026  
**Source under review:** `index.html`, blob `2e42d035006bccf1a21856263d2cf1f4187233d9`  
**Purpose:** Define independently calculated expected outputs for the existing embedded calculator. These vectors are test fixtures, not proof that the browser implementation passed.

## 1. Formula being checked

Inputs:
- H = job hours
- R = desired hourly value of time
- O = other direct job costs
- B = contingency percentage
- M = target profit margin percentage

Expected calculation:
1. Labour allowance = H × R.
2. Base cost = labour allowance + other costs.
3. Contingency reserve = base cost × B%.
4. Estimated cost = base cost + reserve.
5. Suggested price = estimated cost ÷ (1 − M%).
6. Estimated surplus = suggested price − estimated cost.
7. Effective margin = surplus ÷ suggested price.

All monetary outputs are rounded **up** to the nearest penny by the source formula. The target margin is a percentage of selling price, not a markup percentage on cost. VAT and tax are not included.

## 2. Independently calculated test vectors

| ID | Hours | Hourly rate | Other costs | Buffer | Target margin | Expected labour | Expected cost incl. buffer | Expected price | Expected surplus |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| C01 default | 4 | £20 | £20 | 0% | 20% | £80.00 | £100.00 | £125.00 | £25.00 |
| C02 fractional inputs | 1.25 | £18.75 | £4.10 | 10% | 25% | £23.44 | £30.30 | £40.40 | £10.10 |
| C03 zero values | 0 | £0 | £0 | 0% | 0% | £0.00 | £0.00 | £0.00 | £0.00 |
| C04 no margin | 2 | £15 | £10 | 0% | 0% | £30.00 | £40.00 | £40.00 | £0.00 |
| C05 maximum margin | 1 | £10 | £0 | 0% | 90% | £10.00 | £10.00 | £100.00 | £90.00 |
| C06 contingency only | 1 | £10 | £10 | 25% | 20% | £10.00 | £25.00 | £31.25 | £6.25 |
| C07 penny rounding | 0.01 | £0.01 | £0.01 | 0% | 0% | £0.01 | £0.02 | £0.02 | £0.00 |
| C08 high but valid | 10000 | £100000 | £1000000 | 100% | 50% | £1,000,000,000.00 | £2,002,000,000.00 | £4,004,000,000.00 | £2,002,000,000.00 |

## 3. Additional boundary and invalid-input tests

| ID | Test | Expected behaviour |
|---|---|---|
| V01 | Hours blank | Native required-field validation; no calculation |
| V02 | Hourly rate blank | Native required-field validation; no calculation |
| V03 | Other costs blank | Native required-field validation; no calculation |
| V04 | Margin blank | Native required-field validation; no calculation |
| V05 | Buffer blank | Native required-field validation; no calculation |
| V06 | Hours below 0 or above 10,000 | Reject through number-input constraints |
| V07 | Hourly rate below 0 or above 100,000 | Reject through number-input constraints |
| V08 | Other costs below 0 or above 1,000,000 | Reject through number-input constraints |
| V09 | Margin above 90% | Reject; avoid divide-by-zero/negative denominator |
| V10 | Buffer above 100% | Reject |
| V11 | Enter a new value after calculating | Mark result stale and disable copy/print until recalculated |
| V12 | Reset form | Restore defaults, clear comparison quote and recalculate default values |
| V13 | Quote comparison blank | No comparison or stale comparison output |
| V14 | Quote below estimated cost | Report shortfall, not positive surplus |
| V15 | Quote equal to estimated cost | Break-even result; zero margin |
| V16 | Quote above estimated cost | Report surplus and effective margin |
| V17 | Browser clipboard unavailable/permission denied | Clear, truthful failure message; calculator remains usable |
| V18 | Print blocked/cancelled | No data change; calculator remains usable |
| V19 | Rapid repeated edits and submit | No stale output presented as current |
| V20 | Narrow viewport and 200% zoom | No clipped input, result, button or text |

## 4. Test execution record

Current status: **NOT RUN IN A REAL BROWSER**.

The expected values above were derived from the source's documented arithmetic structure and hand-calculated in integer pennies. They must be checked against the exact deployed/candidate HTML in real browsers.

Execution record fields:
- Browser and exact version:
- Operating system/device:
- Source SHA:
- Date:
- Test ID:
- Actual result:
- Pass/fail:
- Evidence:
- Defect reference:

## 5. Interpretation and product wording checks

- Do not label target margin as markup.
- Do not label estimated surplus as full business net profit.
- Make clear that VAT and tax are not calculated.
- Explain that the hourly value of time is an input, not necessarily a wage or employee payroll cost.
- Explain that overhead is only represented if the user includes an allocation in other costs.
- Explain that contingency is a reserve estimate, not guaranteed spending.
- A zero-cost job returning a zero price is mathematically consistent but may not be commercially meaningful; make that limitation clear rather than hiding it.

## 6. Release gate

The calculator cannot be declared fully tested until:
- All C01–C08 vectors match exactly.
- All relevant V01–V20 cases behave as expected.
- The same critical cases pass in supported desktop and mobile browsers.
- Keyboard-only and screen-reader paths are checked.
- Copy and print are verified in actual browsers.
- The exact tested source hash is recorded.
- No P0/P1 defects remain.
- Regression is repeated after fixes.

**Important:** This document is a reference test plan only. It does not claim that the calculator has passed these tests.


## 7. Independent reference arithmetic recomputation — 29 November 2026

A separate integer-pence reference calculation was run against all eight expected vectors (C01–C08). Result: **8/8 expected-value matches**. This validates the arithmetic fixtures and their expected outputs; it is not execution of the browser calculator's JavaScript and does not close any real-browser, input-validation, interaction, mobile, keyboard, clipboard or print test. The status in section 4 remains **NOT RUN IN A REAL BROWSER**.
