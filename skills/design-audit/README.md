# Design audit skill: a guide for people who want to use it

Written for: designers, developers, freelancers and site owners who want a repeatable way to judge and improve the look of a website.

## What it is

`design-audit` is a Claude Code skill. It reviews the **visual design and aesthetics** of a website and tells you, in order of impact, what to improve. It does not change the site. It writes one report.

The report gives you:
- a score from 1 to 5 for 15 criteria,
- for every score below 5: what a 5 looks like on this site, how to get there, and how to check it,
- a list of findings with evidence, impact and effort,
- a comparison with real competitors and reference sites,
- a clear list of what the audit did not cover.

You can run it again later. The second run is a **re-audit**: it shows which scores moved and which old findings are fixed.

## Why it matters

1. **People judge a site by its look in a few seconds**, and they judge how usable it is from how it looks. NN/g calls this the aesthetic-usability effect. A calm, clear, well-made design earns trust before anyone reads a word. A weak one costs trust.
2. **Taste alone does not scale.** "I do not like the button" starts an argument. "The button border has 1.6:1 contrast and disappears when you blur the page" starts a fix.
3. **Fixes need a target.** A review that lists problems leaves the team guessing what "done" means. Here, every finding says what success looks like and how to check it.
4. **Repeatable audits show progress.** The same criteria and score anchors every time mean you can compare a site with itself, and with other sites.

## What it is not

- It is not a usability test with real users. It is an expert review. The skill can give you scripts for user tests (see the end), but it does not run them.
- It does not check legal rules, SEO, speed or copy. It logs what it sees there and names the tool that fits.
- It does not change any file.

## How to use it

1. **Start it:** type `/design-audit`, or say "audit the look of this site". Add a URL or folder.
2. **Answer the intake questions** (only the missing ones): audience, 3 to 5 brand words, locked constraints and past decisions, competitors, the one goal that matters most, and the earlier report for a re-audit.
3. **Let it capture.** It runs `scripts/capture.mjs`: it opens the pages in Chrome, scrolls each one so lazy images load, and saves full-page and first-screen screenshots for desktop and mobile. It also saves blurred squint images, scroll-position shots, and a `metrics.json` with font sizes, fixed elements and small tap targets.
4. **It measures and observes.** Contrast with `contrast.mjs`. CSS values. Every page in the screenshots.
5. **It benchmarks.** 3 to 6 local competitors and 2 to 3 aspirational sites, compared on the same points.
6. **It scores and writes the report.** Read the "Path to the best score" table first, then the findings.
7. **You decide.** Pick the findings to build. Run the checks in the report after each change. Run the skill again to see the new scores.

Requirements: Node 22 or newer, Google Chrome, and Python with Pillow for the crop script.

## How scores work

| Score | Meaning |
|---|---|
| 1 | Hurts the site. A visitor is confused or put off. |
| 2 | Weak. Clear faults, no strength to offset them. |
| 3 | Acceptable. Works, but is not distinctive. A visitor would notice at least one fault. |
| 4 | Good. Consistent and clear. Only small faults. Equal to the best local competitors. |
| 5 | Strong. Deliberate and polished. Equal to the aspirational references. |

Weights follow your goal. For a site that must earn trust, first impression, hierarchy, imagery and the main button count double. The report shows the unweighted and weighted average.

## Where the criteria come from

The criteria come from three kinds of source. The skill labels each one, so you know how much weight it carries.

- **research:** a named study or article from Nielsen Norman Group (NN/g). NN/g runs qualitative and quantitative user research (eyetracking, usability tests, surveys). Most of their samples are from Western countries, so treat the numbers as a direction.
- **standard:** a published rule, here WCAG (the W3C accessibility guidelines) for contrast thresholds.
- **practice:** established professional practice with no single study behind it (for example line length and grid alignment).

### The 11 core criteria

