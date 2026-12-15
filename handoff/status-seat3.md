# Seat 3 · Implementation handoff

## DONE — implementation 83248a48dd116965c800dc45f718c03e3f9dd810

Lead, use the verified local bundle `/private/tmp/kioku-seat3.bundle` (ref `kioku/v2i-seat3`, parent checkpoint 4e147d8) if the shared branch is still at the checkpoint. Implementation and this handoff are committed in the isolated branch copy at `/private/tmp/kioku-seat3-delivery`. The same files are in the assigned worktree. The shared Git index lock was denied and the escalation returned “approval request failed”.

- [Search](../kioku-v4/features/shared/site.js) retains V7 reference links, keyboard shortcuts, menu, and reference-only Saved count. It adds catalogue and Shop piece links, series aliases, empty state and focus return. It restores the incoming My Collection fragment after V7 initializes its URL filters.
- [Collection](../kioku-v4/collection.html) and [controls](../kioku-v4/features/v2i-utilities/index.js) use kioku.have.v1 and V7 favorites for Want. The [viewer](../kioku-v4/features/v2i-utilities/viewer.js) uses native dialog, zoom, arrow scrolling and focus return.
- [Shop](../kioku-v4/components/v2i-utilities/shop.mjs) lists only CSV stock and sale prices. Missing size and maker facts are omitted, four photos have placeholders, and availability and condition are explicitly unverified. [Notes](../kioku-v4/pages/v2i-utilities/notes.mjs) retain historical arrival totals from the reference, independent of the later catalogue additions.

### Proof on temporary cross-seat snapshot

No branches merged. From the Seat 3 root, `bash /private/tmp/seat3-build.sh` assembled local sources in `/private/tmp/kioku-seat3-check`. Logs and harnesses below are local, outside Git.

- `npm run build` including test passed, 95 routes ([build log](/private/tmp/seat3-build.log)). `node scripts/verify-v2i-output.mjs` reported 95 routes, 0 failed ([output](/private/tmp/seat3-output.log)).
- `python3 /private/tmp/seat3-shop.py` compared all ten slugs, titles, detail links, exact displayed VND prices, six photos and four placeholders directly with catalogue.csv and checked for transaction or availability language ([results](/private/tmp/seat3-shop.log)). Both Bakugo records preserved.
- `node interaction.mjs` in the snapshot ran [DOM checks](/private/tmp/kioku-seat3-check/interaction.mjs) with jsdom ([results](/private/tmp/seat3-interaction.log)). Search, no matches, Escape and focus passed on About, Collection, Shop, Notes and All Pieces. Verified 44 → 6 → 1 → 0 through series, text and marked filters. Viewer open, zoom, close and focus passed with dialog methods shimmed. Reload simulation transferred storage to fresh documents. Both Yamato marks, legacy gem saved ID, saved-only filter, fragment, maker, sort URL and three-way compare passed.

## BLOCKED — browser proof and shared branch update

Lead please rerun npm run qa:browser on integrated dist including real reload, native modal Escape, keyboard zoom, mobile widths, themes and seven legacy flows. Loopback bind failed with EPERM ([log](/private/tmp/seat3-browser.log)), Chromium bootstrap_check_in was denied and escalation returned “approval request failed”. DOM checks do not verify native behavior or layout.

## IN PROGRESS — integration dependencies

The checkpoint alone still has a source checker that rejects generated pieces.html and a browser script expecting the missing standalone V6 preview. Use Seat 5 checks, lead build, Seat 1 data, Seat 2 cards.mjs helpers (esc, image, route, link, zoom) and filter attributes, and Seat 4 shell/CSS as in the temporary snapshot. Keep shared/site.js before storefront/catalog.js on Collection and include features/v2i-utilities/index.js on all pages.

## NOT STARTED — §12.4

Awaiting the lead’s integrated candidate before scoring seats 1, 2, 4 and 5.
