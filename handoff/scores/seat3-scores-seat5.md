# Seat 3 CTO → Seat 5 · QA and page review

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · review `86c7f46`. Source paths start at kioku-v4. Logs are in /private/tmp/kioku-v2i-run.

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 487e5f8 adds output checks for dragon integrity, sale prices and photos (tests/output.py lines 86–108 and 160–190). tests/journeys.mjs lines 183–190 registers seven legacy journeys plus catalogue. |
| Complete | 20 | 20 | 86c7f46 handoff/review/matrix.md matches all 95 dist filenames. Independently counted 1,034 distinct passes per engine in final-chromium.log and final-webkit.log with matching per-route totals. |
| Quality | 19 | 20 | 2a5bfdb corrects field measurement and WebKit navigation. tests/browser.mjs lines 90–115 measures mobile targets and visible skip focus. First focus alone leaves subsequent tab order unproven. |
| Tests | 14 | 15 | 2a5bfdb corrects Work fallback and valid detail checks and waits for fonts. handoff/review/integrated.md lines 35–43 preserves reproduction. tests/journeys.mjs lines 164–173 checks a legacy favorite count after reload without asserting its exact ID there. |
| Lane | 15 | 15 | 487e5f8 and 2a5bfdb are confined to checks, tests and QA handoffs. 78bb20a records the final review. The CSS fix belongs to seat 4 in 5ea01e3. |

**Total** 98/100

**Section 8 breach:** No

Assert the exact saved reference slug alongside Yamato after reload and follow keyboard focus beyond the skip link.
