# Idle World — Foundation v1.0

## Architecture
Repository: idle-world. Product: Idle World. First game: Space Enterprise.
Root index.html is the cover page and game selector. Each game lives under games/<game-id>/ with its own index.html, styles, definitions and game-specific logic. Shared modules under shared/ are introduced only when a demonstrated need exists. Keep dependencies explicit and use relative paths compatible with GitHub Pages.

## Shared contracts (planned)
- Game registry: stable ID, display name, description, relative entry URL, availability status.
- Save envelope: schemaVersion, gameId, savedAt (epoch milliseconds), game state. Namespaced localStorage keys (idle-world:<game-id>:save). Validate imports, preserve existing data on failure and migrate versions explicitly.
- Economy: pure income-rate and purchase-cost calculations; reject unaffordable purchases; finite nonnegative values. Calculate elapsed income using timestamps, not timer tick counts. Reconcile before purchases and saves; prevent duplicate offline awards. Handle clock rollback with zero elapsed time. Consider multi-tab protection before release.
- Presentation: large touch targets (at least 44 CSS pixels), responsive portrait layout, readable contrast, reduced-motion support, CSS-generated scenery. No external asset dependencies.
- Navigation: each game returns to hub; opening another game never resets a save.
- Backup/restore: versioned JSON per game; collection-wide export only if useful.
- PWA: plan a hub-scoped manifest and service worker after core behavior is verified; version caches and avoid stale deployments. Offline earnings do not require a running background process.

## Space Enterprise
Single currency: credits. Businesses generate independent passive income. Start with mineral mine; later solar station, refinery, water extraction, cargo terminal, fuel depot, manufacturing, spaceport, shipyard and trade center. New buildings appear as unlocked. Future locations may include desert, ocean and ice worlds; prior businesses keep earning. No inventory, shortages, upkeep or forced prestige. Prices, rates and unlock thresholds are provisional and require play testing.

## Development increments
IW01: cover page, game registry and navigation-ready structure; documentation.
S01: playable lunar scene, credit counter, mine and upgrade.
S02: four additional businesses, sequential discovery, combined income and visual unlock progression (brought forward from S04 with user approval).
S03: versioned local saving, unlimited elapsed-time offline income, welcome message, backup/restore and confirmed reset.
S04: five additional businesses, second CSS district and bulk upgrades (1/5/10/Max). Fixed quantities require full affordability; Max buys affordable levels. Construction remains single. Existing schema v1 saves remain readable; expanded allowed business IDs. New upgrade bases 30000, 140000, 600000, 4000000, 30000000.
S05: lightweight CSS animations for all ten facilities, ownership-gated background traffic at cargo, spaceport and trade unlocks, reduced-motion support. No economy or save changes.
S06: automatic per-business milestones at 10/25/50/100 (2/4/8/16× total), four permanent one-time research purchases (additive +25/50/100/200%, prices 100k/1m/10m/100m). Save schema v2 migrates v1 with no research; legacy offline interval uses old income before new milestones activate. Existing levels and credits retained. Research and milestones affect all income and previews.
S07a: shared world registry, free navigation, Desert World with five sequential businesses, schema v3 accepts v1/v2. Desert entry requires trade center and 500m credits until survey built; no admission fee. Upgrade bases 40% of construction costs, provisional. All worlds earn continuously and share research. S07b Ocean World and S07c Ice World deferred until E04d.
S08: balance and PWA installation (backup/restore delivered in S03).
Add second game only after first game's core is verified; extract reusable modules when justified.

## Verification
IW01: cover loads; portrait layout is readable; Space Enterprise is correctly marked in development; no broken launch links; future entries can be added via registry. S01 onward: verify actual mobile behavior, purchase arithmetic, elapsed income, save isolation and navigation as applicable. Record pass/fail before next increment. Never label untested functionality as verified.

## Current status
IW01 deployed and visually verified on iPad; phone portrait remains untested. S01 implemented: standalone game, CSS lunar scene, elapsed-time session income and mine upgrades. Starts with 10 credits; rate equals level, upgrade cost is ceil(10 × 1.6^(level−1)). S01 verified on iPad: live game, scenery, credit accrual, upgrades, increased rate and disabled unaffordable button; user enjoyed gameplay. Animation and return navigation not explicitly verified. S02 user verified: all works and gameplay is fun. S03 user verified all 12 tests including backup/reset/restore. S04 user verified all 13 tests, including S03 progress preservation and backup compatibility. S05 user verified all 15 tests. S06 user verified all 16 tests. S07a user verified: Desert World working perfectly. Upgrade base costs: mine 10, solar 40, refinery 200, water 1000, cargo 6000; each grows by 1.6 per level, income grows linearly. S03 saves every two seconds and at purchases/visibility changes/pagehide. Backups restore snapshot without historical offline earnings; storage events block stale tabs, but simultaneous writes are not fully locked. No PWA yet. Decisions are revisable; document changes and verification results. Use smallest meaningful increments, modular commented code, and avoid speculative abstractions.

## Approved economic refinement
E01–E03: user approved simulations and moderate model. E04a implemented: upgrade escalation 60% through level 10, 25% through level 25, 15% thereafter; individual cumulative development bonuses 1/2/3/4/5% at 10/25/50/75/100; collective world bonuses five times those values when every business reaches threshold. Development factor multiplies research factor; bonuses within each category additive. Schema v4 reads v1–v3, previous offline interval uses previous economy. Internal arithmetic, bulk, migration, save and syntax tests passed; user verified all 13 E04a device tests. E04b implemented modernization ×1/3/8/16 at 1/25/50/100, multiplied with existing production milestones, research and development. All 15 facilities receive generation-specific CSS lighting/finishes and cards show current/next generation. Schema v5 accepts v1–v4 and credits previous offline intervals using their prior economy. Internal generation boundary, combined rate, migration, bulk, cost, save and syntax tests passed; user verified all 16 E04b device tests. E04c implemented 12-hour offline cap at full applicable production, active accrual uncapped, welcome summary shows actual and credited duration and cap status. Hidden/pagehide checkpoints preserve the start of absence; resume and startup apply cap and advance timestamp. Schema v5 unchanged. Cap applies to first return after update, including older saves; existing balances preserved. Internal arithmetic, timestamp, duplicate calculation, rollback, combined income and syntax tests passed; device lifecycle verification pending. E04d integrated verification before Ocean World. No forced resets or new currencies.
