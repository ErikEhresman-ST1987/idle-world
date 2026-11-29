# Space Enterprise — Phase II: Enterprise Expansion

## Decision record
User accepted Ice World as working (broad device confirmation, not explicit individual 21-test checklist). User approved all six expansion concepts. Detailed designs, costs, rewards, unlocks and interfaces remain subject to incremental approval. No gameplay changes in this documentation increment.

## Development sequence
| Increment | Scope | Status |
|---|---|---|
| X01 | Expanded Research Center | Concept approved; design next |
| X02 | Commercial Contracts | Concept approved |
| X03 | Industrial Production World | Concept approved |
| X04 | Enterprise Megaprojects | Concept approved |
| X05 | Exploration Expeditions | Concept approved |
| X06 | Enterprise Personnel | Concept approved |
| X07 | Integrated economic and usability verification | Proposed verification gate |
| S08 | Final refinement and PWA | Deferred until expansion verified |

## Concept details
- X01: research categories for industrial engineering, automation, planetary sciences, transportation, exploration and advanced construction. Consider cost reductions, world-specific production and unlocking projects. Preserve existing research purchases.
- X02: optional contracts using existing development objectives, such as world levels, trade facilities and modernization. Consider credits or permanent bonuses. No deadlines or penalties; examples from brainstorming are not balanced or approved values.
- X03: fifth world focused on manufacturing, robotics, spacecraft assembly, orbital construction and industrial exports. Explore advanced construction unlocks without mandatory production chains or inventory.
- X04: phased long-term investments such as orbital habitats, transport networks and research stations. Consider permanent benefits; no mandatory timers or reset.
- X05: optional exploration vessels and expeditions yielding discoveries, research opportunities or credits. Elapsed-time activities may run passively; no energy system, forced cooldown or penalty for absence. Exact duration/reward rules pending design.
- X06: optional recruitment and assignment of scientists, engineers, administrators and commercial directors for specialized world benefits. No mandatory staffing, payroll, upkeep or micromanagement; exact mechanics pending design.

## Guardrails
Retain casual portrait-first one-handed play, single credit currency as baseline, no combat, no forced prestige, no energy restrictions, no complex inventory or supply chains, no monetization. Existing businesses remain relevant. New systems independently useful and optional. CSS visuals and vanilla web stack; local saves and backup/restore. Preserve BigInt exact monetary arithmetic, 12-hour offline income cap, uncapped active income, existing progress and historical migration. Any exception requires explicit approval. Keep interfaces compact and avoid mandatory daily obligations.

## Increment workflow
For each X01–X06: detailed design and user approval; economic simulation where applicable; smallest meaningful implementation; internal tests; deployment verification; device verification and acceptance; update development record. X07 checks interactions, progression, performance, saves, offline behavior and usability across all systems. Record decisions, changes, test evidence and limitations in FOUNDATION.md; revise this plan as approved. PWA remains deferred. X-series numbering and X07 gate are proposed organizational decisions, not additional gameplay features.

## X01 detailed design proposal (pending approval and simulation)
Dedicated Research Center view; six divisions. Engineering, Automation and Planetary Sciences functional initially; Logistics, Exploration and Construction deferred until corresponding features have actual effects. Credits only, permanent automatic benefits, no timers or specialization lockout. Preserve existing four research IDs, prices, ownership and additive benefits; no retroactive prerequisites on existing purchases. Proposed new research sequential within its own track. Engineering upgrade-only total discount tiers 5/10/15/20/25%, costs 1M/100M/10B/1T/100T; exact rational rounding per level and consistent quote/purchase. Automation existing four unchanged, proposed additions +300/+500/+750/+1000% at 10B/10T/10Qa/10Qi, additive maximum factor 30.25. Planetary research three replacement tiers +100/+300/+700% per world, first facility prerequisite; prices pending simulation. Existing research, development and modernization factors preserved. Future divisions not purchasable before functional. Interface concept only; navigation and prices provisional. Simulate combined progression and existing player scenarios before implementation; check migration, exact arithmetic, cache keys, offline historical rates, bulk quotes, and mobile layout. No gameplay changes.

## X01a simulation record — recommendation pending approval
Architecture approved. Five continuous reinvestment simulations using actual S07c registry/rate/quote, temporary research overlays, BigInt balances, integer milliseconds, approximate Number ranking and engineering savings proxy. Baseline/moderate/strong/gated moderate/gated restrained first Ice facility seconds: 6759.089/2210.401/1111.477/3209.084/4369.652; final 13568.255/4224.759/1580.833/6388.904/8851.384. 24h income Qi/s 227.6945/22427.5831/213224.117/13616.157/5274.023. Recommend gated restrained: engineering replacement discounts 3/6/9/12/15%, costs 1e6/1e10/1e14/1e18/1e22, mine levels 10/25/50/75/100. Automation existing four unchanged, new sequential additive +50/75/100/150% at 1e12/1e16/1e20/1e24, respective trade facility ownership prerequisite lunar/desert/ocean/ice; all original four owned. Planetary replacement +25/50/100%, prerequisites first facility/all level10/all level25; sequential costs lunar 1e5/1e9/1e13, desert 5e9/5e13/5e17, ocean 1e15/1e19/1e23, ice 3e18/3e22/3e26. Maximum automation 8.5x, planet 2x, combined 17x. Gated restrained 15/20/22/24/25 technologies at 1/4/8/24/168h (snapshot counts assume four legacy purchases, which are complete by these snapshots); 7d mine175, polartrade79, income12.4682694 Sx/s, 1721 investments. No gameplay changes. Simulation overlays approximate upgrade discounts at bundle level, omit sub-microcredit carry, and use heuristic engineering benefit; not exact implementation verification or casual session forecast. Existing developed-player scenario not separately simulated; verify migration and immediate unlocks before economic implementation. X01b UI migration next after approval.
