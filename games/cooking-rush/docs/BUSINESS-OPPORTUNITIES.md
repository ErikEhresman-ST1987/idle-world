# Cooking Rush — Business Opportunities and Future Options

Status: Direction approved by Erik, 2026-12-16. CR12 is the sole active development priority. All other branches below are options, not commitments or an implementation sequence.

## Accepted baseline
CR11c is the stable cooking baseline. Operator playtesting accepted Normal, Hard and Expert for the four restaurants/five shifts. Hard was challenging but all meals could be served without equipment upgrades. Expert was accepted as balanced; no further tuning requested. Preserve menus, cooking mechanics, order rates, patience, shift length, difficulty bonuses, restaurant pricing and existing upgrades during CR12. Ordinary shifts must remain available and unchanged.

## Purpose
Give existing cooking sessions a reason beyond earning money: short-term, optional business goals that draw on restaurants the player already owns. A player should be able to open the dashboard, see an interesting opportunity, accept it, cook normally and collect a reward for accomplishing it. No forced real-world schedule, daily login, expiry while away, inventory, staff management or long narrative.

## CR12 — Proposed first playable increment
One complete vertical slice, not several empty scaffolding increments:
- Add a compact Business Opportunities panel to the existing restaurant dashboard. Show available contracts with their restaurant/shift eligibility, clearly stated objective, progress and bonus; show the one active contract prominently.
- Offer three original templates using existing measures: Community Food Festival (serve 35 meals across up to three completed shifts in any owned restaurant); Office Catering (two Pizzeria shifts with at least 12 meals served in each); Neighborhood Breakfast (serve at least 12 meals in a breakfast shift with no missed orders). Eligibility: show only opportunities that can be completed with owned restaurants. Examples and reward amounts are initial balancing proposals, not locked values.
- Initial proposed rewards: $350, $250 and $100 respectively, in addition to ordinary shift profit. Review economy versus restaurant and upgrade prices; adjust before release if disproportionate.
- Only accepted eligible completed shifts count; playing other shifts never penalizes or advances a targeted contract. Ordinary shift difficulty stays player-selected. One active opportunity at a time. No calendar deadlines or penalty for ignoring an offer. Contracts with a shift limit end after that number of eligible completed shifts; unmet goals receive no bonus but retain normal shift earnings. Player may abandon without losing earned funds; progress for that contract is discarded only after explicit confirmation. Allow another opportunity thereafter; no waiting period or real-world timer. Make offers repeatable with a simple deterministic rotation after completion/abandonment, not a random grind.
- Record progress on the normal shift receipt and dashboard. Award a successful contract bonus exactly once, atomically with the completed shift's local save; distinguish it from the difficulty bonus. Preserve old saves and existing ownership, upgrades, cash, best and shifts. Use a validated backward-compatible save extension or migration; reject malformed new state without overwriting saved data.
- Implementation should be lightweight, offline and touch-friendly; no new kitchen art required for the first increment. Use a single shared shift-completion path or a narrowly tested integration across the five existing completion paths, rather than duplicate contract accounting. No gameplay balance changes to make objectives easier.

### Acceptance
Verify all five Normal/Hard/Expert shift baselines, owned/unowned eligibility, explicit acceptance, eligible/ineligible shift progress, success/failure at exact boundaries, abandon/re-offer, persistence after reload, exactly-once bonus credit, compatibility with prior saves, save failure recovery and offline behavior. Inspect phone/iPad dashboard and receipt; get operator playtest of a multi-shift contract before expanding. 
First playable increment scope is a proposal for review; implementation not yet performed.

### Possible later additions within CR12 (only if first increment earns them)
Special service events (e.g. ordinary recipes weighted toward a themed menu for one optional shift); larger cross-restaurant catering contracts; lightweight customer occasion notices. Avoid permanent alterations to established shift balance. Do not build an event engine or reputation system before actual need.

## Parked future development paths
These are independent choices. Revisit only after business opportunities are played and accepted; no automatic move into them.
- Restaurant reputation: successes unlock higher-value contracts; avoid grinding or penalties for ordinary play.
- New restaurants: Bakery & Café (batch baking, pastry assembly, coffee), Japanese Sushi Bar (cold preparation and rolling), Barbecue Smokehouse (longer cooking cycles and trays), Ice Cream Parlor (scooping and layering). Prefer a distinct mechanic over a reskinned existing kitchen. Bakery & Café is the initial suggested candidate, not approved for implementation.
- Business expansion: more ambitious contracts spanning multiple restaurants, specialty menus, cosmetic improvements when they provide meaningful enjoyment. Employee management, stock accounting and complex administration remain out of scope unless a later demonstrated need justifies them.

## Research inputs (ideas only; no assets or complete game concepts copied)
- Good Pizza, Great Pizza: recurring events and customer variety — https://www.goodpizzagreatpizza.com/press/
- PlateUp!: between-service choices and changing challenges — https://www.plateupgame.com/presskit/
- Cook, Serve, Delicious! 3?!: longer progression through individual cooking sessions — https://store.steampowered.com/app/1000030/Cook_Serve_Delicious_3/
- Dave the Diver: advance notice of themed service events (community documentation) — https://dave-the-diver.fandom.com/wiki/Seasonal_Events
- Overcooked! 2: varied operating conditions — https://www.team17.com/news/overcooked-2-faq

Use the general design lessons only; develop Cooking Rush's own goals, content, visual identity and mechanics.
