# Seat 5 → Seat 1 · Catalogue data and photos

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · Review `86c7f46` · Logs under `/private/tmp/kioku-v2i-run`

**Section 8 breach:** No

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | scripts/verify-v2i-data.mjs:44–69 checks unique set membership, aliases, 16 unknown pairs, nine unconfirmed lines and the four newly identified titles. final-data.log confirms all counts. |
| Complete | 20 | 20 | final-data.log:1–10 reconciles 13 series, 18 sets, 34 figures and 10 stock rows with the CSVs. All 32 references resolve. The Bakugo and Toga reuses and 12 missing photos are documented source limits. |
| Quality | 20 | 20 | 8a39af5 preserves blank facts and separates sale data. tests/output.py:159–190 and final-static.log confirm price scope, per-piece photo assignment and explicit placeholders across the build. |
| Tests | 14 | 15 | Reran scripts/verify-v2i-data.mjs:72–100 with the supplied bundle. All CSV fields and 30 JPEGs matched. The source comparison depends on an optional argument. |
| Lane | 15 | 15 | git diff 4e147d8..f91ac35 from the merge base with cc82751 confirms scope. 8a39af5 changed only data/v2i, owner crops and scripts/verify-v2i-data.mjs plus the seat handoff. |

**Total 99/100**

Make the source argument explicit in the release check so a counts-only run cannot be mistaken for a fidelity check.
