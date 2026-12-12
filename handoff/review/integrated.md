# Final integrated review · d59db7be83cbcdcdf83a035fac8260c8b5243bdc

**PASS** — All 95 built routes passed static validation. Both engines passed every scheduled scenario. Zero checks pending and no open regression or owner action in this suite. [Per-route results](matrix.md) retain the first-run counts separately.

## Final evidence

I checked the lead’s completed logs under `/private/tmp/kioku-v2i-run/` against the integrated dist filenames. Each engine’s route, width and scenario combinations matched the expected set exactly, without duplicates or omissions.

| Log | Journeys | Light | Dark | No WebGL | Reduced motion | PASS | FAIL |
|---|---|---|---|---|---|---|---|
| final-chromium.log · 160.0.8195.19 | 56 | 475 | 475 | 14 | 14 | 1,034 | 0 |
| final-webkit.log · 27.2 | 56 | 475 | 475 | 14 | 14 | 1,034 | 0 |

- `final-test.log`, `final-build.log` and `final-static.log` confirm source checks, the 95-page build and 95 distinct route passes. Both browsers exercised the seven legacy journeys and the catalogue journey at 320, 360, 375, 390, 430, 768 and 1440 px. Work passed both the bare fallback and Ichiban Kuji detail with zoom.
- Layout covered every route in both themes at 360, 375, 390, 430 and 1440 px. The corrected skip-link and font readiness checks passed. `final-theme.log` reports 148 checks with zero geometry or contrast failures.
- `final-targets.log` covers 48 groups across two engines, two themes, four phone widths and three routes after Seat 4’s select fix in `5ea01e3`. All 144 recorded heights matched expectations. Collection’s three selects and Condition Guide’s five measured 44 px each. All Pieces measured 48 px.
- `final-rig.log` confirms 19,882 vertices, 36,304 triangles, 10 bones, six materials, nine rotation tracks and a six-second swim. Each engine logged seven animated Home sessions with Pause, ArrowRight and Play, plus seven successful note copy messages. Home and all 13 anime pages passed both fallback modes at 390 px.
- `final-data.log` confirms all fields matched for 13 series, 18 sets and 44 pieces. All 30 crops matched byte for byte. The source still has 32 photo references, 12 placeholders, 16 unknown maker/line pairs and nine unconfirmed lines. The original Bakugo links remain subject to owner review.

## Historical first run · 640968e708f51908ec19f224add0a192caa4594e

The lead’s logs are in `/private/tmp/kioku-v2i-run/integrated-*.log`. Test and build passed, with 95 emitted pages. I reran `node scripts/verify-v2i-output.mjs` against the lead’s dist and matched integrated-static.log, 95 routes and zero failures. The data log matched all CSV fields and 30 crops byte for byte. The theme log reports 148 checks with zero geometry or contrast failures in that separate suite.

- §§2–3 cover Home anime links and brand art, series → sets → pieces, individual detail facts and navigation, utility links and legacy routes. Each browser ran 56 journeys, 950 layout scenarios and 28 fallback scenarios.
- §§6 and 8 cover 34 figures, 10 stock rows, price scope, 16 unidentified pairs, nine tentative lines, 32 photo references, 12 placeholders, restricted terms and V7 renderer/model hashes. The two reused crops and owner-dependent links remain as [documented](proof.md).
- §10 covers structural checks and browser assertions for viewport, themes, focus, overflow, targets, images, errors and solid-background contrast. These checks cannot establish full keyboard traversal, visual polish, all contrast or fact accuracy of editorial prose.

| Original log | Journeys passed | Layout passed | Fallback passed | Passed | Failed |
|---|---|---|---|---|---|
| Chromium 160.0.8195.19 | 49/56 | 942/950 | 28/28 | 1019 | 15 |
| WebKit 27.2 | 48/56 | 32/950 | 26/28 | 106 | 928 |

Each engine logged seven animated Home sessions exercising Pause, ArrowRight and Play and seven clipboard copy confirmations. The table preserves the original results before correction.

## Historical failures and owners

**W · Seat 5** — Both engines, all seven widths. Open bare work.html. The original journey waited 6 seconds for .detail-copy h1 on the missing-reference screen. The corrected journey asserts “Reference not found”, the Collection return link and absent zoom, then opens work.html?ref=ichiban-kuji before checking detail and zoom. Verified the built reference lookup and renderer source. Both final engines passed all seven Work journeys.

**T · Seat 5** — Both engines, Collection at 360, 375, 390 and 430 px in light and dark, eight scenarios each. The target test measured the 1×1 visually hidden search and sort labels and 21 px tall maker and line labels. It now measures the actual fields and retains associated label testing for checkboxes and radios. Integrated site.css sets minimum heights of 48 px on the search input and 44 px on selects. The first label measurements could not establish field size. The final measurements above cover the Seat 4 fix.

**K · Seat 5 with Seat 4** — WebKit only, 91 routes × five widths × two themes. All routes except Home, Collection, Condition Guide and All Pieces failed the first Tab check. Toggle the theme, reload, press Tab and inspect document.activeElement, :focus-visible and outline or shadow. Lead reproduced bare Tab leaving BODY active on integrated About in WebKit 27.2. Alt+Tab reached the skip link and then Home with visible 2 px focus rings. Chromium used Tab. All 95 built pages contain the skip link. Seat 5 now requires the first full-navigation key to focus a.skip[href="#main"] in the viewport with :focus-visible and an outline at least 2 px wide. All final layout scenarios passed.

**Fnt · Seat 4 with Seat 5** — WebKit logged cancelled fonts.gstatic.com requests for Shippori Mincho and Noto Sans during Collection’s 1440 journey, About dark at every layout width, and Dragon Ball anime at 390 with no WebGL and reduced motion separately. Eight scenarios, five overlapping K on About. Reproduce with fresh contexts and trace request timing through navigation and reload. Seat 4 owns font loading and fallback. Seat 5 owns request attribution. These are cancellation events, with no failed world assertion recorded. Seat 5 now waits for document.fonts.ready before and after reloads, before journey navigations and at scenario boundaries. All failed font requests including aborted ones are reported. HTTP, console and page errors remain active. Neither final engine reported a cancellation failure.

## Recheck

Run from the integrated kioku-v4 directory. Preserve the recorded evidence when repeating the checks.

```sh
export PATH="/private/tmp/kioku-v2i-qa/bin:$PATH"
export PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kioku-v2i-browsers
npm run test
npm run build
node scripts/verify-v2i-output.mjs
KIOKU_BROWSER=chromium npm run qa:browser
KIOKU_BROWSER=webkit npm run qa:browser
```
