# Integrated review · 640968e708f51908ec19f224add0a192caa4594e

Both original engine logs ended with failure summaries. These results predate the Seat 5 corrections. [Every route](matrix.md) has a static result, per-engine counts and issue codes. No scoring.

## Evidence and coverage

The lead’s logs are in `/private/tmp/kioku-v2i-run/integrated-*.log`. Test and build passed, with 95 emitted pages. I reran `node scripts/verify-v2i-output.mjs` against the lead’s dist and matched integrated-static.log, 95 routes and zero failures. The data log matched all CSV fields and 30 crops byte for byte. The theme log reports 148 checks with zero geometry or contrast failures in that separate suite.

- §§2–3 cover Home anime links and brand art, series → sets → pieces, individual detail facts and navigation, utility links and legacy routes. Each browser ran 56 journeys, 950 layout scenarios and 28 fallback scenarios.
- §§6 and 8 cover 34 figures, 10 stock rows, price scope, 16 unidentified pairs, nine tentative lines, 32 photo references, 12 placeholders, restricted terms and V7 renderer/model hashes. The two reused crops and owner-dependent links remain as [documented](proof.md).
- §10 covers structural checks and browser assertions for viewport, themes, focus, overflow, targets, images, errors and solid-background contrast. These checks cannot establish full keyboard traversal, visual polish, all contrast or fact accuracy of editorial prose.

| Original log | Journeys passed | Layout passed | Fallback passed | Passed | Failed |
|---|---|---|---|---|---|
| Chromium 160.0.8195.19 | 49/56 | 942/950 | 28/28 | 1019 | 15 |
| WebKit 27.2 | 48/56 | 32/950 | 26/28 | 106 | 928 |

Each engine logged seven animated Home sessions exercising Pause, ArrowRight and Play and seven clipboard copy confirmations. The initial failed assertions remain failures until rerun.

## Failure reproduction and ownership

**W · Seat 5** — Both engines, all seven widths. Open bare work.html. The original journey waited 6 seconds for .detail-copy h1 on the missing-reference screen. The corrected journey asserts “Reference not found”, the Collection return link and absent zoom, then opens work.html?ref=ichiban-kuji before checking detail and zoom. Verified the built reference lookup and renderer source. Browser rerun pending.

**T · Seat 5** — Both engines, Collection at 360, 375, 390 and 430 px in light and dark, eight scenarios each. The target test measured the 1×1 visually hidden search and sort labels and 21 px tall maker and line labels. It now measures the actual fields and retains associated label testing for checkboxes and radios. Integrated site.css sets minimum heights of 48 px on the search input and 44 px on selects. No undersized field was confirmed. Send measured failures to Seat 4 after rerun.

**K · Seat 5 with Seat 4** — WebKit only, 91 routes × five widths × two themes. All routes except Home, Collection, Condition Guide and All Pieces failed the first Tab check. Toggle the theme, reload, press Tab and inspect document.activeElement, :focus-visible and outline or shadow. Lead reproduced bare Tab leaving BODY active on integrated About in WebKit 27.2. Alt+Tab reached the skip link and then Home with visible 2 px focus rings. Chromium used Tab. All 95 built pages contain the skip link. Seat 5 now requires the first full-navigation key to focus a.skip[href="#main"] in the viewport with :focus-visible and an outline at least 2 px wide. Seat 4 should investigate confirmed styling failures after retest.

**Fnt · Seat 4 with Seat 5** — WebKit logged cancelled fonts.gstatic.com requests for Shippori Mincho and Noto Sans during Collection’s 1440 journey, About dark at every layout width, and Dragon Ball anime at 390 with no WebGL and reduced motion separately. Eight scenarios, five overlapping K on About. Reproduce with fresh contexts and trace request timing through navigation and reload. Seat 4 owns font loading and fallback. Seat 5 owns request attribution. These are cancellation events, with no failed world assertion recorded. Seat 5 now waits for document.fonts.ready before and after reloads, before journey navigations and at scenario boundaries. All failed font requests including aborted ones are reported. HTTP, console and page errors remain active. The final suite is pending.

## Recheck

From the lead checkout’s kioku-v4 directory after incorporating the two test files, use fresh logs to preserve the initial evidence.

```sh
export PATH="/private/tmp/kioku-v2i-qa/bin:$PATH"
export PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kioku-v2i-browsers
npm run test
npm run build
node scripts/verify-v2i-output.mjs
KIOKU_BROWSER=chromium npm run qa:browser
KIOKU_BROWSER=webkit npm run qa:browser
```

Seat 5 ran npm test in the worker checkout after editing. It passed. No product files changed. The corrected browser run depends on the lead’s host and updated tests.
