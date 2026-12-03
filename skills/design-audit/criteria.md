# Criteria: what to check, what good looks like, how to get there

Every core criterion has six parts. Support checks have four (Check, Target, Moves, Source).
- **Question:** what the criterion asks.
- **Check:** how to measure or observe it.
- **Target (a 5):** what the best result looks like.
- **Fault:** the common way sites fail.
- **Moves:** typical steps to get from a low score to the target. In a report, rewrite these in the terms of the audited site.
- **Source and strength:** where the criterion comes from. `research` = a named study or article. `standard` = a published standard. `practice` = established professional practice, no single study.

Sources marked (NN/g) are NN/g articles listed at the end. Read them again before you quote numbers.

## Core criteria (scored 1 to 5)

### C1. First impression and brand fit
- Question: Does the first screen look like the brand words, and is it clear what the site offers and who is behind it?
- Check: first-screen shot at desktop and mobile. 5-second reading: write down what you learn in 5 seconds. Compare with the intake brand words.
- Target (5): in 5 seconds a visitor can name the offer, the place or the person, and the tone. The look matches the brand words. A real person or product is visible.
- Fault: a large logo or decoration takes the first screen. The person or product comes later.
- Moves: put headline, one-sentence offer, a real image and one main action on the first screen. Shrink or remove anything decorative that repeats the header.
- Source and strength: Testing Visual Design (5-second test, brand attributes), Homepage Design principles (NN/g). research.

### C2. Visual hierarchy
- Question: Does the eye go to the most important element first, then the next?
- Check: squint images (blur). Note the 3 strongest elements. Compare with the intended order (headline, person or product, main action).
- Target (5): headline, key image and main action are the three strongest elements after blur, in that order. Secondary items are clearly weaker.
- Fault: the main button disappears under blur. A pale decorative block is large but carries no signal.
- Moves: raise the main action (fill, contrast, size). Reduce weight of decoration. Make the key image the largest high-contrast area.
- Source and strength: 5 Principles of Visual Design, Squint Test (NN/g). research.

### C3. Typography
- Question: Are fonts, sizes, weights and spacing readable and consistent?
- Check: CSS or `metrics.json`: font families, distinct sizes, line length, leading. Look at mobile line breaks.
- Target (5): 2 or 3 families, at most 3 main sizes, line length 45 to 75 characters, body leading about 1.5, clear heading scale, no script font in running text, comfortable mobile reading.
- Fault: many sizes, thin light fonts on low contrast, script fonts inside sentences.
- Moves: cut sizes to a scale of 3. Set a measure (`ch`). Move decorative fonts to their own line. Check every heading wrap on mobile.
- Source and strength: Scale principle (NN/g) for the 3 sizes. research. Line length and leading: typographic convention. practice.

### C4. Color
- Question: Is the palette small, balanced and used with purpose?
- Check: tokens or sampled colors. Apply 60-30-10. Ask: does the accent sit on the most important element?
- Target (5): few colors, one accent, the accent on the main action or the key marker, every text and control pair above its contrast threshold.
- Fault: the accent sits on weak elements (borders). Many colors compete.
- Moves: move the accent to the element that matters most. Remove or merge competing colors. Re-check contrast pairs.
- Source and strength: Using Color to Enhance Your Design, 60-30-10 (NN/g). research and practice.

### C5. Space, rhythm and balance
- Question: Is white space deliberate, and is weight spread evenly?
- Check: full-page shot, scaled down. Imagine a center axis. Look for large empty areas and sections that all look the same.
- Target (5): visual weight is spread on both sides of the axis, section rhythm varies (background, layout, image placement), elements sit on one grid.
- Fault: a narrow column on the left with an empty right half. Every section separated the same way.
- Moves: pair text columns with an image or a side note. Vary section backgrounds with existing tokens. Align every block to the grid.
- Source and strength: Balance principle (NN/g). research. Rhythm and grid: practice.

### C6. Imagery
- Question: Are images real, good, consistent and useful?
- Check: list every image. Mark each as informative (real person, real place, real product) or decorative. Check sharpness, crop, consistent treatment, and where each sits on the page.
- Target (5): real, informative images, consistent crop and tone, placed where attention goes (first screen, About, proof). Decorative images do not lead.
- Fault: decorative images in the strongest spots. Mixed styles. Blurry or stretched images. The best photo is hidden on a secondary page.
- Moves: move the best real image to the first screen. Remove or shrink decoration. Unify crop and tone. Use the strongest photos on the pages that carry the decision.
- Source and strength: Photos as Web Content, About Us research (NN/g). research.

### C7. Components
- Question: Do buttons, cards, borders, radius and icons look like one family, and do they look clickable?
- Check: compare button styles across pages. Check the main button against a ghost button. Measure border and fill contrast.
- Target (5): one radius, one border weight, a clear primary and secondary button, strong clickability signals on the main action, clear hover and focus states.
- Fault: ghost-style main button. Several border styles.
- Moves: define exactly two button styles (primary filled, secondary outlined with a dark border). Apply them everywhere.
- Source and strength: Flat UI Elements Attract Less Attention (NN/g). research.

### C8. Consistency
- Question: Does one design system hold across all pages?
- Check: compare the same component on at least 3 pages. Check heading styles, spacing, footer and nav. List the pages you compared.
- Target (5): no page looks like a different site. Exceptions are documented.
- Fault: one-off styles, drift between pages.
- Moves: write exceptions into the tokens file. Replace one-off values with tokens. Re-compare all pages.
- Source and strength: Aesthetic and Minimalist Design, design system idea (NN/g glossary). practice.

