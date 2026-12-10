# ER01 — Economic recovery and Enterprise Legacy

Approved foundation: Model A. Production factors by world: lunar 1, desert 1, ocean 3, ice 6, industrial 300, biological through galactic 30. Preserve nominal prices and existing saves. Ice adjustment is a design refinement.

## Comparative simulation
Sequential construction, each facility raised to level 10 before the next; continuous exact-second accrual, no research, contracts, personnel, expeditions or projects. Current Galactic arrival 2809.48 days; original Model A 40.89; Model B 18.81; refined A 36.86. Refined A with production x2 and 10% building discount 16.59 days; x3 and 20% 9.83; x5 and 25% 5.53. These are controlled comparisons, not gameplay forecasts.

## Proposed implementation specification
One permanent currency, Legacy Points (LP). Reorganization available when precision factory is owned. Reward = 2 * number of owned worlds + number of owned facilities at level >=25 + 2 * completed megaprojects. Reward is calculated from current run only; no passive credit-based reward. Existing saves qualify by actual accomplishments, without a forced reset. No automatic point grant that duplicates the first reset reward.

Seven permanent tracks: production (+100 percentage points per level), construction and upgrade discounts (+5 percentage points per level each, capped at 25%), research discount (+5 points per level capped at 25%), commercial and expedition rewards (+10 points per level each), offline cap (+2 hours per level capped at 24 hours total). Each next level costs 3 + 2 * current level LP. Production and reward tracks cap at 20 levels initially. Discounts multiply existing discounted prices; never create negative prices. Offline cap must be applied consistently to accrual and UI.

Reset current credits, carry, buildings, research, claims, projects, personnel, vessels and active expeditions to initial values. Preserve permanent points, enhancements, reorganization count and historical discoveries separately from current expedition discoveries (to avoid validation conflicts). Explicit confirmation and backup opportunity. Save schema 16; migrate schemas 1–15 without modifying existing balances or progress. Validate prestige fields, historical IDs and counters. Preserve existing local storage key. Include prestige in income cache key. Keep old offline accrual semantics for historical migration where applicable. Display all actual adjusted prices and bonuses consistently, including world gates, personnel estimates and offline welcome.

## Verification gate
Test all 55 buildings, ten world gates, save round trips and migration, point awards and spending, reset confirmation and cancellation, offline caps, discount composition, production cache invalidation, existing contracts and expedition behavior, versioned offline shell. Simulate actual reward allocation and twice-daily cadence before publishing. Do not treat illustrative prestige multipliers as verified reward allocation. No production changes in ER01.
