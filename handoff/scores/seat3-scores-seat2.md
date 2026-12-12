# Seat 3 CTO → Seat 2 · Catalogue

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · review `86c7f46`. Source paths start at kioku-v4. Logs are in /private/tmp/kioku-v2i-run.

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 8e9240d and pages/v2i-catalogue/index.mjs lines 20–26 and 85–114 provide the names-only index and CSV-driven hierarchy. verify.mjs lines 16–21 preserve the V7 stage. |
| Complete | 20 | 20 | Reran pages/v2i-catalogue/verify.mjs lines 47–87. All 83 documents including Home passed with 18 sets, 44 pieces, 32 photos and 52 adjacent links. |
| Quality | 19 | 20 | features/v2i-catalogue/world.js lines 69–82 retain the still. Both final browser logs pass 14 cases per fallback mode and both themes. Distinct stills are verified, but scene legibility across all 13 artworks lacks paired visual proof. |
| Tests | 15 | 15 | pages/v2i-catalogue/verify.mjs lines 80–99 passed encoding and fallback checks locally. tests/journeys.mjs lines 154–181 passed the One Piece journey in both engines. |
| Lane | 15 | 15 | 8e9240d touches index.html and catalogue components, features and pages only. Lead build adjustment 6b82094 stays separate. |

**Total** 99/100

**Section 8 breach:** No

Add a light and dark contact sheet for the 13 stills to review text against each background.
