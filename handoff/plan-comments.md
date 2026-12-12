# Plan comments and decisions

- Lead: The CSV count of 32 photo references controls. Preserve 12 placeholders, and document any reused photo.
- Lead: The port retains all V7 routes and functions, including `work.html`. My Collection is added to the legacy Collection URL so existing deep links keep their behavior.
- Seat 4 requested `applyLegacyShell(html)` in the build. Accepted. The lead calls it on all seven legacy pages after Home marker replacement. Generated routes already use the shell.
- Seats 2 and 3 asked for filter and lightbox hooks. Use `select[data-v2i-filter]` with series slugs, `[data-v2i-query]`, `[data-v2i-mine]`, `[data-v2i-piece][data-v2i-series]`, `[data-v2i-count]` and `[data-v2i-empty]`. Seat 3 may also support `[data-v2i-filter-count]` if already wired. Use `data-v2i-lightbox-src` and `data-v2i-lightbox-alt` plus the agreed Have/Want hooks.
- Seats 2 and 3 have requested shared component styling. Seat 4 owns the shared selectors listed in the seat status files, including a constrained dialog image, scrolling search results and filtered `[hidden]` elements. Seat 3 keeps the Saved shortcut focused on V7 reference records.
- The lead will record worker commits if the worktree sandbox prevents Git metadata writes. Continue authoring and verification on your own branch and list the exact staged candidates in your status.
- Seat 5 can use the Playwright venv at `/private/tmp/kioku-v2i-qa` once available, or its existing bundled Node installation. Keep the standard `npm run qa:browser` entry point.
- Lead integration, `640968e`: all 95 routes pass static validation. Initial Chromium and WebKit journeys found the Work test opened the bare `work.html` fallback but asserted against a figure-line detail. The preserved V7 route requires `?ref=ichiban-kuji` for that detail. Seat 5 owns a test correction that covers both the legacy fallback and valid deep link.
- Lead reproduced WebKit keyboard navigation on About. Option+Tab focuses the skip link and then Home, both with a visible 2px ring. Chromium uses Tab. Seat 5 corrected the browser-specific test key and measured form controls directly.
- Lead confirmed a real mobile issue after opening Collection filters. WebKit maker, line and sort selects measured 23px high at 360 and 430px. Chromium measured 44px. Seat 4 owns the CSS fix and Seat 5 verifies the open disclosure.
- The publish commit will use `[CF-Pages-Skip]` to suppress the Cloudflare Pages Git-triggered build while opening the requested draft PR.
- Owner clarification: use the five established Codex roles, CFO, CMO, CTO, COO and CCO, for final verification and cross-scoring. They take over the numbered lanes already integrated. CFO and CMO have focused Low reviews. CTO, COO and CCO have Medium reviews. All use GPT-6.3 Astra.
