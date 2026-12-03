# Rubric: score anchors

Use the same anchors every time, so a re-audit can compare scores. Score whole numbers. If you are between two, take the lower one and say why.

| Score | Meaning |
|---|---|
| 1 | Hurts the site. A visitor is confused or put off. |
| 2 | Weak. Clear faults, no strength to offset them. |
| 3 | Acceptable. Works, but is not distinctive. At least one fault a visitor would notice. |
| 4 | Good. Consistent and clear. Only small faults. Equal to the best local competitors. |
| 5 | Strong. Deliberate and polished. Equal to the aspirational references for this category. |

## Anchors per criterion (what makes a 1, 3 and 5)

| Criterion | 1 | 3 | 5 |
|---|---|---|---|
| C1 First impression | Unclear offer and tone. | Offer clear, tone generic or a key element is below the fold. | Offer, place or person and tone clear in 5 seconds. Matches the brand words. |
| C2 Hierarchy | No clear order. Main action invisible. | Headline clear. Main action or person ranks too low. | Squint test shows headline, person or product and main action in the right order. |
| C3 Typography | Many sizes or fonts. Hard to read. | Readable. 3 sizes or fewer, small faults. | Clear scale, good pairing, comfortable line length, strong mobile reading. |
| C4 Color | Clashing or too many colors. | Small palette, accent used on a weak element. | Small palette, accent on the key action, fits the brand. |
| C5 Space and balance | Cramped or lopsided. | Mostly even. Empty halves or monotone sections. | Balanced, varied rhythm, aligned grid. |
| C6 Imagery | Stock filler, blurry, mixed. | Real but secondary or inconsistent. | Real, informative, consistent, placed where attention goes. |
| C7 Components | Inconsistent, unclear what is clickable. | Consistent, but the main action looks weak. | Consistent, strong primary action, clear states. |
| C8 Consistency | Pages look like different sites. | Small drift. | One system everywhere. |
| C9 Motion | Distracting or auto-advancing. | Little motion, minor issues. | Purposeful and optional (reduced-motion respected). |
| C10 Mobile | Overlaps or broken layout. | Works, first screen weak or one overlap. | Designed first screen, no overlap, good targets. |
| C11 Craft | Visible breakage. | A few rough edges. | Clean. |

Support checks S1 to S4 use these anchors:

| Score | Meaning |
|---|---|
| 5 | Passes every threshold in the "Target (5)" line of `criteria.md` |
| 4 | Passes all main thresholds. One minor miss (for example one element just under a threshold) |
| 3 | One main threshold missed, or several minor misses |
| 2 | Two or three main thresholds missed |
| 1 | Most thresholds missed |

For S4, count only standalone targets (`insideSentence: false` in `metrics.json`). Judge links inside sentences by line spacing, not by the 38 px rule.

## Reason format (mandatory)

A score is not a verdict only. For every criterion scored below 5, the report must give three things, in the terms of the audited site:

1. **Gap:** what keeps it from the next score (the evidence).
2. **Target:** what a 5 looks like on this site. Take the "Target (5)" line in `criteria.md` and make it concrete (name the page, element and value).
3. **Path:** 2 to 4 steps to get there, and **how to check it** (a measurement, a squint result, a test result). The check must be something that can pass or fail.

Every finding follows the same rule: a finding without "success looks like" and "how to get there" is not finished.

Checks and thresholds that come from a standard or a study are written as such. Thresholds you choose yourself (for example "4 of 5 testers name the offer") are labeled "suggested threshold".

## Weights

Default: all core criteria weight 1, support checks weight 1.

Set weights from the goal in the intake. Examples:
- Trust goal (practice, clinic, adviser): C1, C2, C6 and S1 weight 2.
- Premium feel (brand, studio): C3, C4, C5, C11 weight 2.
- Bookings or sales: C2, C7, S1, S3 weight 2.

Report both: unweighted average and weighted average (one decimal).

## Re-audit rule

Keep the criteria, anchors and weights of the first audit. If you must change them, say so and recompute the old scores with the new weights, so the comparison stays fair.
