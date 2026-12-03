---
name: design-audit
description: Visual design and aesthetics audit for a website (own, client or reference), with evidence levels, a scored rubric, a benchmark against local competitors and aspirational sites, and a re-audit mode that shows what changed since the last report. Read-only. Triggers on: /design-audit, design audit, visual design review, aesthetics review, review the look of this site, re-audit the design, is this design state of the art.
---

# Design audit: aesthetics and visual design

Goal: find what makes a website look better and work better as a visual design, then rank the improvements. The audit stops at the report. It never changes the site.

## Scope

| Layer | Content | Treatment |
|---|---|---|
| Core | Visual design and aesthetics (11 criteria in `criteria.md`) | Scored 1 to 5 |
| Support | Visual side of usability: button signifiers, text contrast, tap targets, above-the-fold composition | Scored, visual side only |
| Modules | Trust and credibility, conversion path, legal compliance, SEO, performance | Not scored. Log in "Outside scope". Name the right tool (for example a legal or privacy check skill or an SEO audit skill, if you have one). |

## Modes

- **New audit:** no earlier report exists for this site.
- **Re-audit:** an earlier report exists. Load it first. Show score changes and the status of every old finding (fixed, open, changed, new). Do not reopen decisions the report or the project already marks as decided. Flag them as "decided" and move on.
  - If the earlier report used a different criteria set (it predates this skill), map its scores to the new criteria only where the match is direct. Mark the rest "n/a". Say that the new report is the baseline for later comparison.
  - Re-check every old finding against fresh capture and measurements. Do not copy an old verdict. If a new measurement contradicts an old "pass", say so and correct it.

## Rules

1. **Read-only.** Change no site file. Create no deploy, push or upload. Write only the report and capture files. Ask before anything else. This includes the skill's own files: never edit `reference-sites.md` or any other file in the skill folder during a run. Propose new rows in the report, and add them only after the user approves.
2. **Evidence level on every finding.** Use one of: `measured` (contrast, sizes, pixel positions), `observed` (screenshot, squint test), `benchmark` (competitor or reference site), `research` (a named study or article that you actually read), `opinion`. Never cite a source you did not read. If you read only an excerpt, say so.
3. **Limits section is mandatory.** Say what you did not open, measure or read.
4. **No invented content.** No made-up reviews, ratings, testimonials, facts or competitor claims.
5. **Respect locked constraints.** If the project has a locked design system, mark each finding "fits the locked system: yes or no". Do not argue against the lock. Report what it costs.
6. **Privacy.** Search and scrape with generic category queries. Do not send the client's name, address or private details to outside services.
7. **Writing.** Follow the user's global writing rules (no em dashes, no filler or AI-slop words, short sentences, plain terms).
8. **Do not overclaim research.** Most UX studies use Western samples. State the sample when it matters.
9. **Every score and every finding states what good looks like and how to get there.** For each score below 5: the gap, the target (what a 5 looks like on this site), the path (2 to 4 steps) and a check that can pass or fail. For each finding: "success looks like", "how to get there", "how to check". A finding that only describes a problem is not finished. See "Reason format" in `rubric.md`.

## Steps

### 0. Intake (ask only for what is missing)

Never fill an intake answer yourself. The goal sets the weights, so if the user did not state it, ask. If you must proceed without an answer, label it "assumed, not confirmed" in the report header and offer to recalculate. (In an early test the goal was assumed and the user had not confirmed it.)

- URL, local folder, or screenshots. Stage: draft or live.
- Audience and 3 to 5 brand words (the voice or tone words).
- Locked constraints and past decisions (design tokens, approved exceptions, a decision log).
- 3 to 6 local competitors (or "find them"), and 2 to 3 aspirational references (or "find them").
- The one goal that matters most (trust, bookings, premium feel, clarity). It sets the weights.
- Earlier report path (for a re-audit).

### 1. Capture (script, do this first)

In this guide `<skill-dir>` is the folder that holds this `SKILL.md`: `~/.claude/skills/design-audit` on Mac and Linux, `%USERPROFILE%\.claude\skills\design-audit` on Windows. Use the full path on Windows (PowerShell does not expand `~`). Use `<skill-dir>` for every script below, whatever the current folder is.

Run `<skill-dir>/scripts/capture.mjs` (Node 22 and Google Chrome needed). It scrolls each page before the screenshot, so lazy images load. Without this, images show as empty boxes and you will report false problems.

