# Lead status

- DONE — CFO, CMO, CTO, COO and CCO ran GPT-6.3 Astra and each returned four independent scores. All five lanes passed §12.4, with means from 97.75 to 99.75. [Summary](scores/summary.md)
- DONE — Integrated all five seat branches and verified candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc`. The Work tests cover the original fallback and a valid reference URL. WebKit uses Option+Tab for full link navigation, and phone select targets measure 44–48 px.
- DONE — `npm run test` and `npm run build` passed. All 95 routes passed the static audit. `npm run qa:browser` passed 1,034 scenarios each in Chromium 160.0.8195.19 and WebKit 27.2. The separate 148 theme checks and 48 mobile select measurements passed. [Per-route review](review/matrix.md)
- DONE — Exact CSV comparison passed for 44 records. All 30 crops match the source archive. The CSV references them 32 times, with 12 placeholders. Unknown facts and the supplied Bakugo links were preserved.
- PLAN READY — Started from V7 Draft PR #10 head `f558ee561d8a9ce44a704637a6eef11612145156` on `feature/kioku-river-guardian-v6-longform-preview-20261118`.
- Release scope — Draft PR into the V7 branch for owner review. The publication commit includes the Cloudflare Pages skip prefix.

## Production follow-up — Round-35 restoration

Production before PR #23 served the Round-35 Dual-Realm scene from main commit `9ff902b`. The v2i branch started from the older V7 checkout and retained its renderer, which restored an older visual presentation during the initial deployment. The correction uses the prior Production Round-35 renderer, model, textures, and Water / Coral Flight controls with the v2i catalogue. The Round-35 GLB and renderer match the previous deployment byte for byte.