### C9. Motion
- Question: Is motion rare, useful and optional?
- Check: CSS transitions and animations, auto-advancing carousels, `prefers-reduced-motion`. Grep the site JS for `setInterval`, `autoplay`, `requestAnimationFrame` before you say there is no auto-advance.
- Target (5): motion only for feedback or orientation, reduced-motion respected, no auto-forward, no parallax.
- Fault: auto-forward carousels, parallax, scroll jacking.
- Moves: remove auto-advance. Limit transitions to transform and opacity. Add a reduced-motion rule.
- Source and strength: Homepage principle 5.2, Carousel Usability (NN/g). research.

### C10. Mobile composition
- Question: Does the first mobile screen look designed, and does nothing overlap?
- Check: mobile first-screen shot. Scroll-position shots (`--shots-at`). Fixed elements in `metrics.json` against text.
- Target (5): the first mobile screen shows headline, a real image or main action, no element covers content at any scroll position, standalone targets are at least 1 cm by 1 cm.
- Fault: a floating button covers text. A logo or box uses the whole first screen.
- Moves: reserve space for fixed elements or hide them where they collide. Shrink decorative blocks. Pad small links.
- Source and strength: Touch Targets on Touchscreens (NN/g). research.

### C11. Craft details
- Question: Are small things clean?
- Check: image resolution, alignment, orphan words, broken states, favicon, focus states, hover states. Crop and zoom.
- Target (5): no visible rough edge at 100% zoom on any page.
- Fault: blank image boxes, mis-wrapped headings, mismatched icon weights, centered items inside a left-aligned column.
- Moves: fix alignment, wrap and states found in crops. Re-crop to confirm.
- Source and strength: practice.

## Support checks (scored, visual side only)

### S1. Main action signifier
- Check: contrast of the button boundary or fill, squint test.
- Target (5): the primary button is filled or has a boundary of at least 3:1, with label contrast of at least 4.5:1. It is among the 3 strongest elements after blur.
- Moves: fill the button with the accent and use dark text, or keep a light fill with a dark border.
- Source and strength: Flat UI Elements Attract Less Attention (NN/g). research. Thresholds: WCAG 1.4.3 and 1.4.11. standard.

### S2. Text contrast
- Check: `scripts/contrast.mjs` on every text and background pair, and on control borders and meaning-bearing icons.
- Target (5): 4.5:1 for normal text, 3:1 for large text, 3:1 for control boundaries and icons that carry meaning.
- Moves: darken the failing color or use the text color for the border. Add a text alternative where an icon carries meaning.
- Source and strength: WCAG 2.x (W3C), Ensure High Contrast for Text Over Images (NN/g). standard.

### S3. Above-the-fold composition
- Check: first-screen shots at the audit viewports.
- Target (5): headline, a real image of a person or the product, and the main action are visible without scrolling on desktop and mobile.
- Moves: move the main action and the best image into the first screen. Reduce anything that pushes them down.
- Source and strength: Scrolling and Attention (NN/g): about 57% of viewing time is above the fold, 74% in the first two screenfuls. research.

### S4. Tap targets and line length
- Check: `targetsSmallerThan38px` in `metrics.json`. Use `standaloneSmallTotal` (entries with `insideSentence: false`). Report buttons, nav links and standalone text links separately. Judge links inside sentences by line spacing. Measure line length in the CSS.
- Target (5): every standalone target is at least 1 cm by 1 cm (about 38 CSS px). Line length is 45 to 75 characters.
- Moves: set a minimum height on standalone links (as the nav already does). Keep links inside sentences readable and well spaced.
- Source and strength: Touch Targets on Touchscreens (NN/g). research. Line length: practice.

## Outside scope (log only, do not score)

Trust and credibility (NN/g 4 factors: design quality, upfront disclosure, comprehensive and current, connected to the rest of the web), conversion path, legal compliance (HWG, DSGVO, accessibility law), SEO, performance, copy quality. Name the tool that fits.

## NN/g sources (read before you cite)

- 5 Principles of Visual Design in UX: nngroup.com/articles/principles-visual-design/
- The Aesthetic-Usability Effect: nngroup.com/articles/aesthetic-usability-effect/
- Aesthetic and Minimalist Design (Heuristic 8): nngroup.com/articles/aesthetic-minimalist-design/
- Using Color to Enhance Your Design: nngroup.com/articles/color-enhance-design/
- Photos as Web Content: nngroup.com/articles/photos-as-web-content/
- Homepage Design, 5 Fundamental Principles: nngroup.com/articles/homepage-design-principles/
- Flat UI Elements Attract Less Attention: nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/
- Carousel Usability: nngroup.com/articles/designing-effective-carousels/
- Scrolling and Attention: nngroup.com/articles/scrolling-and-attention/
- Touch Targets on Touchscreens: nngroup.com/articles/touch-target-size/
- Ensure High Contrast for Text Over Images: nngroup.com/articles/text-over-images/
- Testing Visual Design: nngroup.com/articles/testing-visual-design/
- Trustworthiness in Web Design (outside scope, for the trust module): nngroup.com/articles/trustworthy-design/
- About Us information on websites: nngroup.com/articles/about-us-information-on-websites/
