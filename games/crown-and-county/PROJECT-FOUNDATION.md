# Crown & County — Project Foundation
Version 1.5 | Approved strategic personalities and competitive diplomacy 2026-12-26
[Goal Box](GOAL-BOX.md) governs experience; [Continuity](PROJECT-CONTINUITY.md) governs implementation state; [R01 Research](R01-RESEARCH.md) owns experimental findings. This is a design contract, not evidence of implementation.

## Direction and environment
Repository ErikEhresman-ST1987/idle-world, main; game directory games/crown-and-county/; eventual GitHub Pages relative entry games/crown-and-county/index.html. Hub entry added only after a verified launch page exists. Use native HTML, CSS, JavaScript ES modules and SVG; no game engine, server, external service, dependency or build tooling required at R02. Static local assets, independent service-worker scope and versioned offline shell adapted from the Module Library when release-ready. iPad Safari primary (portrait and landscape), iPhone Safari usable, desktop for development. Touch-friendly, semantic controls and board access, clear contrast, reduced motion. Offline play is a project-specific requirement, not a mandate for other projects. Shared hub files and other games' assets, rules and saves must be protected.

## Ownership and extension
Proposed project-local files, not existing APIs:
- definitions.js: immutable authored stable IDs and definitions (county, resources, seasonal phases, improvements; later houses, pieces, encounter layouts).
- campaign.js: authoritative domain validation, actions, revision, calendar and turn phase, county and later kingdom/tactical state; pure intent evaluation and deterministic transitions. No view code or clock-driven changes. It delegates calculations to bounded domain helpers, not parallel stores.
- economy.js: pure resource flows, forecasts, labor, harvest, construction, affordability and revenue; same calculations for player and rivals when added. Finite bounded nonnegative safe integer quantities, explicit rounding/carry rules to avoid drift; no BigInt unless demonstrated need. Annual coefficients independent of turn count; season-specific operations occur once at their designated boundary.
- storage.js: isolated IndexedDB (proposed database idle-world-crown-and-county), atomic current/previous snapshots, validation, migrations, recovery and portable JSON backup. Separate save schema from release/cache IDs. Use Farpoint Rift transactional patterns as reference, not a direct copy; confirm target Safari behavior.
- app.js/index.html/styles.css and bounded graphical rendering modules as needed: semantic intent, map, county views, reports, visual guidance, no authoritative domain changes. Graphics consume state and stable definitions; no outcomes from animations. Add tactical.js and opponent logic only when their meaningful increments are authorized. Do not prebuild speculative managers.
Flow: player intent → validate against revision/phase and legal domain action → compute transition in memory → validate result → durable atomic commit → render committed state. UI blocks repeat submission and reports failure without pretending success. One campaign owner; project-local database and backups do not touch other games.

## Turn and economic contracts
12 strategic turns/year (early, middle, late spring/summer/autumn/winter). Advance only by deliberate End Turn. Standing orders persist; forecasts are side-effect free and use the same rules as commit. Proposed order: lock current orders and evaluate their legality; resolve scheduled county production, food use, construction and fiscal/population effects, respecting seasonal boundaries; evaluate bounded rival orders/events against the applicable snapshot when implemented; movement/contested outcomes enter an explicit pending-encounter phase; resolve pending tactical encounter(s) under separate rounds, settle validated outcomes once, and finalize the strategic turn/report. R02 has no rival or tactical phase but retains a clear turn boundary. Exact full-campaign order, simultaneous-order tie-breaks and conflicts must be tested before integration. No duplicate harvest, tax, event, construction or encounter outcome after refresh.
Initial resource candidates: grain, livestock/dairy, timber, stone, iron, gold. County-local food stocks and limited transportation/trade when supported; buildings and county characteristics determine available labor opportunities. Food consumption, production and works progress by turn; crop planting/harvest and population/fiscal events at relevant seasonal boundaries (specific frequency provisional). Workers have finite capacity; construction and recruitment compete with economic labor. Market transactions validated and atomic. Do not directly copy commercial-game formulas. Use seeded reproducible randomness; persist PRNG state and outcomes with committed state, preview never consumes random values. Rival economy uses same legal constraints, with differing policy preferences rather than hidden resource cheats.

