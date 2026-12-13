# KIOKU v2i implementation plan

## Start and scope

- Draft PR #10 is open at `f558ee561d8a9ce44a704637a6eef11612145156` on `feature/kioku-river-guardian-v6-longform-preview-20261118`. The integration branch is `kioku/v2i`. Five workers report to a separate lead.
- Reference bundle is at `/private/tmp/kioku-v2i-input/kioku-ban-giao`. The repo governing instructions are at `/Users/dangvanhoang/Documents/ChatGPT/kioku 2/AGENTS.md`. V7 has seven tracked HTML files at the site root. Preserve those URLs and functions. Use readable modules and components for the new routes.
- The CSVs contain 44 rows and 32 photo references, backed by 30 cut files. Use the supplied data and document missing or duplicated photos. The reference has 94 routes, plus the existing `work.html` route preserved by the port.
- V7's site structure and legacy behavior take precedence where the reference differs. The user directly requested the new anime-first Home, so baseline assertions that require maker discovery on Home must move to the actual legacy reference and search journeys.
- Keep actual inventory isolated from both the owner's catalogue and legacy manufacturer references. Shop presents the supplied sale prices. Missing condition, provenance, or photo information must not imply verified availability. No checkout. Keep known gaps and unresolved Bakugo links as supplied.
- Preserve the original V7 dragon files, rig, materials, stage fallback and controls. No deployment, Cloudflare changes, remote photos, paid tools, or push to main. Internal seat merges target only `kioku/v2i`.

## Frozen contracts

- Routes use the reference names, including `series.html`, `anime-<slug>.html`, `set-<slug>.html`, `piece-<slug>.html`, `pieces.html`, `collection.html`, `news.html` and the four exact article filenames, `shop.html`, `worlds.html`, `lines.html` and the three line filenames. Existing `work.html`, Finder, About, Journal and Condition Guide URLs keep their behavior. My Collection appears on `collection.html#my-collection`.
- `data/v2i/index.js` exports `series`, `sets`, `figures`, and `stock` as arrays. Use the CSV keys exactly, including `series_names_in_data`, `3d_world`, and `sale_price_vnd`. Only set `pieces` is converted from a pipe-separated string to a slug array. Preserve blank strings and source strings. Consumers construct photos as `./assets/img/v2i-photos/<photo>`. Find sets by the exact series name and route to the CSV `page`.
- `pages/v2i-catalogue/index.mjs` and `pages/v2i-utilities/index.mjs` each expose a named synchronous `renderPages()` returning iterable pairs `[filename, html]`. Lead's build calls both and writes them alongside copied legacy pages. The source Home template may use a single `<!-- KIOKU_ANIME_INDEX -->` build marker, replaced with HTML from the named `renderHomeIndex()` export in the catalogue module. Work directly against served `dist`.
- `components/v2i-shell/index.mjs` exports `renderPage({title, description, main, scripts = []})`, taking inner main HTML and relative module URLs. Shell loads `assets/site.css`, `assets/v2i.css`, and the theme/bootstrap plus V7 shared site JS. It retains existing nav/search hooks and exposes theme control via `[data-v2i-theme-toggle]`. Use `[data-v2i-have="<slug>"]`, `[data-v2i-want="<slug>"]`, `[data-v2i-collection]`, `[data-v2i-lightbox-src]` and `[data-v2i-filter]` controls. Seat 3 publishes `features/v2i-utilities/index.js`, loaded on all built pages as a module. Coordinate finer selectors in the plan comments.
- Root theme is `html[data-theme="light"]` or `html[data-theme="dark"]`. Theme key is `kioku.v2i.theme`. Have uses `kioku.have.v1`. Want reuses `kioku.editorial.saved.v3` through the V7 saved helpers and coexists with legacy reference IDs.
- CSS tokens are `--kx-blue: #2936A3`, `--kx-ink: #15182A`, `--kx-gold: #d9bf86`, `--kx-line`, `--kx-soft`, `--kx-mute`, and `--kx-card`. Shared type is Shippori Mincho and Noto Sans with offline fallbacks. Use `kx-` names, 700px and 960px layout breakpoints, and a content width capped at 1180px with 16px phone gutters. The original Shelf Echo logo and dragon provide the primary art. The catalogue uses a compact anime index, a wide series scene, and large photos on individual piece pages.

## Work order and evidence

