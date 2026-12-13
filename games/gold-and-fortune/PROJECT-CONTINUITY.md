# Gold & Fortune — Project Continuity
Updated 2026-12-13.
## Identity and references
Repository ErikEhresman-ST1987/idle-world, main, games/gold-and-fortune. [Original Goal Box](docs/GOAL-BOX.md), [Original Foundation](docs/PROJECT-FOUNDATION.md). Both approved 2026-12-08 and retained as historical baseline. [Module Library](https://github.com/ErikEhresman-ST1987/module-library).
## Current source
G03b confirmed in index.html and game.js. state.js defines five destinations (Fortune Creek, Willow Creek, Pine Valley, Eagle Pass, Dry Gulch), three panning sites, five equipment upgrades, four paid jobs and discovery pools. game.js routes actions and saves, scenes.js provides graphics. Independent key gold-and-fortune.save; integer cents and gold grains. Existing controller protects against invalid saves and stale writes. Preserve existing save bytes and sibling games. No fresh runtime or offline tests in this audit.
## Operator feedback and approved pivot
Panning animation and river scenery praised; operator has real panning experience. Town and general store interactions liked. Other jobs rarely used; discoveries function but lack meaning; existing loop did not sustain interest. Graphics refinements to character limbs, NPC differentiation and mine/tree overlap accepted in earlier play. Operator approved changing direction to a prospecting version of Oregon Trail (conversation 2026-12-07). This is a direction approval, not approval of specific travel, survival, event or economy rules.
## Next checkpoint
Reconcile original enterprise Goal Box and Foundation with approved prospecting journey direction before implementation. Propose a compact playable journey loop with meaningful decisions, retaining successful panning and town interaction; exact mechanics, geography, pacing and save migration remain undecided. No new journey implementation verified. Do not assume old discovery or job loops must remain central. Use lightweight native graphics, mobile-first, actual play evaluation, main branch and isolated save/cache. Read existing state.js, game.js, scenes.js and delivery files before changing code.
## Shared launcher
Current link G03b; Gold is second with new native SVG prospecting teaser. Shared launcher commit 92592fe1a0f2fc058f8f86992df1d33b7c3a845c. No gameplay changes in documentation audit.
