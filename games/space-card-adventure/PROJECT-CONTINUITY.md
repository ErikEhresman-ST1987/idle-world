# Project continuity — Space Card Adventure

**December 17, 2026 · Planning complete · Implementation awaiting authorization**

[Goal Box](GOAL-BOX.md) governs the intended experience. [Foundation](PROJECT-FOUNDATION.md) governs gameplay and technical decisions. [B01–B06 research](research/card-mechanics-balancing.md) retains supporting evidence and superseded experiments.

## Current checkpoint

Repository `ErikEhresman-ST1987/idle-world`, branch `main`, directory `games/space-card-adventure/`. GitHub Pages is the intended host. The folder name is provisional. The last pre-Foundation checkpoint is [06bb6ee](https://github.com/ErikEhresman-ST1987/idle-world/commit/06bb6eee307bdbef6a2d8d9ac95ca2542ed816e9).

The approved planning documents and research are the starting point. No game code, production cards, AI, launcher entry, deployment or playtest results exist for this game. Keep the launcher, other games, their caches and saves untouched during isolated development.

## Decisions to preserve

- Build a competitive mission race with collectible progression. Players choose their personal deck, obstacles and missions. Randomness belongs in starter collections, packs and shuffles. Earlier preset-deck and automatically assembled match-deck proposals were discarded.
- Use one renewable allowance for drawing and playing. The first test uses 24 personal cards, 12 obstacles, five missions, a six-card hand and six spending points. These values may change after complete matches.
- The rival can respond to a mission even during the human turn, and vice versa. Preserve that interaction when saving or pausing.
- Start with one normal Explorer. Defer general AI tooling and additional opponents until the first match demonstrates useful behavior.

## Proposed first increment — C01

**Can a player build a deck, finish a fair match and identify one change they want to try next?**

Use a reduced original catalog with enough owned copies and alternatives for meaningful choices on both sides. Verify actual deck legality and reachable victory before sizing the catalog. Include deck selection, personal missions, drawing and deployment, obstacle decisions on both turns, scoring, match outcome and restart. Keep test data isolated from future permanent collections. Defer full booster progression, the 84-design catalog and launcher integration.

Before coding, settle the smallest missing rules through a paper walkthrough. Check the first player, minimum ship and crew requirements, temporary effect expiry, whether unused spending can be forfeited, and how to treat selected obstacles left unresolved after an early stop. Define empty-pile behavior and a fair ending when neither player can progress. A failed obstacle can repeat without increasing the overcome count. Check that this cannot indefinitely block a match.

**Verification and stop point.** Inspect the latest branch and preserve its checkpoint before changing files. Test both starting sides, human obstacle selection, AI legality, exact spending, repeat attempts, qualification with insufficient points and sufficient points without qualification. Check interruption during a response and replay without stale state. Smoke-test sibling navigation and saves. Roll back only the isolated game changes if necessary. Stop after a playable match and device feedback. Record what was actually tested and what to keep, modify or remove.

## Conditional follow-up

1. **Collection and replay.** Does winning lead to an interesting deck change? Exercise starter generation, earned packs, multiple decks, duplicate limits and backup recovery. Decide how a fully collected rarity pays out and test overlapping milestone awards.
2. **Card presentation and scale.** Can players recognize six representative designs in hand and inspect them comfortably? Run this review as early as useful, before volume production. Expand content and opponents only where play supports it.
3. **Release readiness.** Verify offline start, resume, update safety, saved collection compatibility and scoped launcher integration on target devices before declaring release readiness.

Combine or reorder follow-up work when evidence warrants it. Keep one handoff here. No gameplay or reusable AI results have been verified yet.

**Next decision:** Authorize C01 implementation after reviewing the remaining rule choices. The current approval covers creation and commit of the planning documents only.
