# Seat 2 · Implementation handoff

**DONE** Implementation commit `8e9240dcb2c719fff0fa706260316743d8a9ee3f` on an isolated local copy of `kioku/v2i-seat2` from `4e147d8afcf7d50f22e12262c8ecede55ddaacac`. [Verifier](../kioku-v4/pages/v2i-catalogue/verify.mjs) and [generator](../kioku-v4/pages/v2i-catalogue/index.mjs).

**BLOCKED** Shared Git metadata denied creation of `kioku-east-archive2/index.lock` and escalation returned “approval request failed”. Lead please import the local Seat 2 branch from `/private/tmp/kioku-seat2.PBMhx8/seat2.bundle`. Identical unstaged candidates here are `handoff/status-seat2.md`, `kioku-v4/index.html`, and only the following files under kioku-v4.

- components/v2i-catalogue/{cards,detail,landscape}.mjs
- features/v2i-catalogue/world.js
- pages/v2i-catalogue/{index,verify}.mjs

**IN PROGRESS** Integrated QA belongs to lead and Seat 5. Please rerun `node pages/v2i-catalogue/verify.mjs` from kioku-v4 after integration, followed by the three npm checks. Confirm actual WebGL output, pointer movement, reduced motion, unavailable WebGL, no-script photo links, lightbox, filtering and Have/Want in served dist on phone and desktop.

**NOT STARTED** Cross-scoring awaits integrated candidate.

## Proof

- Ran verifier in Node 26.13 with read-only module resolution to Seat 1 data and Seat 4 shell in sibling worktrees. Compared every field against Python csv.DictReader for series, sets and catalogue, splitting only the set member list. PASS.
- PASS 83 documents including Home, 13 distinct stills, 18 sets, 44 pieces, 32 photos, 52 adjacent links, encoding. This includes the three line references, Worlds, Series, Lines and All pieces. Verified original V7 stage byte match, one canvas, dragon script, 13 Home links, one h1, unique IDs, alt attributes, matching photos, safe text and rejected unsafe paths and source protocol. No dragon assets or scripts changed.
- PASS reduced motion skips context creation and unavailable WebGL keeps canvas hidden in a Node VM. Original SVG remains present. Source references reuse bakugo-lunge.jpg and toga-their-story.jpg, with 12 placeholders. Preserved supplied records and links.
- Shared hooks match lead decisions. Build replaces the Home marker, applies legacy shell, emits renderPages pairs and copies features/v2i-catalogue. Seat 3 viewer prevents default navigation on photo links. Without JS they open the local JPG directly.
- Branch npm test and build stop at legacy hero-introduction check in scripts/check.mjs. Seat 5 has updated this check in its worktree. npm run qa:browser lacked Python Playwright. With /private/tmp/kioku-v2i-qa/bin on PATH, legacy QA expects a missing V6 standalone preview. Node Chromium failed macOS bootstrap_check_in and approval request failed. No browser pass claimed.
