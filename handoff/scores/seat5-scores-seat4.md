# Seat 5 → Seat 4 · Shared shell and themes

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · Review `86c7f46` · Logs under `/private/tmp/kioku-v2i-run`

**Section 8 breach:** No

| Criterion | Score | Maximum | Evidence |
|---|---|---|---|
| Requests | 30 | 30 | 7470c2e supplies shell and theme bootstrap. tests/browser.mjs:121–128 checks theme state and persistence. handoff/status-seat4.md:22–23 documents measured palettes and menu behavior. |
| Complete | 20 | 20 | handoff/review/matrix.md:9–103 and both final logs cover all 95 routes in light and dark. 5ea01e3 resolves the WebKit select height issue. final-targets.log confirms 44 px Collection and Condition Guide fields and 48 px All Pieces. |
| Quality | 19 | 20 | final-theme.log reports 148 checks with zero geometry or contrast failures. tests/browser.mjs:106–117 checks visible skip focus on every layout. That check alone cannot establish focus visibility on every subsequent control. |
| Tests | 14 | 15 | components/v2i-shell/proof/ contains paired Home, Work, search and Ai Hoshino captures. handoff/status-seat4.md:22–23 and final-theme.log support measured contrast on representative screens, with narrower coverage than the layout sweep. |
| Lane | 15 | 15 | git diff 4e147d8..5ea01e3 from the merge base with cc82751 confirms scope. 7470c2e and 5ea01e3 stay within shared v2i CSS, shell and proof files, theme features and the seat handoff. |

**Total 98/100**

Extend keyboard traversal through the last footer control and retain a paired Shop capture.