1. The lead commits this plan and all five tasks before code edits, then branches each worker from that checkpoint on V7.
2. All seats work in parallel. Workers write their own `handoff/status-seatN.md`, newest first, and add proof links. Send cross-file requests to the lead for `handoff/requests-seatN.md`. The lead owns and answers `handoff/plan-comments.md`. Workers send proposed entries in their status report so the lead can serialize shared edits.
3. The lead owns `kioku-v4/scripts/build.mjs`, any separate integration module under `kioku-v4/scripts/v2i-build*.mjs`, `kioku-v4/dang-lam.md` and the lead handoff files. The lead merges the five worker branches into `kioku/v2i` and runs `npm run test`, `npm run build`, and `npm run qa:browser` from `kioku-v4`. Seat 5 then completes the integrated per-page review.
4. Each original seat scores the other four using §12.4 and its own files under `handoff/scores/seatN-scores-seat*.md`. Score owner requirements and plan 30, completeness 20, UX 20, tests and proof 15, scope 15. Unsupported criterion scores zero, §8 breach caps the score at 40 and fails. At least 90 average and every criterion at least half credit are required. Rework on the owning branch, merge, rerun QA and have the two lowest scorers rescore disputed criteria. The lead writes `handoff/scores/summary.md`.
5. With all five seats passing, the lead pushes `kioku/v2i` and opens a draft PR against the verified V7 branch. The PR body includes the score summary. Stop after verifying the draft.

## Seat 1 · Catalogue data and photos

- Assignment: light, low reasoning, GPT-6.3 Astra.
- Branch: `kioku/v2i-seat1`.
- Owns: `kioku-v4/data/v2i/**`, `kioku-v4/assets/img/v2i-photos/**`, `kioku-v4/scripts/verify-v2i-data.mjs`, `handoff/status-seat1.md`, and its four score reports.
- Needs: CSV and photo package. Publish the data modules early for seats 2 and 3.

1. Port 13 series, 18 sets, 34 figure records, and 10 shop records into readable modules. Prove field fidelity against the three CSVs, including unknown facts, unconfirmed line text, source links, and all four newly identified titles.
2. Copy supplied individual crops as referenced and provide an audit of reused images and missing photographs. Prove every available reference resolves and list the 12 records without a photo.
3. Add a data verifier with counts, referential integrity, stock/reference separation, and absence of any non-sale price fields. Cite commands and their output.

**Done when** 44 unique slugs, every piece has one valid set, all 32 CSV photo references resolve, and no newly asserted facts or edits to the source Sheet.

## Seat 2 · Catalogue browse and detail pages

- Assignment: heavy, medium reasoning, GPT-6.3 Astra.
- Branch: `kioku/v2i-seat2`.
- Owns: `kioku-v4/index.html`, `kioku-v4/pages/v2i-catalogue/**`, `kioku-v4/components/v2i-catalogue/**`, `kioku-v4/features/v2i-catalogue/**`, `kioku-v4/assets/img/v2i-worlds/**`, `handoff/status-seat2.md`, and its four score reports.
- Needs: Seat 1 data, seat 3 interaction selectors, and seat 4 shell and styles. Use the contracts below until those modules land.

1. Rewrite the Home catalogue area as anime names only and preserve the original dragon stage markup, script and asset path. Prove there are 13 working anime links and a single original dragon canvas.
2. Implement Series, all 13 anime, 18 set and 44 piece pages, All Pieces plus Worlds and line reference pages. Expose an iterable of filename and full HTML pairs. Prove the full route graph, single h1, alt text, safe output encoding, and previous/next handling.
3. Implement series-specific banner visuals and progressive 3D enhancement with a still fallback, using original imagery drawn in code or supplied assets. Prove reduced-motion and missing-WebGL behavior. Keep static photos available without script.

**Done when** Catalogue navigation works end to end with real CSV content and individual photos or placeholders. Home has no figure art. No dragon scripts or assets change.

## Seat 3 · Search, collection, Notes and Shop

- Assignment: heavy, medium reasoning, GPT-6.3 Astra.
- Branch: `kioku/v2i-seat3`.
- Owns: `kioku-v4/collection.html`, `kioku-v4/pages/v2i-utilities/**`, `kioku-v4/components/v2i-utilities/**`, `kioku-v4/features/v2i-utilities/**`, `kioku-v4/features/shared/site.js`, `handoff/status-seat3.md`, and its four score reports.
- Needs: Seat 1 data, seat 2 page and markup contracts, seat 4 shell and styles.

1. Extend the existing global search to series and pieces while retaining maker/line reference results. Prove query, empty results, Esc, focus restoration, and correct links from legacy and new pages.
2. Add have/want, All Pieces filtering, and accessible photo lightbox. Extend collection.html with My Collection while preserving its existing filter, compare, saved and URL-state behaviors. Prove persistence on reload and legacy saved IDs surviving the change.
3. Build Shop and the five Notes routes. Prove ten separate shop records, exact sale prices from source, missing facts/photos handled, and no checkout or unverified availability claims.

