# Free Job Pricing Calculator — first-use validation plan v0.1

**Status:** Internal QA plan; not evidence of completed browser testing  
**Target:** Calderform homepage calculator, `/#calculator`  
**Development candidate:** PR #23 — Improve free calculator first-use guidance

## Objective

Check that a first-time independent service operator can understand the inputs, calculate a sensible estimate, distinguish estimated surplus from net profit, and recover from invalid or changed inputs.

## Copy acceptance checks

- [ ] The user can identify time spent on the whole job, not just hands-on task time.
- [ ] The hourly value is described as a labour allowance, not guaranteed wages.
- [ ] Other costs explicitly mention travel, parking, products, equipment and a fair share of overheads.
- [ ] The interface warns against counting labour twice.
- [ ] The reserve is explained as an allowance added to estimated costs.
- [ ] The margin formula is understandable and distinguishes margin from markup.
- [ ] Estimated surplus is not presented as take-home pay or net profit.
- [ ] VAT and tax limitations remain visible.
- [ ] Copy fits without horizontal scrolling at 320px, 360px, 390px and 430px viewport widths.

## Calculation regression cases

The calculations below reproduce the current source formula using integer-pence arithmetic and upward rounding. They are expected outputs for manual or automated browser checks; they do not prove the live browser implementation has passed.

| Case | Inputs (hours, hourly value, other costs, margin, reserve) | Labour | Reserve | Estimated cost | Suggested price | Estimated surplus |
|---|---|---:|---:|---:|---:|---:|
| Cleaning | 3, £18, £12, 25%, 10% | £54.00 | £6.60 | £72.60 | £96.80 | £24.20 |
| Detailing | 2.5, £22, £15, 30%, 10% | £55.00 | £7.00 | £77.00 | £110.00 | £33.00 |
| Freelance | 5, £30, £10, 25%, 5% | £150.00 | £8.00 | £168.00 | £224.00 | £56.00 |
| Zero inputs | 0, £0, £0, 0%, 0% | £0.00 | £0.00 | £0.00 | £0.00 | £0.00 |

## Manual browser test matrix

### Core flow
- [ ] Load the page fresh and confirm the default example calculates.
- [ ] Select each preset and compare with the expected values above.
- [ ] Change each field after calculation; confirm stale results are cleared and the user is prompted to calculate again.
- [ ] Submit new values; confirm result, breakdown and copy/print summary update together.
- [ ] Compare a proposed quote below cost, between cost and target price, and above target price.
- [ ] Reset; confirm defaults are restored and a fresh estimate is shown.

### Validation and edge cases
- [ ] Reject negative values, missing values, non-numeric input and values outside configured maximums.
- [ ] Check margin 0%, a typical margin, and the maximum permitted 90%.
- [ ] Check reserve 0% and maximum permitted 100%.
- [ ] Check fractional hours and fractional pounds; verify penny rounding is consistent.
- [ ] Check zero price comparison and blank quote comparison.
- [ ] Check browser clipboard unavailable; ensure the fallback selects the summary and explains manual copying.
- [ ] Check print view contains the estimate and excludes unrelated page content.

### Accessibility and responsive behaviour
- [ ] Complete the calculator using keyboard only.
- [ ] Confirm every input has a visible label and useful help text.
- [ ] Confirm calculation and validation updates are announced through status regions.
- [ ] Check focus visibility and logical focus order.
- [ ] Check mobile layout at 320px, 360px, 390px and 430px widths.
- [ ] Check 200% zoom, reduced-motion preference and high-contrast settings where available.

## Release rule

Do not merge or deploy PR #23 solely because the copy and arithmetic look correct. First complete the browser checks above, record browser/device/version and evidence, resolve defects, and rerun failed checks. The existing live site remains unchanged until separately authorised release steps are completed.
