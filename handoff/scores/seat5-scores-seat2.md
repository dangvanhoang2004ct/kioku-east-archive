# Seat 5 → Seat 2 · Catalogue and worlds

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · Review `86c7f46` · Logs under `/private/tmp/kioku-v2i-run`

**Section 8 breach:** No

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | pages/v2i-catalogue/index.mjs:20–24,85 onward emits names linked by series and the browse hierarchy. final-rig.log and handoff/review/integrated.md:17 confirm retained dragon geometry and controls. |
| Complete | 20 | 20 | Reran pages/v2i-catalogue/verify.mjs at 8e9240d content on the candidate. It passed 83 documents including Home, 13 distinct stills, 18 sets, 44 pieces, 32 photos and 52 adjacency links. |
| Quality | 19 | 20 | features/v2i-catalogue/world.js:69–103 keeps SVG on motion restriction or context loss. final-chromium.log and final-webkit.log pass both fallback modes on all 14 routes at 390 px. Wider fallback layouts lack equivalent coverage. |
| Tests | 14 | 15 | The catalogue verifier passed encoding and simulated WebGL failure. tests/journeys.mjs:154–163 exercises One Piece → set → Yamato in both final logs. There is no equivalent pointer-response assertion for every world. |
| Lane | 15 | 15 | git diff 4e147d8..24d290a from the merge base with cc82751 confirms scope. 8e9240d covers index.html and the catalogue components, pages and features. Lead handled build integration in 6b82094. |

**Total 98/100**

Add a rendered pointer and context restoration check on a wide anime page.