## Tactical contracts (R03a approved; integration later)
Discrete square-grid board; begin research prototype at 8×8, four to six pieces/side, limited activations, deterministic legal movement, ordinary dice contests, positional and terrain advantages, objective-based success, retreat/withdrawal/surrender rather than graphic violence. No tactical advancement of the strategic calendar. Piece identity, positions, resolve, turn ownership, legal actions, objective, remaining rounds and random state must persist. During R03a/b independent practice, tactical.js owns the encounter and tactical-storage.js owns its distinct IndexedDB namespace idle-world-crown-and-county-tactical; county schema, calendar and storage unchanged. A future integrated tactical snapshot will be owned by the campaign, not renderer. Encounter setup derived from county/fortification data and force state; settle ownership, terms and damage at most once; preserve recoverable setbacks. Deliberately different objectives/constraints for defense, siege and other encounters; no forced requirement to win by removing all pieces. Provisional R03a: 8×8, five companies per side, three alternating orders per side per round, one order per company; terrain and ordinary d6 odds, resolve, retreat/rally, objectives and opponent. Separate practice only; no fortifications until R03b, no settlement results until R04. Standard full kingdom: 24 counties (player + five rivals, one county per house, and 18 independent counties). R04 six-county representative region first. Exact rules and balance await player evaluation. Begin with weighted legal-action scoring, compare against simple baselines and only consider search if needed.

## Data safety and recovery
Use a versioned JSON-compatible state/envelope containing stable campaign ID, revision, schemaVersion, gameId, actual game state, explicit dates/turn phases, action identity and PRNG state when introduced. Bounded action idempotence/receipts appropriate to long campaign size; reject stale/conflicting and malformed actions. No repeated effects from a second tab, refresh or restore. Validate types, ranges, references, phase, economic invariants and schema before activation; explicit migration, reject unknown/newer/corrupt without erasing state; keep previous valid recoverable snapshot; report quota/write/blocked DB errors. Backup uses JSON file module mechanics with domain validation, confirmation before replacement/reset and safe backup round trip. Saved data separate from static cache; no cache reset of user data; install/refresh/update status and explicit Check for Updates through an appropriate game-scoped PWA pattern. Preserve compatible assets and release versions.

## Graphics and interaction
Separate world/board geometry and semantic controls from core rules. County landscape modular seasonal surfaces, buildings and state-driven improvements; clear resource overlays and forecast; kingdom map selectable routes, ownership and next action; stylized original tabletop tokens, square tiles and dice feedback. Use native CSS/SVG and Module Library materials/lighting where fitting. Quality and clarity at actual device sizes before asset proliferation. Animations optional and cosmetic; never advance turns. No copying commercial imagery or levels.

## Durable acceptance and recovery
Meaningful playable loop before expansion. Test arithmetic and resource conservation, legal actions, bounds, turn/season transitions, unmodified annual quantities across calendar alternatives when relevant, deterministic replay, duplicate/stale actions, interrupted save/reload, corrupt/unknown data, recovery, export/import, multi-tab conflict, scope and regression isolation. Verify relevant browser/device, orientation/touch, offline, release version and update behavior; record implemented vs deployed vs technically verified vs player evaluated. Do not claim device or enjoyment evidence from simulations. Keep recoverable Git checkpoint and selective game-specific scope. R02 accepted after eight-year player test. R03a authorized 2026-12-26; stop for real play and explicit evaluation before R03b. No additional game content preauthorized.

