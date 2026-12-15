# Seat 5 · Page-by-page QA and regression coverage

Read `/private/tmp/kioku-v2i-input/kioku-ban-giao/CODEX_HANDOFF.md` and `/private/tmp/kioku-v2i-input/kioku-ban-giao/README.md`, then `/Users/dangvanhoang/Documents/ChatGPT/kioku 2/AGENTS.md`. Read `handoff/PLAN.md` and confirm READY in `handoff/status-lead.md` before code edits. Work from the planning checkpoint based on Draft PR #10 head `f558ee561d8a9ce44a704637a6eef11612145156`, on your pre-created branch `kioku/v2i-seat5`. Use GPT-6.3 Astra with medium reasoning (heavy work).

Own only `kioku-v4/tests/**`, `kioku-v4/scripts/check.mjs`, `kioku-v4/scripts/verify-v2i-output.mjs`, `handoff/review/**`, `handoff/status-seat5.md` and your scorer files. Send integration and contract requests to the lead in your status file. Commit your work on your branch and give the lead the commit SHA, proof, and remaining dependencies. Do not stage other seats' files. Source read and implementation are authorized. Never deploy, push, merge branches, install paid tools, or change settings. Never invent makers, lines, prices, stock, or any other facts.

1. Update obsolete baseline assertions for the new Home and test the seven legacy journeys on the actual served build, retaining dragon and inventory protection. Prove test output and list what each flow covers.
2. Implement output validation and browser checks for route graph, 44 pieces, known unknowns, price scope, titles, images, unique IDs, mobile widths, keyboard, light/dark, no WebGL, reduced motion and console errors. Save repeatable commands and results.
3. Review every built page individually against sections 2, 3, 6, 8 and 10. For every route record results and send failures with reproduction and owner. Recheck corrected routes on the merged candidate.

Done when Every built route appears in a review matrix, failures are attributed, and claims have actual browser or automated evidence.

Stop after your implementation handoff. When the lead gives you the integrated candidate, score the other four seats in §12.4 with criterion evidence, then reassess if requested. Report DONE / IN PROGRESS / BLOCKED / NOT STARTED.

## Final acceptance

Use the established CCO profile with GPT-6.3 Astra and Medium reasoning for the final acceptance work in PLAN.md. Record your practical finding and score the four other branches.
