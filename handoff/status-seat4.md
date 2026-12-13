# Seat 4 · Implementation handoff

## WebKit 27.2 touch follow-up

Lead, copy the current `kioku-v4/assets/v2i.css` from this worktree after importing the older bundle. On narrow screens or coarse pointers, legacy filter, sort and condition selects have a 44px minimum. Catalogue tools retain 48px. Single dropdowns use appearance:none and a currentColor chevron while keeping native picker behavior. Please remeasure maker, line and sort with filters open at 360px and 430px in both themes. Browser verification pending.

## DONE — implementation 7470c2eb88acaf5bab969b6e8e2f2644b4afeaaf

**Lead** — please import the local kioku/v2i-seat4 bundle at `/private/tmp/kioku-seat4.itMuVW/seat4.bundle` if the shared branch is still at the checkpoint. The shared worktree sandbox denied index.lock and escalation returned "approval request failed". The identical sources are present on disk. This status file and paired PNGs are included in the bundle.

**Lead please rerun browser proof** after correcting a V7 Home menu color override, spacing and single-item grids. Updated temporary CSS and added rendered contrast assertions. From Seat 4 worktree root run

```sh
PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kioku-v2i-browsers /private/tmp/kioku-v2i-qa/bin/python kioku-v4/components/v2i-shell/proof.py /private/tmp/kioku-seat4-fixture/dist /private/tmp/kioku-seat4-proof
```

## Evidence

- Verified planning checkpoint 4e147d8 directly on f558ee5. Lead accepted applyLegacyShell(html), called by scripts/v2i-build.mjs after Home marker replacement. Generated pages use renderPage. Both include shared/site.js, v2i-utilities/index.js and pre-paint bootstrap. Seat 3 owns menu/search events. Seats 2 and 3 supplied the component markup.
- Baseline npm run build including npm run test passed. Temporary build assembled from current worktree sources using the lead build scripts produced 95 routes. It is separate from the final integration candidate.
- From kioku-v4 run `node components/v2i-shell/verify.mjs /private/tmp/kioku-seat4-fixture/dist`. Passed 95 shells, unique IDs, single Home canvas, OS theme defaults and live changes, persisted override, invalid and unavailable storage. No changes to dragon assets or JS.
- WCAG relative luminance measured from built CSS against paper, card and soft surfaces. Minimum text ratios in light and dark respectively are 15.28 and 12.21 for primary, 6.33 and 7.73 for secondary, 8.50 and 7.89 for accent. Filled buttons 9.76 and 10.56, sale chip 9.82. Control edges 3.85 and 4.88. Focus uses blue on light at 8.50 and gold on dark at 7.34 with a contrasting inner gap.
- First Chromium run by lead passed 148 geometry checks, no page errors. Includes 13 routes covering all seven legacy screens and six catalogue/utility routes at 360, 375, 390, 430 and 1180 in light and dark, plus mobile menu and search states. Checks labels for checkbox/radio touch areas. Keyboard Tab into menu, Escape and focus return, search autofocus, reload and toggle verified. Screenshots use reduced motion and offline fonts. Live V7 orbit, full route sweep and final integrated QA remain with Seats 2/5 and lead.
- Browser sandbox denied Chromium launch and loopback binding here. WebKit aborted at launch. Lead runs Playwright from outside the worker sandbox.
- NOT STARTED — scoring awaits the lead's integrated candidate.

## Paired 390px screenshots

| View | Light | Dark |
| --- | --- | --- |
| Home and unchanged still | [Light](../kioku-v4/components/v2i-shell/proof/index-light.png) | [Dark](../kioku-v4/components/v2i-shell/proof/index-dark.png) |
| Piece and actions | [Light](../kioku-v4/components/v2i-shell/proof/piece-ai-hoshino-light.png) | [Dark](../kioku-v4/components/v2i-shell/proof/piece-ai-hoshino-dark.png) |
| Search and focus | [Light](../kioku-v4/components/v2i-shell/proof/search-light.png) | [Dark](../kioku-v4/components/v2i-shell/proof/search-dark.png) |
| V7 work | [Light](../kioku-v4/components/v2i-shell/proof/work-light.png) | [Dark](../kioku-v4/components/v2i-shell/proof/work-dark.png) |

[Geometry measurements](../kioku-v4/components/v2i-shell/proof/measurements.json) and [browser check](../kioku-v4/components/v2i-shell/proof.py). Components and evidence are excluded from the public build.