## R04 — Approved Alder Vale regional design (2026-12-26)
Six counties, three houses (one player, two computer), each starting with one capital; three unclaimed counties. Mature scale remains 24 counties and six houses. Shared borders, not corner contacts or roads, govern connectivity. Canonical proposed map adjacency now approved: Briarford–Westwood, Briarford–Willowbank, Westwood–Highmere, Highmere–Willowbank, Highmere–Oakridge, Oakridge–Willowbank, Oakridge–Eastwatch, Willowbank–Eastwatch. Render geometry consistent with this graph.

| County | Initial owner | Specialty | Constraint |
|---|---|---|---|
| Briarford | Player | Balanced | No exceptional advantage |
| Westwood | Unclaimed | Timber | Limited farmland |
| Highmere | Builder | Stone, defenses | Lower agriculture |
| Oakridge | Unclaimed | Livestock/dairy | Limited stone |
| Willowbank | Unclaimed | Grain | Limited timber/stone |
| Eastwatch | Merchant | Commerce/revenue | Resource dependence |

County development, population, improvements and local resources belong to the county, not its house. Unclaimed counties continue modest local stewardship and cannot expand. All counties advance together on deliberate strategic End Turn. Direct management and optional steward priorities (balanced, food, revenue, construction, resources) reduce administration. Use common economic rules with modest calibrated geographic modifiers. Builder prioritizes stone, defense, security and connected expansion; Merchant prioritizes prosperity, trade and relationships. Personalities are extensible decision preferences, not special powers or resource cheats; later houses may have other priorities. R04a uses economic decisions only, not premature trade or expansion.

Claimed counties must connect via same-house shared borders to current capital. Disconnected counties revert to unclaimed with improvements intact and must be reclaimed. A house may deliberately relocate capital to an already held county before End Turn; initial free relocation and elimination if capital lost without relocation are approved regional foundation defaults, subject to play evidence. Apply equally to rivals. R04a tests connectivity domain logic; player-facing relocation and claiming wait for expansion. R04b relationships, trade, recruitment and movement; R04c integrated territorial encounters and negotiated outcomes. Preserve independent tactical practice, history, existing county progress, offline capability and calendar. Explicit tested migration from schema 1; no silent reset.

R04a acceptance: graphical selectable region, persistent six economies, differentiated specialties and rival priorities, local stewards, regional reports, safe migration, connectivity tests (isolated groups, relocation, improvement retention), controlled 5/10/20-year economic simulations and relevant regression, release lifecycle and real-device checks. Exact modifiers and starting stocks require calibration. Existing economy remains the common owner of calculations. Do not introduce speculative logistics or full kingdom yet.

## R04b-2 — Approved competitive diplomacy direction (2026-12-26)
All computer houses independently pursue the same ultimate objective as the player: uniting the kingdom under their leadership. They must be capable of winning. Exact victory conditions remain open. Personalities guide preferences, not exclusive abilities; all houses use the same legal economic, diplomatic, territorial and tactical constraints, without hidden resource advantages or privileged information. Builder favors security, infrastructure and connected expansion; Merchant favors prosperity, commerce and negotiated cooperation. Both can use all available strategies.
Diplomacy distinguishes house-to-house relations from influence with independent counties. Candidate agreements include trade treaties, non-aggression pacts, mutual defense and broader alliances, with clear obligations, termination consequences and proportionate third-party reactions based on rivalries and interests. Computer houses may negotiate independently with each other. Neutrality, mediation, reconciliation, reliability and balance-of-power responses are desired strategic possibilities. Meaningful conduct and fulfilled or broken commitments should outweigh repetitive purchased goodwill. Show foreseeable consequences before player commitment; avoid arbitrary penalties. Establish relationship and treaty domain mechanics in R04b-2; actual military assistance waits for recruitment, movement and integrated territorial encounters. No territorial transfer or tactical integration authorized by this amendment. Exact mechanics, costs, AI thresholds, treaty effects and balance require calibration and acceptance before production integration.

## R04b-2 — Approved strategic personalities (2026-12-26)
All houses pursue kingdom unity and can win under identical legal rules. Personality is a weighted strategic preference, never an exclusive ability, resource advantage or predetermined outcome.