**Done when** A user can search, filter, open and zoom pieces, then mark Have/Want and see it after reload. The original references and seven legacy journeys remain accessible.

## Seat 4 · Themes and shared presentation

- Assignment: heavy, medium reasoning, GPT-6.3 Astra.
- Branch: `kioku/v2i-seat4`.
- Owns: `kioku-v4/components/v2i-shell/**`, `kioku-v4/assets/v2i*.css`, `kioku-v4/features/v2i-theme/**`, `handoff/status-seat4.md`, and its four score reports.
- Needs: Agree on selectors with seats 2 and 3. Publish shell and CSS early. Lead applies shell assets to other existing HTML files at build time.

1. Implement color and semantic tokens, root theme bootstrap and accessible light/dark toggle. Prove persistence, prefers-color-scheme default, and WCAG AA with measured colors in both themes.
2. Build common nav/footer, search dialog markup, and shared components/styles for the chapter index, catalogue cards, photo galleries, listings, tool panels and all interaction states. Prove keyboard focus, menu, 44px targets, dialog readability and no overflow at 360, 375, 390 and 430px.
3. Check styling against the V7 dragon and seven legacy screens. Include paired light/dark screenshots of representative routes and list any gaps for their owners.

**Done when** Single coherent presentation across catalogue and reference flows, mobile navigation works, and themes meet contrast and focus criteria without changing dragon code or assets.

## Seat 5 · Page-by-page QA and regression coverage

- Assignment: heavy, medium reasoning, GPT-6.3 Astra.
- Branch: `kioku/v2i-seat5`.
- Owns: `kioku-v4/tests/**`, `kioku-v4/scripts/check.mjs`, `kioku-v4/scripts/verify-v2i-output.mjs`, `handoff/review/**`, `handoff/status-seat5.md`, and its four score reports.
- Needs: Integration candidate from lead. Write tests while branches implement. Report each issue to its owner in the plan comments or via the lead.

1. Update obsolete baseline assertions for the new Home and test the seven legacy journeys on the actual served build, retaining dragon and inventory protection. Prove test output and list what each flow covers.
2. Implement output validation and browser checks for route graph, 44 pieces, known unknowns, price scope, titles, images, unique IDs, mobile widths, keyboard, light/dark, no WebGL, reduced motion and console errors. Save repeatable commands and results.
3. Review every built page individually against sections 2, 3, 6, 8 and 10. For every route record results and send failures with reproduction and owner. Recheck corrected routes on the merged candidate.

**Done when** Every built route appears in a review matrix, failures are attributed, and claims have actual browser or automated evidence.

## Named Codex seats for the final acceptance round

The owner assigned the existing CFO, CMO, CTO, COO and CCO profiles to the final KIOKU acceptance and independent cross-score. Keep the five branch numbers aligned to the established profiles. The previously merged implementation and test evidence remain the starting point. Each profile runs GPT-6.3 Astra under its own existing seat data and authentication. Low and Medium apply to this final round.

| Branch seat | Existing role | Workload | Reasoning | Practical final check |
|---|---|---|---|---|
| 1 | CFO | Light | Low | Đối chiếu 10 giá bán, tách hàng bán khỏi bộ sưu tập, xác minh nguồn và trường chưa biết. Chạy verifier CSV và ghi dữ liệu còn thiếu. |
| 2 | CMO | Light | Low | Rà nhận diện KIOKU, tên 13 anime trên Home, tiếng Anh và độ chính xác của Notes. Xem ảnh chụp hai giao diện ở Home, trang mẫu và Shop. Ghi lỗi có đường dẫn, bằng chứng và mức độ. |
| 3 | CTO | Heavy | Medium | Rà buộc dữ liệu vào các route, tìm kiếm, Have/Want, localStorage, build và bảo toàn mã/mô hình rồng V7. Xác nhận luồng cũ còn dùng được và chỉ rõ hồi quy có thể tái hiện. |
| 4 | COO | Heavy | Medium | Rà trải nghiệm mobile, điều hướng, theme, tương phản, bàn phím, nút chọn và fallback 3D. Đối chiếu Chromium/WebKit và ghi ca nào cần chỉnh. |
| 5 | CCO | Heavy | Medium | Kiểm ma trận nghiệm thu từng trang, điều kiện giữ điểm, ảnh/chữ/giá có căn cứ và ranh giới draft-only. Đối chiếu 95 route và kết quả 1.034 ca mỗi engine. |

Each role records its final check in `handoff/roles/<role>.md` and scores four other lanes in the existing score filenames. These reports supplement the completed implementation and review evidence. The lead assigns corrections back to the owning branch if the score or acceptance fails.
