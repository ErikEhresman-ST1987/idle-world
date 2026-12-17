# Cooking Rush — Goal Box v0.1

Status: Approved by Erik, 2026-12-11. CR01 planning baseline.
Parent: Idle Games (idle-world). Game directory: games/cooking-rush/.
Graphics authority: ErikEhresman-ST1987/module-library; review actual standards before implementation.

## Objective
Create an engaging, visually attractive, mobile-first timed cooking and restaurant progression game. Prepare varied dishes, coordinate cooking stations and serve customers during timed shifts.

## Approved gameplay direction: Model C (hybrid)
Fast-paced arcade controls with selective meaningful preparation interactions. Tap-first rather than mandatory dragging. Burgers cook automatically; pancakes require flipping; milkshakes require flavor selection. Manage concurrent orders, customer patience, assembly, cooking readiness and burning. Correct timely service earns revenue and tips. Skill and performance drive advancement rather than financial grinding or long waits.

## Design principles
- Immediate engagement; short active sessions.
- Meaningful recipe and restaurant variety.
- Simple mobile controls, single-screen primary kitchen, responsive iPhone/iPad layout.
- Visual cooking feedback: uncooked, cooking, ready, burned.
- Lightweight graphics; reusable, data-driven architecture.
- Local ownership, persistent local progress and offline gameplay.

## First restaurant: classic American diner
Warm 1950s-inspired diner; stainless equipment, red accents, tiled flooring.
Menu introduction stages (not necessarily individual levels):
1. Hamburgers and soft drinks — basic cooking and serving.
2. Cheeseburgers and fries — assembly and concurrent cooking.
3. Eggs, bacon and coffee — multiple ingredients.
4. Pancakes and toast — flipping and breakfast combinations.
5. Milkshakes — flavor selection and another station.
6. Full menu — complex orders.

## Initial configurable balancing defaults
These are approved starting proposals, not immutable final values.
- Shift: 3 minutes; opening, rush, closing, results.
- Up to 3 simultaneous customer orders.
- Griddle: 4 positions; fryer: 2 baskets; assembly: 3 plates.
- Customer patience varies by difficulty; burning enabled; pause/resume supported.
- Initial cooking seconds: burger 8, fries 6, egg 5, bacon 7, pancake 8 including flip, shake 4, coffee 2.
- Results: revenue, tips, customers served, food wasted, satisfaction.
- Restaurant unlocks performance-based; equipment upgrades support gameplay.
- Central data configuration for timing, capacities, recipes and difficulty.

## Graphics
Layered SVG environments and equipment; reusable parameterized food graphics; distinct cooking states; lightweight CSS steam, bubbling, sizzling and equipment animations. Consistent perspective, lighting and spatial relationships. Graphics are functional gameplay elements, not decorative buttons. Verify against Module Library before production.

## Scope
Initially exclude employee management, ingredient purchasing, inventory shortages, decoration and extensive financial management. Future restaurant candidates (not committed scope): Italian, Mexican, Chinese, steakhouse, bakery/cafe. Each should introduce distinct mechanics. Validate diner enjoyment first.

## Development sequence
- CR01: Goal Box, architecture, Module Library review, linked game foundation.
- CR02: Diner graphics, food assets, responsive interface.
- CR03: Cooking engine, recipe assembly, serving.
- CR04: Customer orders, timed shifts, scoring, difficulty balancing.
- CR05: Restaurant progression, equipment upgrades, persistence, integrated testing.

## Current boundary
Goal Box approved and saved. Implementation, graphics review, launcher integration and verification remain pending. Do not publish a launch URL before the game entry page exists. 

## Approved direction update — 2026-12-16
CR11c is the accepted stable gameplay baseline across all four restaurants, five shifts and three difficulties. The current goal extends the original cooking loop with optional business opportunities: events and catering contracts that give existing shifts short-term purpose. No real-world deadlines or compulsory administrative mechanics. The single active development priority is CR12; reputation, additional restaurants and broader business expansion are parked independent options, not scheduled commitments. See [Business Opportunities and Future Options](BUSINESS-OPPORTUNITIES.md) for the approved direction and proposed first playable scope. Earlier baseline timing and difficulty proposals are superseded by the accepted CR11c implementation.