| Personality | Primary preference | Secondary preference |
|---|---|---|
| Diplomat | Relationships, treaties, peaceful allegiance | Economic development |
| Conqueror | Military strength, territorial expansion | Strategic alliances |
| Merchant | Commerce, prosperity, economic influence | Diplomacy |
| Builder | Infrastructure, productive counties, strong defenses | Measured expansion |
| Opportunist | Favorable circumstances | Adaptation to rival strategies |

Five governing requirements: equal rules; weighted preferences rather than rigid restrictions; situational awareness of geography, economy, relationships and relative strength; strategic consistency across turns; adaptability when circumstances warrant. Evaluate legal actions against longer-term objectives, competing costs and current conditions. A Diplomat may defend militarily; a Conqueror may negotiate; all strategies remain available to every house. Use only information legitimately available to the house. Avoid arbitrary random personality switches or hidden bonuses. Test differentiated choices under identical scenarios, resource constraints, adaptation and competitive viability before production integration.

Retain Builder and Merchant in the six-county Alder Vale test region. Introduce Diplomat, Conqueror and Opportunist when the map expands toward the approved six-house kingdom. No new houses, military mechanics, map expansion or victory thresholds authorized by this documentation amendment. Integrated diplomatic policy should use personality-weighted legal choices and preserve existing domain safeguards; exact weights and planning horizon remain provisional pending calibration.

## R04b-2 — Breakable commitments (approved 2026-12-27)
Treaties are commitments, not inviolable restrictions. Player and computer houses may withdraw or breach under identical rules, with explicit consequences; distinguish natural expiration, mutual termination, withdrawal and breach. Reliability belongs to the responsible house and is distinct from bilateral relations. Personalities and strategic circumstances guide decisions to honor or break commitments. Reconciliation through sustained good conduct is required; no purchased reputation reset. Exact penalties, recovery, obligations and military consequences remain provisional. Show consequences before player commitment; do not enforce nonexistent military mechanics.

## Adding Personality — Medieval Atmosphere & Character (approved 2026-12-27)

### Purpose
Make Crown & County feel like a living medieval kingdom rather than an administrative simulation. Atmosphere, recognizable characters, dry humor and meaningful feedback support the existing unhurried strategic game. User approved the combined direction and all proposed additions; implementation remains deferred to individually scoped increments. Examples are design references, not locked scripts or final asset specifications.

### Royal adviser
A recurring royal steward/adviser with a humorous English accent, dry wit and varied concerned, enthusiastic, sarcastic, solemn and exasperated deliveries. Erik performs the voice work; experiment with pitch, formant adjustment and EQ to distinguish the character from his natural voice. Create an event-based recording script before recording. Use original dialogue, multiple variations, priority and repetition controls; speak at meaningful events, not every click. All spoken information also appears in text. Preserve non-gratuitous encounters and peaceful alternatives.

| Event | Example line |
|---|---|
| Hunger | Your people are starving, my lord! |
| Low morale | The peasants are becoming rather restless, sire. |
| Low treasury | I'm afraid the royal coffers are looking decidedly empty. |
| Harvest | A splendid harvest, my lord! Even the granaries are complaining. |
| Treaty accepted | A most diplomatic achievement, sire. |
| Treaty broken | Well, there goes that friendship. |
| Construction | The work is finished, my lord. And remarkably, within budget! |
| Territorial encounter | The county awaits your decision, sire. |
| Peaceful surrender | The gates are open, my lord. Not a sword need be drawn. |
| Victory | The kingdom is yours, Your Majesty! |

