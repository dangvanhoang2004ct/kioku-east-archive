# Seat 5 QA record

## Evidence from the planning checkpoint

Run in `kioku-v4` on Seat 5 with Node 26.13 and Python 3.15.

```sh
npm run test
npm run build
node scripts/validate-inventory.mjs
node scripts/validate-rig.mjs
node scripts/verify-v2i-output.mjs --baseline
node tests/render-fixture.mjs
```

- Source test and build exited 0. Seven legacy pages, 10 feature scripts and 31 required files passed. Browser scripts passed syntax checks.
- Inventory schema reported zero physical item records and zero approved. The ten catalogue stock rows remain separate.
- Rig passed with 19,882 vertices, 36,304 triangles, 10 bones, six materials, nine rotation tracks and a six-second swim. Model and renderer SHA-256 matched the planning checkpoint.
- Baseline validator printed `7 routes, 0 failed`. Supplying Seat 1 data to the full audit of the old build correctly reported 89 failures including the old Home and 88 missing routes.
- Pre-integration fixture printed `95 routes, 0 failed` and `Negative control PASS: duplicate ID and damaged photo rejected`. The [matrix](matrix.md) now records the integrated run. See [integrated results](integrated.md). This helper reads sibling worktrees at execution time, renders templates into a disposable test directory and checks the resulting HTML. It requires the original Seat 5 worktree layout and seven-page dist. Its inputs can change. It does not exercise the lead's build or load feature code in a browser.
- 44 piece pages, 34 figures and 10 stock listings, 16 unknown maker/line pairs, nine tentative lines, 32 photo references and 12 placeholders were checked against the data module. The handoff’s 34-photo target conflicts with the supplied files. Seat 1 owns source fidelity. The two repeated crops are bakugo-lunge.jpg and toga-their-story.jpg. Keep the original Bakugo links pending owner review.

## Browser and candidate reproduction

Use a host with loopback and browser launch access. These commands use the existing project Playwright environment. The Python launcher serves dist and passes its bundled Node driver to the browser tests. A locally resolvable Node Playwright package also works when the Python package is absent.

```sh
export PATH="/private/tmp/kioku-v2i-qa/bin:$PATH"
export PLAYWRIGHT_BROWSERS_PATH=/private/tmp/kioku-v2i-browsers
# Only on the seven-route checkpoint
npm run qa:browser -- --baseline
# On the integrated candidate
npm run test
npm run build
node scripts/verify-v2i-data.mjs /private/tmp/kioku-v2i-input/kioku-ban-giao
node scripts/verify-v2i-output.mjs
npm run qa:browser
KIOKU_BROWSER=webkit npm run qa:browser
```

**BLOCKED** Baseline browser command exited 1 before navigation. Binding 127.0.0.1 returned PermissionError errno 1. Chromium launch also failed with permission denied and WebKit aborted in the sandbox. Escalation returned “approval request failed”. Lead owns host execution. No browser pass, contrast result or screenshot is claimed.

| Journey | Assertions implemented in [journeys.mjs](../../kioku-v4/tests/journeys.mjs) |
|---|---|
| Home | Menu Enter and Escape, maker search, empty state, focus restoration, one canvas, conditional pause, arrow input and resume |
| Collection | Six references, maker filter, sort and query URL state, reload, reset, saved-only persistence, fourth comparison rejected and table opened |
| Finder | Maker, display and packaging preferences, recommendations, accessories guidance and first detail destination |
| Work | Bare missing-reference screen, Collection return link, explicit Ichiban Kuji detail, zoom open and close |
| Condition Guide | Local note with no box, copy feedback or manual fallback, Chromium clipboard when permitted, text export content |
| Journal | Heading, two editorial sections and Condition Guide link |
| About | Heading, two editorial sections and Collection link |
| Added catalogue | Series and piece search, set lightbox, detail, Have and Want after reload, saved reference coexistence and series filtering |

Flows run at 320, 360, 375, 390, 430, 768 and 1440 pixels. Every route gets 360, 375, 390, 430 and 1440 layout checks, with both themes on the candidate. Checks include skip-link focus with WebKit Alt+Tab or Chromium Tab, negative tab indices, target dimensions, overflow, images, console errors and solid-background text contrast. Gradients, full keyboard traversal, actual orbit movement and visual quality need manual review. Home and anime routes get separate reduced-motion and WebGL-disabled runs.

Each browser failure prints route, width, scenario and initial owner. Reproduce by rerunning the same engine and inspecting the indicated route. Assign shared presentation to Seat 4, catalogue templates and worlds to Seat 2, utilities to Seat 3, data to Seat 1 and build wiring to the lead. Recheck corrected pages and replace pending entries only against an identified integrated SHA.
