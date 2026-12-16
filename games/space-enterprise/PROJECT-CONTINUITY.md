# Space Enterprise — Project Continuity
Updated 2026-12-15. [Canonical template](https://github.com/ErikEhresman-ST1987/module-library/blob/main/planning/project-continuity-base.md).

## PROJECT_IDENTITY
ErikEhresman-ST1987/idle-world, main, games/space-enterprise. [Goal Box v3.1](GOAL-BOX.md), [Foundation v2.1](PROJECT-FOUNDATION.md). Production: https://erikehresman-st1987.github.io/idle-world/games/space-enterprise/.

## CURRENT_DIRECTION
User accepted T01's zones, graphics and interface, but reported that within less than a minute there was nothing to do, with hours of waiting for further progress. Adopt approved Tycoon Adventure: one enterprise linking exploration, commerce, contacts, starship and technology through a developing colony. Hybrid action-driven time plus bounded offline income, job board, interactive navigation, brief illustrated encounters, lasting discoveries, recurring contacts, and regional supply/demand are the high-priority research-derived concepts. Preserve existing colony screens, lightweight graphics, main branch, local/offline delivery and original data. T02 accepted by the operator as super fun, but limited; operator requested continuation. T03 adds depth to the approved loop rather than changing it.

## CURRENT_STATE
- T02 — Tycoon Adventure deployed in 315c0d5c77a34f7ee11f22015cad1bf89766a345 and live desktop core loop verified; verification documented in e5c5d37d0dcc0ee82f9fd276af41dbafa2a538bb. Operator explicitly described gameplay as "super fun," then "fun but limited" and requested continuation. Engagement accepted; depth is the motivation for T03.
- T03 — Enterprise Development implemented atop the existing four locations, original twelve renewable jobs, six ordinary encounters, Helio discovery, and the same colony/graphics. New Enterprise view houses regional trade and upgrades. Each port supplies a distinct commodity; 12 reserved shipments (three origins, two buyers each, two lot sizes) have visible purchase cost, destination-specific demand, locked sale price and margin. Trade purchases deduct credits on acceptance and refund on pre-departure cancellation; shipment sells exactly once. Quotes depend on completed assignments and route, never on reload. No large inventory or speculative market simulator.
- Contacts become trusted partners after two deliveries; six distinct specialized contracts require specified trust, equipment or fabrication facility, with locked opportunity previews. Expanded cargo hold (1350 cr, 8 units), survey instruments (1150 cr) unlock actual activities. New unique survey commission unlocks a closed-loop recycler (+24 water), industrial fabrication works consumes refined materials for components, never counts the same material twice. Three additional illustrated encounters for enterprise work; compact flight map. New ship upgrades install at Lunar Colony or Meridian Station with empty hold. All initial jobs, zero-cash recovery, return shuttles and earlier discovery remain.
- Save schema3 additive upgrade list; T02 schema2 retains credits, population, facilities, contacts, discoveries, active mission and pending encounter; T01 schema1 still migrates; pre-T03 raw key :pre-t03; pre-T02 raw key :pre-t02 and ER02 original save remain untouched. T02 source/checkpoint e5c5d37d0dcc0ee82f9fd276af41dbafa2a538bb.
- Local verification: npm test passed 452 assertions (114 engine regression, 142 UI-handler mock DOM, 26 offline-shell mock CacheStorage, 170 enterprise engine tests). Twenty ordinary jobs from zero yielded 8,504.8 cr; no forced wait. Verified market conservation, refund, locked quote, single settlement, ship upgrade capacity and cost, trusted contracts, research discovery and new facility, manufacturing output conservation, legacy/pending migration and earlier gameplay. Local mock tests not actual iPhone/iPad, offline disconnection, or installed update tests. GitHub Pages deployment of 6080e3a426cfb41483345f0492021a920bae440b succeeded (run 49730224103). Live Chrome verified migrated T02 colony (including 40 power from Helio relay), installed 8-unit hold, bought a bulk shipment for 440 cr, resumed pending encounter after reload, sold for 944 cr plus 100 cr encounter reward, and observed one recorded delivery and refreshed offers. Offline-ready indicator visible; physical iPhone/iPad and actual offline disconnection still unverified.

## ACTIVE_INCREMENT
**T03 — Enterprise Development (deployed; technical fixtures and live core trade passing; operator acceptance pending).**
Purpose: give players reasons to revisit ports, build relationships, invest in different capabilities and grow a specialized enterprise. Core T02 loop remains intact. This coordinated increment intentionally combines relationships, markets, ship upgrades and production/discovery progression because each makes the others meaningful. 
- Acceptance: does the player find sufficiently distinct commercial, survey and industrial progression paths, meaningful investment choices, ongoing worthwhile activity and clear costs/returns? Test actual phone/tablet, installed update and offline reopening; verify T02 progress persists. Tune prices, rewards, demand variation and trust thresholds from play rather than assuming balance is final.
- No new planets, fleets or automation in this release; T04 remains conditional on depth and new geographic opportunities actually being needed. 
- Implementation decisions: single reserved cargo manifest instead of full inventory, bounded route-based quotes, two upgrade modules, one new persistent discovery and two new facility types. Rates, requirements and art remain provisional; retain T02 source recovery checkpoint.

## DEVELOPMENT_SEQUENCE
User-endorsed consolidated purpose-driven roadmap (2026-12-15). Former commercial-only and discovery increments combine into T02; former contacts/commerce and ship/enterprise increments combine into T03; geographic and operational expansion combine conditionally in T04. This supersedes the earlier six-increment proposal.

| Increment | Purpose and complete playable result | Acceptance question |
|---|---|---|
| T02 — The Tycoon Adventure | Prove the core experience: starter ship, four-location region, interactive navigation, renewable commercial jobs, hybrid time, brief illustrated encounters, exploration, unique discoveries that unlock functional colony improvements, initial business contacts, rebalanced colony economy. | Is it genuinely enjoyable as a tycoon adventure, with meaningful playable alternatives and visible enterprise progress instead of forced waiting? |
| T03 — Enterprise Development | Create meaningful strategic alternatives: recurring business relationships, regional markets/supply shortages, specialized contracts, functional ship upgrades that unlock opportunities, expanded colony facilities and production chains. Retain the T02 loop; introduce only the new choices that strengthen it. | Can different investment and adventure decisions produce distinctly different enterprises? |
| T04 — Interplanetary Expansion (conditional) | Extend an enjoyable proven game: additional planets/settlements, specialized regional economies, multiple colony operations and automated commercial routes where they add genuine value. Do not precommit to all features, world counts or expansion at all. | Does greater scale introduce new opportunities and choices rather than simply repeat existing activity? |

### Increment gate
1. State the distinct experiential purpose or uncertainty to resolve.
2. Deliver a complete, playable outcome that can be independently evaluated.
3. Verify the result and relevant regressions, deploy, then play/evaluate against the purpose.
4. Combine interdependent work when separate releases would provide no meaningful evaluation or advancement. Split internally only where it improves safety, proof, diagnosis or stability; do not create artificial player-facing increments or approval gates.
5. Decide keep, modify or remove from real feedback; revisit later scope instead of automatically proceeding.

T02 and T03 are the two necessary planned increments, with T04 conditional on successful play and demonstrated need. Order and detailed content after T02 intentionally flexible. Avoid designing all worlds, fleets, prices or storylines in advance.

## DECISION_REGISTER
- Original idle progression enjoyable initially, but late exponential waits and upgrade-only rewards failed engagement. ER01/ER02 recovery and optional legacy improved pace temporarily; prestige not assumed to solve new problem.
- User chose main/in-place colonial tycoon, moderate simulation, hybrid district overview/detail, limited expandable capacity, automatic placement, elevated visual perspective, textured retro-hybrid. T01 confirms those presentation decisions are worth retaining.
- Direction changed because actual play of T01 exhausted meaningful activities in under one minute, not because its interface/graphics failed. No rework of accepted visual baseline just for redesign.
- Adopt high-priority concepts from prior preliminary research; hybrid action time solves forced inactivity more directly than passive income increase alone. Do not copy existing games, content or artwork. Source descriptions/reference code are inspiration, not verified Space Enterprise mechanics.
- User endorsed combining complementary increments to avoid development overhead: T02 must include discovery as well as commerce; T03 must integrate commercial/relationship/ship/colony progression; T04 is conditional. Every player-facing increment must have an independently useful purpose and acceptance question.
- Proposed rule: foreground productive actions advance simulated time; bounded absence uses separate wall-clock accounting. Provisional T02 job economy uses supplied cargo and deterministic offers; no cargo inventory coupling until useful. Further detailed balance and games' geography are open.

## REFERENCE_REGISTRY
Authoritative local: [Goal Box](GOAL-BOX.md), [Foundation](PROJECT-FOUNDATION.md), [prior expansion history](../../EXPANSION_PLAN.md), [ER01 recovery](ER01-economic-recovery.md), [native graphics history](../../NATIVE-GRAPHICS-GUIDE.md), [Gold & Fortune continuity](../gold-and-fortune/PROJECT-CONTINUITY.md). Original source recovery commits above. Module Library: [lifecycle](https://github.com/ErikEhresman-ST1987/module-library/blob/main/planning/ai-project-planning-instructions.md), [graphics](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/START-HERE.md), [adventure settlement lesson](https://github.com/ErikEhresman-ST1987/module-library/blob/main/lessons/ink-adventure-package-integration.md), [PWA release order](https://github.com/ErikEhresman-ST1987/module-library/blob/main/lessons/pwa-release-order.md).
Prior research references and adopted concepts (not new research or hands-on validation in this pass):
- [Spaceport Trading Company](https://store.steampowered.com/app/2618710/Spaceport_Trading_Company/) — action-driven activity and trading.
- [Endless Sky](https://github.com/endless-sky/endless-sky) — job board, destinations, map, trade and repeatable/unique missions.
- Starsector — discovery that improves colony capabilities; [developer site](https://fractalsoftworks.com/).
- Starcom: Unknown Space — concise illustrated discoveries / anomaly choices.
- [Star Traders: Frontiers](https://store.steampowered.com/app/335620) — recurring contacts and opportunity relationships.
- [Offworld Trading Company](https://store.steampowered.com/app/271240/Offworld_Trading_Company/) and [GDC design presentation](https://www.gdcvault.com/play/1024297/-Offworld-Trading-Company-An) — differentiated economic decisions and regional demand.
- [X4: Foundations](https://store.steampowered.com/app/392160/X4__Foundations/) — long-term enterprise/automation expansion, deferred.
Study ideas, not assets, text or imported game code. In-house Gold & Fortune offers evidence of operator-valued short encounter and travel/expedition patterns, not proof of integration here.

## CONTINUATION_CHECKPOINT
2026-12-15: Operator accepted T02's enjoyment and explicitly requested continuation because it was limited. T03 implemented as the complete next increment; automated and mock interface/offline tests passed. Pages deployment and live trade test passed. Next: operator playtest the trade/contract/upgrade and facility paths. Continue to T04 only if the expanded enterprise loop is enjoyable and requires more geography; refine T03 otherwise.