### Rival nobles
Separate public medieval character identity from underlying weighted AI strategy. Approved character concepts and illustrative mappings: Countess (composed, politically astute; Diplomat), Bishop (patient, stability and influence; Builder or Diplomat), Baron (proud, assertive; Conqueror), Guildmaster (shrewd, personable; Merchant), Viscount (charming, adaptable; Opportunist). Each should have a reusable Sprite Factory portrait, heraldic crest, signature color, characteristic vocabulary and contextual diplomatic dialogue. Final names, exact mappings, artwork and roster assignments remain implementation decisions. Personalities guide but do not predetermine behavior; preserve equal rules and shared victory objective. No immediate new houses or map expansion.

### Opening story
Brief illustrated introduction for a new campaign only, not routine reopening. Approved sample:
> The king is dead, leaving no heir to the throne.
>
> Across the kingdom, the great nobles vie for the crown. Old alliances are tested, new ambitions arise, and the fate of the realm hangs in the balance.
>
> Through diplomacy, prosperity, strength and wise leadership, unite the kingdom beneath your banner.

Suggested title: A Kingdom Without a King. Action: Begin your reign.

### Diplomatic audiences and interface
Reusable formal audience window with counterpart portrait, identity, contextual dialogue, proposal/response, actual treaty terms and acknowledgement. Present acceptance, decline, incoming offers, expiry, broken agreements and important developments explicitly; never require searching for the result of an action. Show success only after committed transaction. Keep map and End Turn accessible while scrolling, prioritize incoming offers and active treaties, provide diplomatic activity indicators. Existing mechanics remain authoritative; presentation does not invent outcomes or obligations.

### Music and sound
Gentle atmospheric repeating medieval instrumental music, especially recorder or ocarina, with lute, harp and occasional soft percussion. Start with one restrained loop; expand when useful to pastoral county management, courtly diplomacy, restrained territorial tension, reflective winter and brief victory fanfare. Original or appropriately licensed assets, low default volume, independent persistent music/voice/effects controls, fully playable muted, pause when backgrounded. Compressed local/offline audio and real iPad/iPhone Safari playback testing; no external streaming dependency. Subtle effects such as quill writing, wax seals, coins and page turning.

### Visual atmosphere and chronicle
Heraldic banners identify territories; wax seals formalize treaties; parchment correspondence presents messages; seasonal presentation reflects the agricultural year; character reactions personalize encounters. A selective royal chronicle preserves significant milestones (first alliance, county joining the realm, major improvements), not every transaction. Reuse lightweight modular graphics and audio; prioritize meaningful feedback over decoration.

### Execution and acceptance
All above are approved future design objectives, not an instruction to implement simultaneously. Resume with meaningful scoped increments, initially leader identities/portraits, diplomatic audience feedback and layout improvements when authorized. Verify actual event-to-feedback correspondence, readable text, accessible dismissal, no repeated reward or action, offline assets, audio controls and device behavior as applicable. Exact scripts, assets, audio processing and final character assignments require implementation validation. All current campaigns are development test data; backward-compatible migration is not required during this phase, superseding earlier migration requirements for obsolete test saves. Current-version persistence and regression verification remain required.

## Approved foundational UI/UX redesign — 2026-12-28
Operator reports current UI cumbersome, difficult to navigate and generically AI-styled; approves total experiential recomposition under Module Library v3.6 and R09 UI-DESIGN-METHOD/UI-FOUNDATIONS. Preserve proven mechanics, state ownership, persistence and recovery; consequential functional changes require separate approval. Experience: feel like governing a medieval kingdom, not operating administrative forms. Select F Strategic Command Environment (persistent map anchor), E Living Activity Environment (county management), G Inhabited World (characters and encounters); Historical Craft identity with immersive environmental presentation. Provisional activity groupings Kingdom, County, Court, Chronicle; contextual actions, integrated resource awareness, accessible End Turn, clear outcomes, purposeful visual richness rather than generic cards and long scrolling panels. Lightweight HTML/CSS/SVG and reusable illustrated assets preferred, subject to evidence. Composition and activity relationships before components. Validate on intended Safari devices, preserve selection/context and meaningful decisions. Exact navigation, artwork, layout and functional changes remain open to audit and prototype evaluation.
