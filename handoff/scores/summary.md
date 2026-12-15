# KIOKU v2i cross-scoring

Four independent reports per seat. Each criterion met its minimum and no Section 8 breach was recorded.

| Seat | Work | Independent scores | Average | Result |
|---|---|---|---:|---|
| CFO (1) | Data and photos | [100](./seat2-scores-seat1.md), [100](./seat3-scores-seat1.md), [100](./seat4-scores-seat1.md), [99](./seat5-scores-seat1.md) | 99.75/100 | PASS |
| CMO (2) | Catalogue pages | [98](./seat1-scores-seat2.md), [99](./seat3-scores-seat2.md), [99](./seat4-scores-seat2.md), [98](./seat5-scores-seat2.md) | 98.50/100 | PASS |
| CTO (3) | Search, collection, Notes and Shop | [97](./seat1-scores-seat3.md), [97](./seat2-scores-seat3.md), [99](./seat4-scores-seat3.md), [98](./seat5-scores-seat3.md) | 97.75/100 | PASS |
| COO (4) | Themes and shared UI | [98](./seat1-scores-seat4.md), [99](./seat2-scores-seat4.md), [99](./seat3-scores-seat4.md), [98](./seat5-scores-seat4.md) | 98.50/100 | PASS |
| CCO (5) | Page review and QA | [97](./seat1-scores-seat5.md), [99](./seat2-scores-seat5.md), [98](./seat3-scores-seat5.md), [98](./seat4-scores-seat5.md) | 98.00/100 | PASS |

## Verified build

- Product candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc`. Static review of 95 routes and preservation of the seven legacy URLs.
- `npm run test`, `npm run build`, and `npm run qa:browser` passed. Chromium and WebKit each passed 1,034 scenarios. The final review matrix records each route.
- Source comparison verified 13 anime, 18 sets, 34 collection figures and 10 Shop listings. The 30 owner crops are referenced 32 times. Twelve records display placeholders. Unknown maker and line fields, tentative lines and the supplied Bakugo links remain as documented.
- V7 dragon files match the Draft PR #10 head. Browser QA covered Pause, Play, keyboard input, reduced motion and no-WebGL fallback. The rig check verified ten bones, six materials and a six-second swim.