```
node <skill-dir>/scripts/capture.mjs <outdir> <url> [<url> ...] \
  [--viewports desktop=1440x900,mobile=390x844] [--squint] [--shots-at 0,900,1800] [--name <label>]
```

It writes per page and viewport: a full-page PNG, a first-screen PNG, optional scroll-position viewport PNGs (`--shots-at`, use these to check overlaps from fixed elements), optional blurred squint PNGs (`--squint`), and `metrics.json` (page height, distinct font sizes, font families, images that failed to load, fixed elements and their boxes, targets smaller than 38 px with an `insideSentence` flag, plus the totals `standaloneSmallTotal` and `insideSentenceSmallTotal`).

If a URL cannot be loaded (server not running, DNS error, HTTP 400 or higher), the script prints `FAILED <url>` and exits with code 1. Each failed page is recorded in `metrics.json` with an `error`. Fix the cause and run again. Never score a page that failed. If a page is taller than 16000 px, the full-page image is cut and `metrics.json` shows `fullPageCutAtPx`. Say so in the report limits.

For a local site, start a static server first (for example `python -m http.server 8080 --directory <site>`), then pass `http://127.0.0.1:8080/...` URLs.

`metrics.json` is merged with an existing one in the same output folder, so several runs into one folder keep earlier data. Use a new folder per audit date.

Use the same viewports for the site and for every competitor. Capture competitors full page, not only the first screen.

Large full-page PNGs are shown downscaled. Crop regions before you judge detail: `python <skill-dir>/scripts/crop.py <in.png> <x> <y> <width> <height> <out.png>` (Pillow needed). Judge fixed-element overlaps only from the `--shots-at` viewport shots, never from a full-page shot (a full-page capture draws a fixed element once, at the top).

### 2. Measure

- Contrast: `node <skill-dir>/scripts/contrast.mjs '<fg>' '<bg>' ['<fg>' '<bg>' ...]`. Put every color in single quotes (an unquoted `#2E2E2E` is a comment in bash, and `mix(...)` is a syntax error). Thresholds: 4.5 normal text, 3 large text, 3 for control borders (WCAG 1.4.11).
- From the CSS: color tokens, font families, size scale, line length (`ch`), button heights, tap targets.
- From `metrics.json`: number of distinct font sizes (3 is the NN/g target), fixed elements that can overlap text, images that failed to load, and small targets. For S4, count only entries with `insideSentence: false`. Links inside a sentence are listed apart and judged by line spacing.

### 3. Observe

Look at every page, desktop and mobile. Look at the first screen, the squint images, and the scroll-position shots. Use `criteria.md` for what to check and what a pass looks like.

### 4. Benchmark

For each competitor and aspirational site, fill the same matrix: first-screen composition, palette, type, imagery, button style, proof elements, mobile first screen. Aspirational sites show the state of the art for the category (not only templates). Read `reference-sites.md` for the standing list. List the sites you verified in this run as proposed new rows in the report. Add them to `reference-sites.md` only after the user approves.

### 5. Score

Use `rubric.md` anchors for each of the 11 core criteria and the 4 support checks. Weight by the goal from intake. Show unweighted and weighted score.

### 6. Findings

One table row per finding with: ID, finding, evidence level, evidence (file, screenshot, number), principle (and source), impact (H/M/L), effort (H/M/L), fits locked system (yes/no). Group as: Fix now, Discuss, Leave as is. Order by impact against effort.

Under the tables, one block per finding with: **Success looks like** (the end state, concrete), **How to get there** (2 to 4 steps, with options A and B where there is a real choice), **How to check** (a pass or fail check: a measurement, a squint result, a test result).

Also write the "Path to the best score" table (see `report-template.md`): one row per criterion below 5.

### 7. Write the report

Use `report-template.md`. Save to the project's reports folder (ask if unsure where it is), named `design-audit-YYYY-MM-DD.md` (for a re-audit add `-reaudit`). If the user keeps a website reviews library, offer to add the report to its index.

End the chat message with: the score table, the top 3 findings, the limits, and one question: which findings to build.

### 8. Optional follow-up the user can run (do not run it without a request)

NN/g "Testing Visual Design" methods: 5-second test, preference test, closed word choice with the brand words, numerical rating scale. Give a short script for each when asked.
