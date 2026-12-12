# Seat 5 → Seat 3 · Search, collection, Notes and Shop

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · Review `86c7f46` · Logs under `/private/tmp/kioku-v2i-run`

**Section 8 breach:** No

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 83248a4 extends search and collection marks. components/v2i-utilities/shop.mjs:1–28 reads stock and sale_price_vnd only and labels availability and condition unverified. |
| Complete | 20 | 20 | pages/v2i-utilities/index.mjs:6–24 emits Shop, Notes and the four articles in notes.mjs:9–58. tests/output.py:159–169 and final-static.log verify the ten stock links and sale values. |
| Quality | 19 | 20 | tests/journeys.mjs:30–43,154–179 and both final browser logs cover focus return, modal Escape, retained legacy favorite, Have/Want reload and filtering at seven widths. The modal journey stops short of keyboard zoom. |
| Tests | 14 | 15 | handoff/status-seat3.md:15–17 records the CSV comparison and DOM checks. Both final logs pass the collection and anime-one-piece journeys. The dedicated Shop comparison lives in temporary storage. |
| Lane | 15 | 15 | git diff 4e147d8..beca33c from the merge base with cc82751 confirms scope. 83248a4 stays within collection.html, features/shared/site.js and the utilities modules plus the seat handoff. |

**Total 98/100**

Retain the CSV-to-visible-listing comparison as a repository test and exercise zoom by keyboard before Escape.
