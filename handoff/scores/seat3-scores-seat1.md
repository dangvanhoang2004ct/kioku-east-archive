# Seat 3 CTO → Seat 1 · Data and photos

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · review `86c7f46`. Source paths start at kioku-v4. Logs are in /private/tmp/kioku-v2i-run.

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 8a39af5 and final-data.log match all fields for 13 series, 18 sets and 44 rows including the four new titles. Only 10 stock rows carry sale prices. |
| Complete | 20 | 20 | scripts/verify-v2i-data.mjs lines 43–80 verifies one set per piece and 32 references to 30 files. final-data.log lists all 12 gaps and both reused crops. |
| Quality | 20 | 20 | tests/output.py lines 185–190 and final-static.log confirm correct photos or explicit placeholders on detail routes. Both final browser logs pass the piece layouts in both themes. |
| Tests | 15 | 15 | Reran scripts/verify-v2i-data.mjs with the source bundle. Lines 80–98 passed byte comparison for 30 JPEGs and deep comparison for all three CSVs. |
| Lane | 15 | 15 | 8a39af5 changes only data/v2i, assets/img/v2i-photos and scripts/verify-v2i-data.mjs. f91ac35 records proof. |

**Total** 100/100

**Section 8 breach:** No

Keep the supplied Bakugo links pending owner confirmation. The missing photos and reused crops are documented source limitations.
