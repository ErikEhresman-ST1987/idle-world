# R01 — Research and feasibility validation
2026-12-25 | Completed preliminary research; user approved direction. Not production balance or a deployed game.

## Published design references
- [Lords of the Realm II manual](https://sierrahelp.com/Documents/Manuals/Lords_of_the_Realm_II_-_Manual.pdf): original has one season per strategic turn (p.15), county labor, agriculture, food, taxation, trade and fortifications; grain and cattle/field use (pp.38–43), construction/materials (pp.46–57), territorial conflict and persistent castle damage (pp.76,95), diplomacy (pp.96 onward), optional fertility and foraging (pp.106–107). Research covered relevant sections, not a claimed exhaustive reading. General design inspiration only; no copied content or original-game formulas. Original four turns/year is not adopted. Optional stewards are our prospective convenience feature, not a verified original feature.
- [Memoir '44 publisher rules](https://www.daysofwonder.com/game/memoir44/) and [rulebook](https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2024/09/M44_REFRESH_RULES_EN_LD.pdf): terrain, limited commands, unit differentiation, dice, scenario objectives; no exact rule reproduction.
- [BattleLore Second Edition](https://www.fantasyflightgames.com/en/products/battlelore-second-edition/): objective-based encounters, terrain and limited orders. General precedents only.
- [UC Berkeley CS188 expectimax](https://inst.eecs.berkeley.edu/~cs188/textbook/games/expectimax.html): expected-value search for chance outcomes; optional later refinement, not selected as required initial algorithm.

## Calendar and county economy experiment
6,000 five-year runs: 1,000 matched seeded weather sequences per calendar × two policies × 8/12/16 turns/year. Each season has equal turns; one autumn harvest at its start. Fixed population 100, 1,200 annual food demand with 240 fixed dairy contribution (net grain demand 960); 850 initial grain, 450 gold, 120 gold annual accrual; 65% labor for agriculture, 120 annual construction units at baseline. Crops accumulate equal spring/summer labor contributions; harvest round(1800 * average agricultural labor fraction * weather). Annual weather multiplier drawn from 0.65/0.85/1/1.15 at probabilities .20/.25/.40/.15 using LCG (a=1664525,c=1013904223,m=2^32; seed=7919*(i+1), i=0..999). Adaptive policy shifts labor to 80% after first summer turn in poor weather (multiplier <0.9), buys enough grain at 2 gold/unit when available and needed to avoid current shortage. Construction rate per turn scales with remaining labor fraction relative to .35. Fixed policy does not purchase emergency grain. Bounds assert stock/treasury nonnegative. Initial prototype timing was corrected to put harvest before first autumn consumption so annual comparison is consistent.

| Turns | Policy | Shortage campaigns /1000 | Mean unmet grain | Mean purchased grain | Mean construction | Mean final grain | Mean adjusted turns |
|---:|---|---:|---:|---:|---:|---:|---:|
|8|Fixed|52|5.31|0|600|1408.27|0|
|8|Adaptive|0|0|1.65|585.53|1518.90|2.25|
|12|Fixed|52|5.31|0|600|1408.27|0|
|12|Adaptive|0|0|1.09|580.71|1557.11|4.50|
|16|Fixed|52|5.31|0|600|1408.27|0|
|16|Adaptive|0|0|0.86|578.29|1576.38|6.75|

Fixed policy gives identical outcomes at all cadences. Each weather warning leaves 1/2/3 summer adjustments respectively. Adaptive construction sacrifice 2.4/3.2/3.6% respectively. Response opportunity differs under the experiment's warning-after-first-summer-turn timing, which is itself a design choice, not constant calendar date. Emergency buying and labor changes were combined; their separate effects are not isolated. Weather, coefficients, fixed population, unlimited market availability within treasury, absence of full fiscal/livestock/industry/rival economy and floating illustrative quantities limit inference. 12 turns is an approved research/playtest baseline, not an optimum proven by this experiment.

## Tactical dice and opponent experiment
Exhaustive ordinary d6 outcomes for 1, 2, 3 dice. Probability of at least one success = 1 - ((threshold-1)/6)^dice, independently checked by enumerating 6^n outcomes.

| Dice | 3+ | 4+ | 5+ | 6+ |
|---:|---:|---:|---:|---:|
|1|66.67%|50%|33.33%|16.67%|
|2|88.89%|75%|55.56%|30.56%|
|3|96.30%|87.50%|70.37%|42.13%|

Avoid excessive stacked advantages; exact contest effects, resolve, dice counts and terrain await playtest.

4,000 preliminary toy encounters: 1,000 per policy matchup using seeds 7919*i, i=1..1000, same LCG as above. 7×7 orthogonal grid, wall row y=2 except gate x=3, objective (3,0); two challenger tokens start (2,5),(4,5), two defender tokens (2,1),(4,1); two resolve each. Challenger then defender each take one legal adjacent move or contest per round, success probability .75 (one resolve removed); token at zero resolve inactive. Max 16 rounds. Challenger wins by reaching goal; all challenger tokens inactive or timeout is defender success. Random chooses uniform legal actions. Greedy scores movement by distance improvement toward gate then goal for challenger, toward (3,1) for defender with +2 for reaching it; +100 for challenger goal; contest scores 2.2 + .5 when opposing token has one resolve. Random tie-break. Same random starts, streams diverge by decisions. Bounds checked for occupied active tokens after nonterminal actions.

| Challenger | Defender | Challenger wins /1000 | Mean rounds |
|---|---|---:|---:|
| Random | Random | 5 | 15.994 |
| Random | Greedy | 0 | 16 |
| Greedy | Random | 997 | 9.469 |
| Greedy | Greedy | 544 | 13.125 |

Objective-directed scoring appears viable relative to random baseline. Not a full board engine, robust AI, actual player playtime, optimized policy, or general balance evidence. Fixed layout, one activation, no differentiated pieces/retreat/ranged rules, no alternating first player, toy guard-versus-challenger asymmetry, and 16-round limit. Greedy-vs-greedy long average reinforces need to test command allowance and objective pacing. No numerical rule locked by this experiment.

## Current project references and reuse
- [Module Library principles v3.4](https://github.com/ErikEhresman-ST1987/module-library/blob/main/principles/app-development-principles.md) (blob 779c21910a119f1a625687de22896615892668ff), [Planning v2.2](https://github.com/ErikEhresman-ST1987/module-library/blob/main/planning/ai-project-planning-instructions.md) (blob b312bf40099eada671165ddc94cad3e61dfd657c), START-HERE, index, Goal Box/Foundation/Continuity templates, capability discovery, [graphics](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/START-HERE.md), [materials/composition](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/components/native-composition.md), [JSON backup](https://github.com/ErikEhresman-ST1987/module-library/tree/main/modules/json-backup-file), [PWA verification](https://github.com/ErikEhresman-ST1987/module-library/blob/main/verification/local-first-pwa-release.md), [event-driven development](https://github.com/ErikEhresman-ST1987/module-library/blob/main/lessons/event-driven-world-development.md), purpose-driven development and relevant storage/offline module contracts reviewed. Adapt only fitting parts; verification in source projects is not target-game evidence.
- [Farpoint Rift redesign-d01 Foundation v2.2](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/PROJECT-FOUNDATION.md), [Goal Box](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/GOAL-BOX.md), [Continuity D04](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/PROJECT-CONTINUITY.md); actual [state](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/src/production/campaign/state.js), [storage](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/src/production/campaign/storage.js), [chart](https://github.com/ErikEhresman-ST1987/farpoint-rift/blob/redesign-d01/src/production/navigation-chart.js), captain/domain.js, community.js, community-visual.js, opportunities.js, main.js and tests/d04.test.js inspected. D04 operator accepted persistence, location interaction and concise narrative; identified need for genuine mechanic variety instead of recoloring same mechanism. Carry forward one state owner, atomic receipts, clear map guidance, state-linked visual consequences, event checkpoint patterns, representative depth before scale. No Farpoint code copied or tests rerun in R01.
- Idle World root Goal Box/Foundation previously idle-specific; Crown & County exception needs explicit documented boundary. Existing hub only links working entry pages. Orion's Odyssey matched-seed research illustrates separating simulations from player acceptance. Space Enterprise demonstrates need for engaging experience beyond working mechanics.

## Conclusion
Proceed with entirely turn-based original kingdom strategy; 12-turn baseline; separate tactical rounds; native browser architecture and offline/local campaign; representative county then representative board then integration. The chief uncertainties are economic decision depth, repetitive administration, encounter duration, credible opponent behavior and actual play enjoyment. No production code, deployed preview, or target-device checks performed in R01.
