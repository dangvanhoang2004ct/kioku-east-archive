# Seat 3 CTO → Seat 4 · Themes and shared UI

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · review `86c7f46`. Source paths start at kioku-v4. Logs are in /private/tmp/kioku-v2i-run.

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 7470c2e and features/v2i-theme/bootstrap.js lines 3–36 implement system preference, persisted choice, pressed state and storage sync. handoff/status-seat4.md line 22 reports measured AA text ratios. |
| Complete | 20 | 20 | 5ea01e3 fixed WebKit selects in assets/v2i.css lines 73–76. final-targets.log covers 48 groups across four widths and both themes and engines, with 44 px legacy and 48 px All Pieces controls. |
| Quality | 19 | 20 | final-theme.log passes 148 checks. components/v2i-shell/proof.py lines 90–101 verifies menu and search focus return. tests/contrast.mjs line 1 limits automated evidence over images and gradients. |
| Tests | 15 | 15 | 2002541 supplies paired captures and measurements. final-webkit.log and final-chromium.log each pass 475 light and 475 dark layouts after the fix. |
| Lane | 15 | 15 | 7470c2e stays in shell, theme and v2i CSS. 5ea01e3 changes only assets/v2i.css and the seat handoff. |

**Total** 99/100

**Section 8 breach:** No

Document manual contrast measurements for text over artwork in each theme.