| ID | Criterion | What it asks | Source | Strength |
|---|---|---|---|---|
| C1 | First impression and brand fit | In 5 seconds, can a visitor name the offer, the person or place, and the tone? | NN/g: Testing Visual Design (5-second test, brand attributes); Homepage Design principles | research |
| C2 | Visual hierarchy | Does the eye go to the right things in the right order? | NN/g: 5 Principles of Visual Design; Squint Test | research |
| C3 | Typography | Are fonts, sizes and spacing clear and consistent? | NN/g: Scale principle (at most 3 sizes). Line length and leading: typographic convention | research and practice |
| C4 | Color | Is the palette small, balanced and used on what matters? | NN/g: Using Color to Enhance Your Design (60-30-10) | research and practice |
| C5 | Space, rhythm and balance | Is weight spread evenly, with a varied rhythm? | NN/g: Balance principle. Rhythm and grid: practice | research and practice |
| C6 | Imagery | Are images real, informative and placed where attention goes? | NN/g: Photos as Web Content; About Us research | research |
| C7 | Components | Do buttons and cards look like one family, and does the main action look clickable? | NN/g: Flat UI Elements Attract Less Attention | research |
| C8 | Consistency | Does one design system hold across all pages? | NN/g: Aesthetic and Minimalist Design; design system idea | practice |
| C9 | Motion | Is motion rare, useful and optional? | NN/g: Homepage principle 5.2; Carousel Usability | research |
| C10 | Mobile composition | Does the first mobile screen look designed, with no overlap? | NN/g: Touch Targets on Touchscreens | research |
| C11 | Craft details | Are small things clean at 100% zoom? | Practice | practice |

### The 4 support checks (visual side of usability)

| ID | Check | Target | Source | Strength |
|---|---|---|---|---|
| S1 | Main action signifier | Primary button is filled or has a boundary of at least 3:1, and is among the 3 strongest elements after blur | NN/g: Flat UI study; WCAG 1.4.3 and 1.4.11 | research and standard |
| S2 | Text contrast | 4.5:1 normal text, 3:1 large text, 3:1 control boundaries | WCAG 2.x; NN/g: Text Over Images | standard |
| S3 | Above-the-fold composition | Headline, a real image and the main action visible without scrolling | NN/g: Scrolling and Attention (about 57% of viewing time above the fold) | research |
| S4 | Tap targets and line length | Standalone targets at least 1 cm by 1 cm (about 38 px). Line length 45 to 75 characters | NN/g: Touch Targets. Line length: practice | research and practice |

### Why only visual design, and what is left out

The goal of this skill is aesthetics and visual design. Trust, conversion, legal compliance, SEO, performance and copy are real topics, but each has its own tools. The audit logs what it sees there ("outside scope") and names the tool. This keeps the scores comparable and the report short.

## The five evidence levels

Every finding carries one label, so you can see how solid it is:

| Level | Meaning | Example |
|---|---|---|
| measured | A number from a tool | Button border contrast is 1.60:1 |
| observed | Seen in a screenshot or squint image | The floating button covers a line of text at scroll 1800 |
| benchmark | Seen on a competitor or reference site | A competitor leads with a room photo |
| research | A named study or article that was actually read | NN/g: weak signifiers draw less attention |
| opinion | The reviewer's judgment | The slogan would read better on its own line |

The report also lists its limits: what it did not open, measure or read. A skill that hides its limits cannot be trusted.

## What a good result looks like in the report

For every criterion below 5, you get a row like this:

| Criterion | Score | Gap | What a 5 looks like | How to get there | How to check |
|---|---|---|---|---|---|
| Hierarchy | 3 | The main button nearly vanishes when blurred | Headline, portrait and main button are the 3 strongest elements, in that order | Fill the button, shrink the logo box, keep the portrait large | Squint image: the button is in the top 3 |

Every finding has the same three parts: success looks like, how to get there, how to check.

## Optional: test with real users

The audit is an expert review. NN/g also describes ways to test visual design with people:

- **5-second test:** show the first screen for 5 seconds, then ask what the site offers and who runs it.
- **Preference test:** show two variants and ask which people prefer.
- **Closed word choice:** give a list of words (include your brand words and some distractors) and count which ones people pick.
- **Numerical rating scale:** people rate how strongly the design shows each brand trait.

Watch what people do, not only what they say. Attractive designs make people forgiving, and that can hide problems.

## Files in this skill

| File | Purpose |
|---|---|
| `SKILL.md` | The process and rules Claude follows |
| `criteria.md` | Each criterion: question, check, target, fault, moves, source |
| `rubric.md` | Score anchors, weights, reason format |
| `report-template.md` | The report structure |
| `reference-sites.md` | A list of verified reference sites, grown over time |
| `scripts/capture.mjs` | Screenshots, squint images, metrics |
| `scripts/contrast.mjs` | WCAG contrast calculator |
| `scripts/crop.py` | Crop a region from a tall screenshot |

## Rules the skill follows

Read-only. Every finding has an evidence level. No invented content. The limits section is mandatory. Locked design constraints are respected and each finding says whether it fits them. Generic search queries only, with no private client details sent out. Every score and finding states what good looks like and how to get there.
