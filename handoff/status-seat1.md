# Seat 1 · Implementation handoff

**DONE** Data, photos and [verifier](../kioku-v4/scripts/verify-v2i-data.mjs) in commit `8a39af57a19576ec5ea80476dbbe7fbca079cfd9` on a local copy of `kioku/v2i-seat1` from checkpoint `4e147d8`.

**BLOCKED** The shared Git index denied index.lock creation and escalation failed. Lead, import the Seat 1 branch from `/private/tmp/kioku-seat1.7W7ZXy/seat1.bundle` for integration. The shared worktree also contains the identical unstaged files.

**NOT STARTED** Cross-scoring awaits the lead's integrated candidate. Lead owns integrated tests, build and browser QA.

## Integration

Use [the frozen exports](../kioku-v4/data/v2i/index.js). Filter Shop by stock records, never set kind or quantity. The mha-their-story set includes two figures and toga-masterlise-stock. Match sets by series name, including Still being identified for three blank piece series. Preserve the supplied Bakugo links pending owner review. No Sheet edits or contract changes.

## Proof

From kioku-v4, both `node scripts/verify-v2i-data.mjs` and the full comparison below exited 0. The latter compares every CSV field including source links, blanks, quantities and sale prices, reversing only the pieces array conversion.

```text
node scripts/verify-v2i-data.mjs /private/tmp/kioku-v2i-input/kioku-ban-giao
13 series, 18 sets, 44 unique pieces with one set each. 34 figures, 10 stock. Sale prices only on stock.
16 unknown maker/line pairs, 9 unconfirmed lines, 4 new titles verified.
Reused bakugo-lunge.jpg bakugo-lunge, bakugo-this-is-our-story
Reused toga-their-story.jpg toga-their-story, toga-masterlise-stock
32 references resolve to 30 JPEGs.
Missing (12) gamabunta, katsuyu, manda, godzilla-glowing-back, godzilla-orange-back, tigrex, horned-beast, white-blue-figure, buffaloman, gamabunta-sofubi, jiraiya-kuchiyose, yusuke-urameshi
series.csv matches all fields across 13 rows.
sets.csv matches all fields across 18 rows.
catalogue.csv matches all fields across 44 rows.
30 crops byte-identical to source.
```
