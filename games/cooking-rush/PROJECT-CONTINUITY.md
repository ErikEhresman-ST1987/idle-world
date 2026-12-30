# Cooking Rush — Project Continuity
## Current checkpoint
2026-12-11: Goal Box v0.1 approved and committed (0b323e23059cfe8af6d8ae794841cd83e1d2e44c). Existing root launcher inspected: Space Enterprise and Gold & Fortune links use games/<id>/. No Cooking Rush entry or launcher change yet.
Module Library README, START-HERE, MODULE-INDEX, development principles, lifecycle, Foundation template, graphics and verification routing, local JSON and offline shell contracts reviewed. Actual module source and detailed graphics recipes remain to be retrieved before use.
## Next meaningful slice
CR01: Foundation approval, then linked playable burger/drink practice shift as specified in docs/FOUNDATION.md. Protect sibling games and storage. Stop for verification and operator play before expanding.
## Evidence
Goal Box read-back verified. Foundation proposed, not approved. Implementation, deployment, device and offline checks pending.

## CR01 implementation checkpoint
Foundation approved. Eight runtime files committed; launcher linked at 8082239f51a3c60eec7f4d23eae9c5ea771598fb. Local JSON module source reviewed; adapted storage mechanics to block overwriting invalid saves. Offline shell source path returned 404; implemented scoped equivalent from documented contract, not copied proven source. Native SVG guide reviewed; temporary art only. Runtime tests, deployment, offline and device play pending. Next: verify practice shift before CR02.

## CR02 checkpoint
CR01 production tablet screenshots confirm 13 served, 0 lost, 2 discarded, $104, completed shift and best-score display. Pause/replay/offline not confirmed. CR02 approved and committed: direct griddle interaction, layered SVG food, CSS equipment, steam and pour effects, wider responsive layout; engine/data/storage unchanged. Native composition and reference-informed protocols reviewed; no new external reference photos inspected. Mobile compact dispenser hides pouring effect. Render inspection, runtime, deployment and operator acceptance pending. Next: verify CR02 before further mechanics.

## CR02 acceptance
2026-12-11: Operator confirms everything working, buttons work well, graphics vastly improved. iPhone portrait screenshot confirms production graphical kitchen, ready patty, bun and drink, 3 served and $24. CR02 accepted; no independent performance or offline verification. Next proposed CR03: expand cooking engine and menu; await scope approval.

## CR03a checkpoint
Approved and implemented lunch service: four griddle slots, two fryer slots, three selectable plates and three order tickets. Four deterministic rotating recipes, 12s arrival attempts, 40s patience, exact plate matching, prices $8–12; full queue skips arrivals. Nine isolated engine checks passed (capacity, parallel readiness, hamburger service, burn, discard, wrong recipe rejection, cheese meal, pause, end). Browser and deployment not yet verified. Storage schema unchanged; best score remains shared with practice build. Await operator acceptance before CR03b.

## CR03a1 startup repair
Operator screenshot confirms CR03a deployed but Start button unresponsive. Suspected mixed cached module versions; actual browser exception unknown. Created version-specific self-contained bundle, syntax checked, startup readiness gate and visible error reporting, updated scoped cache and launcher. Browser retest pending. No save reset or gameplay changes.

## CR03a player acceptance
Operator completed original CR03a on iPhone: 9 served, 5 lost, 8 discarded, $89. Reports all worked and gameplay fun; initially expected automatic serving but learned selected plate and green order matching, which worked well. Retain manual serving; clarify onboarding. Screenshot shows CR03a, not CR03a1; repair remains unverified. Proposed CR03b breakfast service awaits approval.

## CR03b / CR03b1
Breakfast and specialty drinks approved and committed; breakfast meal and pancake flip engine checks passed. Operator reported unresponsive breakfast controls and coffee. Identified invalid progress calculation subtracting cooking object instead of timestamp; corrected in source and versioned bundle. Coffee engine checks passed on two plates; added selected plate feedback and larger controls. Browser retest, deployment, lunch regression and offline verification pending. Exact cause of coffee symptom not independently confirmed.

## CR03b2 illustrated breakfast controls
Operator requested larger egg, bacon and pancake buttons with pictures. Reused existing SVG assets; equal-width three-column picker, minimum 82px height, green selected state, pointer-transparent icons. Versioned bundle syntax checked and committed. Device layout and deployment pending; no engine or storage changes.

## CR03b3 touch repair
Operator reports five taps on egg without collection before burning. Suspected repeated DOM text replacement during 200ms render cycle interfering with touch. Stable text updates, pointer-transparent button descendants, touch-action manipulation and destination plate hints committed; bundle syntax passed. Actual mobile cause and repair pending verification. Cooking timing unchanged.

## CR03b4 lunch controls
Operator requested same treatment as breakfast. Enlarged bun, cheese, cola and shake flavor controls to 82px minimum, reused native SVG food graphics, green flavor selection, separate clear row. Retained CR03b3 touch fixes. Bundle syntax passed; deployment and device verification pending. No engine or storage changes.

## CR03b5 persistent orders
Operator screenshot shows lower lunch controls visible but orders above viewport. Wrapped timer and order tickets in sticky service bar, compacted tickets and added short-height rules. Retained CR03b4 script unchanged; updated stylesheet, shell cache and launcher. Device scroll and deployment verification pending.

## CR04 business progression
CR03b5 accepted in playtest: 15 served, 0 lost, 0 discarded, $149 revenue. CR04 approved with dashboard facelift. Implemented schema-2 local progress, 25% rounded-up operating costs plus $2 per discard capped at revenue, one-time upgrades ($250 griddle, $350 heat, $300 fryer, $400 dining room), illustrated dashboard and shift report. Previous best retained, historical revenue unavailable. Fixed syntax corruption caused by replacement-string dollar tokens using callback replacement. Bundle syntax, purchase balance, duplicate purchase rejection, upgraded egg/fryer timing, patience/burn parameters and $111 profit checked. Browser, persistence and deployment verification pending. Pizzeria deferred to CR05.

## CR04a completion facelift
CR04 live iPad playtest confirmed by operator: 15 served, zero lost/discarded, $149 revenue, $38 costs, $111 profit and balance; opening dashboard praised. Approved receipt facelift implemented: performance rating, medal/stars, service counters, itemized earnings, reduced-motion-aware profit animation, record recognition and cheapest unowned upgrade goal. Bundle syntax and rating edge cases passed. No economy, engine or save schema changes. Live CR04a deployment and device testing pending; purchase/persistence acceptance still pending.

## CR04b lunch usability
Operator accepted CR04a completion screen and breakfast; lunch discard window and access to cheese/ingredients problematic. Screenshot confirmed $143 cumulative funds ($111+$32). Lunch-only hold doubled 6 to 12 seconds, heat upgrade adds existing 4 seconds. Ready progress shows remaining hold. Compact lunch layout moves prep immediately below griddle/fryer, shake mixer below prep, four-column ingredient row, minimum 58px targets, sticky prep on wider screens. Breakfast rules and CSS unchanged. Bundle syntax and lunch/breakfast hold boundary tests passed. Deployment and device layout pending.

## CURRENT HANDOFF — 2026-12-13 (supersedes older next-step notes)
Read [Goal Box](docs/GOAL_BOX.md), [Foundation](docs/FOUNDATION.md), then this checkpoint. Main branch; current source CR04b; operator confirms update received and all lunch orders filled for first time, but interface remains cumbersome. Breakfast, dashboard and receipt accepted. Funds accumulation verified across shifts; upgrade purchase and offline regression not yet confirmed. Next proposed CR04c: retain timing, persistent orders, reorganize prep and consider dedicated vanilla/chocolate stations; seek scope approval before implementing. CR05 playable Italian Pizzeria follows interface acceptance; not implemented. Preserve schema2 progress and existing scores. Foundation schema1 and original increment sequence are historical; backup/restore remains outstanding. Source: index.html, app.js, engine.js, data.js, graphics.js, storage.js, styles.css, sw.js and versioned diner-CR04b.js. Shared launcher now orders Cooking, Gold, Space, has SVG teasers and bottom update control; launcher commit 92592fe1a0f2fc058f8f86992df1d33b7c3a845c. Operator accepted preceding update control; latest teaser deployment not independently verified.
## CR04c — approved and implemented
Dedicated vanilla/chocolate mixer slots retain two-slot capacity and original timing. Lunch-only compact workspace, tablet side-by-side prep and cooking, phone stacked, hide header during lunch. Correct missing-bun hint. Syntax and engine shake collection/guard and breakfast egg regression passed. Device layout, deployment, offline and purchase verification pending. Next CR05 after acceptance.

## CR05 — Italian Pizzeria
CR04c accepted by operator 2026-12-14. CR05 approved and implemented: $750 purchase, shared schema2 balance with optional validated pizzeria fields, separate oven/heat/room upgrades, four pizzas, three prep plates and ovens, 180s shifts, 12s arrivals, 45s patience, 10s bake and 12s hold. Sauce and mozzarella required on all pizzas; toppings exact, slice before serve. Native SVG pizzas, brick oven CSS, shared receipt and dashboard. Beverage station deferred; no drinks in pizza orders. All four recipe paths and purchase guards passed isolated tests; browser, deployment, offline, full diner regression and balancing pending. Next operator playtest before expansion.

## CR05a
CR05 live confirmed on iPad; recipe visibility lacking. Added ingredient lists derived from recipe masks on tickets and plates, SVG topping icons, larger controls and distinct oven states. No engine/economy changes. Syntax passed; live device testing pending.

## CR06 — Chinese Wok Kitchen
CR05a accepted by operator. CR06 approved and implemented: $1500 restaurant, three woks, four sequential recipes, rice/noodle stock, three plates, shared funds, independent upgrades $450/$500/$600. 180s shift, 12s arrivals, 55s patience, 3s ingredient steps, 14s hold, 6s side prep. Invalid recipe prefixes disabled. Four recipe paths and purchase checks passed isolated tests; browser, deployment, persistence and full regression pending. Next operator playtest.

## CR06a — tips and performance bonus
CR06 accepted by operator. Approved $2 tip at >=75% patience, $1 at >=50%, otherwise zero; $15 for existing three-star rating. Tips and bonus exempt from expenses; separate receipt lines and tip toast. Boundary, profit, syntax and serving path checks passed. Live playtest pending.

## CR07 — Mexican Cantina
CR06a tips confirmed by operator; three-star bonus live confirmation pending. Approved $2500 cantina implemented with four recipes, four grill slots, two warmers, rice/beans, three plates, four-portion stock, folded/grilled quesadillas, shared tips and bonuses. 180s shift, 60s patience, 16s hold; upgrades $650/$700/$800. Isolated recipe, stock, tip, purchase and syntax tests passed. Browser deployment and device regression pending.

## CR07a — Wok usability
Operator reported unclear disabled ingredients. Added optional order assignment to empty selected wok, recipe progress, exact next ingredient highlights, countdown and differentiated ingredient/plate SVGs. Existing sequence/timing/economy unchanged. Assignment and sequence guard tests and bundle syntax passed; live device test pending.

## CR07b — Wok clarity and balance
Operator reported one meal per shift. Approved distinct SVG ingredients, stations and plates, auto free-wok assignment, tap ready wok to collect, prominent next ingredient. Wok timing 2s steps, 75s patience, 24s hold, 4s sides, 15s arrivals; upgrades 1s/85s/28s. Isolated timing, assignment, rice, collection, serving and syntax tests passed. Cantina arrival interval retained at 12s. Live playtest pending.

## CR07c — Wok workflow redesign
Operator reported tiny menus, unclear meal identity and side rice. Approved large meal names, recipe color matching, wok number on ticket, large selected-wok next action, explicit side rice and plate completion, contextual actions, larger responsive controls. Ingredient selection and timing retained. Syntax, identity and rice gate tests passed. Browser/device verification pending.

## CR08 — Dim Sum Kitchen
Replaces unsuccessful sequential wok gameplay. Four dedicated stations, batches of three, 6/8/5/4s, counter capacity six per item, three baskets, four combinations, exact matching, $14/$18, tips and bonuses retained. Existing wok ownership and upgrade keys retained; speed -1s, hold +10s, patience +10s. Batch, stock, matching, revenue and syntax tests passed. Browser playtest pending.

## CR08a — Green tea and graphics
CR08 accepted by operator. Added fifth station, 5s brew, three cups, six stock, +$3, tea on every third generated order. Basket supports three foods plus tea. Existing food timing and combinations retained. Detailed bamboo, metal equipment, jade teapot SVG and cooking motion. Five-station, tea sale, four-item basket and syntax tests passed; live verification pending.

## CR09a — Restaurant environment architecture
Operator approved overhaul after CR08a screenshots: food good, interfaces not restaurant environments. Module Library graphics protocols reviewed. Architecture and protected gameplay, sequence and verification recorded in docs/CR09-RESTAURANT-ENVIRONMENTS.md. No runtime changes. Next CR09b breakfast environment, operator visual acceptance before expansion.

## CR09b — Breakfast diner environment
CR09a approved. Breakfast-only illustrated wall/window, shelf, signage, chrome griddle/toaster, coffee machine and red-trim counter. Existing JS bundle and action bindings retained. CSS scoped to breakfast. Source checks only; live rendering, device and gameplay regression pending. Next operator visual acceptance before lunch.

CR09b operator visual acceptance: 2026-12-15, iPad screenshot shows updated breakfast environment and two orders served; operator: 'Excellent job! This was good'. Next CR09c lunch environment. Full regression not independently verified.

## CR09c — Lunch diner environment
Approved after breakfast visual acceptance. Lunch-only wall/signage, chrome griddle, fryer basket mesh, shake mixer housing, cola dispenser styling and red-trim prep counter. Tablet two-column layout retained and expanded; phone reflows. Existing runtime bundle and action attributes unchanged. Source checks passed; actual render, deployment, device and regression tests pending.

CR09c operator visual acceptance: 2026-12-15, iPad screenshot confirms lunch environment rendered; operator: 'Great job. This is looking much better.' Full gameplay regression not independently verified. Next CR09d Italian Pizzeria.

## CR09d — Italian Pizzeria environment
Approved after lunch acceptance. Added native SVG Italian streetscape, sign, olive oil/herb/utensil shelf, wood prep surfaces, ingredient wells and arched brick oven styling with baking glow. Existing runtime and IDs retained. Source checks passed; deployment, rendering, device and regression tests pending.

CR09d operator visual acceptance: 2026-12-15, iPad screenshot confirms pizzeria environment rendered; operator: 'Also much better. The pizzeria is looking great now.' Full gameplay regression not independently verified. Next CR09e Dim Sum Kitchen.

## CR09e — Dim Sum environment
Approved after pizzeria acceptance. Added native SVG courtyard lattice window, lanterns, jade signage, ceramic tea ware and bamboo shelf, wood counters, differentiated station housings and recessed serving areas. Existing runtime, food art and IDs retained. Source checks passed; deployment, rendered appearance and regression pending.

CR09e operator visual acceptance: 2026-12-15, iPad screenshot shows updated Dim Sum environment, four orders served and $67 revenue; operator: 'Looks great!' Full independent regression pending. Next CR09f Mexican Cantina.

## CR09f — Mexican Cantina environment
Approved after Dim Sum acceptance. Added native SVG arched courtyard window, flowering pots, Talavera-inspired tile pattern, cantina signage, clay pots, peppers and utensils; rustic counters, grill, warmers, ceramic ingredient wells. Existing runtime and IDs retained. Source checks passed; deployment, rendered appearance and regression pending. Final CR09 visual acceptance pending.

CR09f operator visual acceptance 2026-12-15; food art requested. CR09g approved: distinct native SVG ingredient shapes, tacos, burrito, quesadilla stages and layered nachos. Runtime art and render cache key only changed. Deployment, syntax/runtime and visual regression not independently verified.

## CR10 simplified Cantina
Operator approved simplification after tortilla collection issue (cause unverified). Four dedicated meal stations, collect to plate, optional limeade $3, no ingredient stock. Existing ownership, upgrades, prices, shift and tips retained. Core smoke test passed. Future restaurants: speed and multitasking, no complex sequencing or inventory. Browser/deployment pending.

CR10a approved: restore three-component meal assembly, chicken/beef cooked directly to selected plate, unlimited bases/grouped toppings, separate quesadilla grill, limeade retained. Core tests for all four recipes passed; browser and deployment pending.

CR10a operator playtest accepted. CR10b approved visual-only tortilla distinction: golden small vs pale large SVG, brown/blue labels on ingredient controls and recipe tickets, matching plate accents. SVG checks passed; gameplay core unchanged. Deployment and device verification pending.

CR10b accepted by operator: Mexican balance and visuals excellent. CR11 plan approved: a pizzeria frequency balance, b restaurant exterior illustrations, c optional difficulty. CR11a changes only pizza arrival interval from 12 to 10.5 seconds (+14.3% frequency). Simulation passed: 18 possible arrivals vs 15, unchanged patience and bake. Device playtest pending before CR11b.

CR11a operator playtest accepted: pizzeria Normal order speed perfect. All four restaurants' existing balance is now the Normal baseline.

## CR11b — Restaurant selection screen
Approved 2026-12-15. Shared funds, four consistent restaurant cards with native SVG storefronts, retained meal art and existing shift controls, equipment sections collapsed by default and visible only for owned restaurants, responsive two-column/one-column layout, action rows ready for optional difficulty selectors. Gameplay bundle, save schema, order timing, profits and purchase logic untouched. Static verification: all original IDs retained exactly once, five game/result sections byte-equivalent under DOM parsing, four valid exterior SVGs, service worker syntax valid. Browser/device verification pending (local Chromium executable unavailable). Next CR11c: optional difficulty after CR11b operator acceptance.

CR11b operator acceptance 2026-12-16: played successfully; next step approved.

## CR11c — Optional difficulty
Normal is unchanged. Each of the five shifts has its own accessible Normal/Hard/Expert selector next to Start, initially Normal; locked restaurants hide their selector until purchased. Hard uses 1.15x order frequency and 5% net profit bonus; Expert uses 1.30x and 10%. The bonus is rounded to the nearest whole dollar after the existing revenue/cost/tip/star calculation and shown separately on the receipt along with the level. Play again retains the selected difficulty; no save-schema change. Existing shift duration, menus, cooking, patience, upgrades, order slots, and business accounting otherwise unchanged.
Verification: JS syntax and HTML ID/default checks pass. Full state comparisons against CR11a Normal across five shifts with and without equipment upgrades pass; ideal available-slot arrivals (Normal/Hard/Expert): breakfast 15/18/20, lunch 15/18/20, pizza 18/20/23, dim sum 12/14/16, cantina 15/18/20. 180 reward cases pass; mocked DOM tests for 15 launches/receipts/single cash credit/retry and three ownership transitions pass. Real-device difficulty balance and visual tests pending.

## CR11c — Operator acceptance and stable checkpoint
Operator completed all Hard shifts without any missed meals or equipment upgrades; increased concentration was required but the pacing was enjoyable. Expert was also playtested and accepted as perfect; no further balancing requested. Normal had already been accepted. All three levels are accepted; preserve this baseline. Actual device play accepted.

## CR12 — Active direction
2026-12-16: Operator approved business opportunities as the sole current development priority after the brainstorming/research pass. Other expansion branches (reputation, new restaurants, broader business expansion) are optional and parked, not committed increments. Detailed active direction, initial contract examples and proposed first playable increment with acceptance criteria are in [docs/BUSINESS-OPPORTUNITIES.md](docs/BUSINESS-OPPORTUNITIES.md). Next: review first playable contract scope, then implement and verify one integrated increment; no gameplay code changed in this documentation checkpoint.

## CR12–CR13c — Operator acceptance and current baseline
CR12 business opportunities, CR12a shuffled orders, CR12b expanded recipe combinations, CR13a nine rotating opportunities, CR13b Bakery & Café and CR13c visual differentiation implemented. Operator reports opportunities and randomization working well, bakery playable and visual refinement working; bakery is similar to Dim Sum. Preserve existing gameplay, save compatibility and optional progression. Independent full device regression remains outstanding.

## CR14–CR16 — Approved expansion (2026-12-18)
CR14 French Crêperie: four griddles, three plates, pour batter, timed first side, explicit flip, timed second side, transfer, select fillings, fold, serve. Initial eight sweet/savory recipes: chocolate, strawberry, banana/chocolate, strawberry/banana, ham/cheese, spinach/cheese, ham/spinach, ham/spinach/cheese. Reuse existing shift, receipt, difficulty and contract patterns; native SVG/CSS. No batch stock mechanic. Validate all recipes and action boundaries, timing, save compatibility, purchases, shift settlement, browser startup, deployment and operator playtest before next increment. Pricing and timing provisional until tested.
CR15 optional rotating special service shifts: pancake festival, burger bonanza, Italian food festival, tea celebration, taco event, morning coffee rush, Parisian dessert festival. Distinct from contracts; normal shifts untouched; no real-world deadlines; modest bonuses. Detailed balance after CR14 acceptance.
CR16 mastery: per-shift/difficulty best stars, meals, profit, perfect shifts and event completions. No new currency or grind; historical records not fabricated. Detailed design after CR15 acceptance.
Only CR14 active; CR15/16 approved direction, not implemented. Protect relaxed reflex-based gameplay.

CR14 implementation committed: four two-sided griddles, three plates, six fillings, eight recipes, $5500 purchase, $950/$1000/$1100 upgrades. Five/four-second sides, ten-second tolerance, 12-second Normal arrivals. 339 targeted action, timing, purchase, shift and HTML reference assertions passed; syntax passed. Native SVG/CSS; shared settlement and order engine. Full browser startup, visual quality, live deployment and operator balance pending. CR15 waits for operator acceptance.

CR14 operator acceptance: 2026-12-20, screenshot confirms playable crêperie, operator loves mechanic; graphics below desired quality. CR14a approved and implemented: detailed native SVG Parisian interior, recognizable fillings, griddle and plate art, differentiated side states, local steam/flip CSS with reduced motion and pause. Consulted Module Library v3.3 and graphics component guidance. 90 SVG string generation checks, syntax, unique HTML IDs and runtime scope comparison passed. No gameplay or save changes. Actual rendered inspection, device performance, visual acceptance and deployment pending. CR15 remains next after CR14a acceptance.

## CR-G01 — Rich graphics modernization
2026-12-28: CR14a accepted by operator. CR15/16 deferred while approved SVG-R08 graphics modernization proceeds. G01a Diner first, G01b Pizzeria/Dim Sum, G01c Cantina/Bakery/Creperie, G01d integrated performance and conditional optimization. Consulted SVG-R08 v1.0, graphics START-HERE and principles v3.6. G01a committed: breakfast/lunch walls, storefront chrome, food depth and equipment CSS; existing controls and gameplay unchanged. 14 SVG string checks, syntax, unique static IDs and runtime scope comparison passed. Combined JS/HTML source character delta +10335 (not UTF-8 or transfer measurement). Actual rendered comparison, Safari gameplay, offline and performance pending. No optimization before appearance acceptance. Next G01b after operator review.

## CR-G02 — Living Pizzeria experiment
2026-12-28: Operator accepted G01a appearance and proposed animated diverse customers at counter. Approved G02a curated customer studio, G02b rich pizzeria counter/environment, G02c actual order-state binding; defer remaining G01 and CR15/16. Preserve gameplay, timing, saves and touch controls. G02a isolated customer-studio/index.html and customers.js committed; 12 adult identities, five action previews, three counter positions, CSS articulation, pause and reduced motion. Consulted SVG-R08, modular characters, articulated motion and principles v3.6. 60 generated SVG checks, 120 unique paint IDs and script syntax passed. No production runtime changed. Visual quality, gait, hand/box contact, browser performance and deployment require verification; no automatic state cycle or actual order integration yet. Next G02b after operator visual review.

G02a-1: operator accepted smooth animation, rejected facial shading and surrounding hair; approved face/hair/clothing refinement and waist-high counter occlusion. Implemented skin-relative shading, separate hair silhouettes, jaw/nose variation, four garment details, larger counter characters and raised foreground. Existing articulation preserved. 60 SVG generation checks and syntax passed; actual appearance and counter occlusion pending operator review. Production game unchanged.

G02a-2: operator accepted counter and overall character refinement but noted beard-like shading on some women. Removed face gradient for all cast, added subtle localized cheek highlights and skin-relative nose/mouth/age detail strokes. 60 generated SVG checks and syntax passed; CSS unchanged. Preview version updated; visual acceptance and deployment pending. Production game unchanged.

G02a-3: operator accepted facial refinement; noted mismatched forward-facing anatomy. Replaced side-facing shoes with mirrored forward shoe shapes and rendered both arms consistently in foreground. Existing animation CSS, facial art and counter unchanged. 60 generated SVG anatomy checks and syntax passed; visual acceptance and deployment pending. Production unchanged.

G02a-3 accepted by operator as perfect. G02b isolated pizzeria-studio preview committed: existing accepted character renderer and motion, rich wall with masonry, waist-high counter, three aligned sample order cards, kitchen plates/ingredients and illustrated brick ovens. Responsive layout, manual pose controls, reduced motion and pause. Inline script syntax passed; actual visual layout and deployment pending. Sample kitchen controls are illustrative, not playable. Production runtime and saves unchanged. G02c live order binding after visual acceptance.

G02b accepted by operator except illustrative missing controls. G02c integrated accepted customer renderer and counter into production pizza service, retained all existing kitchen controls and core pizza action/tick/start/init functions verbatim. Visual state derives from existing order ID, time and patience; departure inferred from removal and expiry. Syntax and seven state checks plus four source comparisons passed. Existing pizza and topping art retained; richer food artwork remains pending. Physical device, offline, deployment and visual handoff verification pending.

G02c failed device acceptance: blank clock, tickets and controls. Isolated customer rendering after core kitchen render with guarded fallback and visible diagnostic. Root cause not reproduced in mocked DOM; 12 normal visual checks and injected missing-child failure passed. G02c1 requires physical verification. Operator proposed end-round-early option; design pending.

CRG02c1u: update delivery repair after operator remained on CRG02c. Fresh shell installation, immediate worker activation, no-store network requests, current-cache-only fallback, launcher version reference and fetched version check. Runtime and localStorage unchanged. Syntax checks passed; device and deployment acceptance pending.

G02c1u operator confirmed kitchen recovered but counter blank with active orders. G02c2 explicit SVG and grid sizing, DOM presence check, visible customer/order count and failure diagnostic. Root cause not yet confirmed; syntax passed; physical rendering pending.

G02c3 root cause: customer functions outside kitchen closure referenced closure-local $ helper, including error handler. Use document.getElementById directly. 60 cast/pose and four mocked live DOM checks passed; physical acceptance pending.

CRG02c3 operator accepted live customers and facial animation on iPad. CRG02d adds persistent native SVG oven fire layer with independent CSS motion, existing state binding, pause and reduced-motion support, hides normal customer count while retaining error reporting. SVG-R08 consulted. Syntax, generated markup scope, state boundaries and version references passed; actual visual/performance/offline acceptance pending. No economic or gameplay changes. End shift early remains separate.

CRG02d operator accepted oven animations. CRG03 adds confirmed End Shift while paused across seven shifts, retains sales/tips less normal costs, excludes ratings, bonuses, records, completed shift count and contract progress. Targeted helper and profit checks passed; device and deployment acceptance pending.

CRG03 operator screenshots confirm Pizzeria early-end confirmation and zero-sales receipt; partial earnings acceptance pending. CRG04 adds shared customer rig and state mapping to diner breakfast/lunch, independent visual state, compact red/chrome counter and local cooking effects. SVG-R08 consulted. Syntax and four pose checks passed; actual rendering, performance, full regression and offline acceptance pending.

## CRG04b–CRG05b — accepted graphical refinements (2026-12-29)
- CRG04b restored Diner customer personality and animation; CRG04c fixed ticket artwork cache identity (mode/order/recipe) and mode-specific scenery, removing duplicate lunch strip. Operator confirmed both fixes.
- CRG05 integrated Dim Sum customers and scenery; operator accepted these but rejected generic whole-art cooking motion. CRG05a introduced five dedicated SVG stations with local steam/bubbles, lifting steamer lids and fryer basket. Operator liked frying effects but rejected fading/scaling. CRG05b scoped CSS to keep active stations and art fully opaque and stationary, preserving local effects and disabled input. Runtime identical to CRG05a; operator accepted on iPad with cooking and ready screenshots. No gameplay changes or measured performance claim.
- Release: [CRG05b](https://erikehresman-st1987.github.io/idle-world/games/cooking-rush/?v=CRG05b), release commit 26f1ce95b02e0b07edd3d3f5a29467021895014e. Shared lessons recorded in Module Library graphics/components/rich-native-svg.md.
- Next CRG06 Mexican Kitchen: brainstorming only; preserve existing three grill controls (chicken, beef, assembled quesadilla), plate/ingredient/drink mechanics, timing, saves and recipes. Design purpose-built equipment and local cooking effects, integrate customers and existing scenery; no new actions without approval.

CRG06 implemented Mexican Kitchen customer scene, three dedicated SVG cooking stations (two skillets with local spatula/meat movement and a closing/opening quesadilla press), six ingredient illustrations and limeade dispenser. Existing Mexican gameplay core unchanged; ten SVG generator checks and syntax passed. Finished meal variant recognition extended; existing plate artwork otherwise retained. No pouring animation yet. Physical appearance, animation, performance and deployment acceptance pending.

CRG06 operator accepted spatula and quesadilla press; requested refinement of cheese, rice & beans and toppings because small repeated shapes read as dots. CRG06a replaces only those three ingredient illustrations with larger distinct shredded cheese, rice grains and curved beans, leafy lettuce and chunky tomatoes. Syntax, three generator checks and exact source scope comparison passed. Physical appearance and deployment pending.

CRG06a operator accepted the refined Cantina ingredient artwork and confirmed the Cantina is complete for this graphics pass. Preserve accepted equipment and ingredient art. Lesson: recognizable silhouettes and differentiated food portions at actual control size take precedence over repeated fine texture. No further Cantina changes requested.

CRG07 approved and implemented living Bakery: existing scenery behind animated customers, three oven state illustrations with timer-driven pastry growth/browning and heat/steam, drip carafe and espresso cup fill, richer plate and ticket artwork. Oven doors switch open/closed with state (not continuous mechanical travel); station SVG updates in 12 progress steps. Syntax and 25 artwork generation checks passed; actual Safari appearance, animation cadence, layout, offline and deployment pending. Gameplay functions unchanged.

CRG07 operator accepted Bakery design and appearance except three small pastries in ovens. CRG07a displays one representative pastry at scale 1.02 instead of three at .53; centered at (60,53). Batch quantity remains three. Exact single source substitution, syntax and 12 oven state checks passed. Physical acceptance pending.

CRG07b operator requested equipment-first controls after accepting single pastry. Found inherited .pz-art height 48px and bakery SVG max-height 75px. Scoped CSS gives equipment full available cell width at native 120:100 aspect, removes height caps, reduces label/status typography and padding; five columns above 540px, three on smaller screens. Existing CRG07a JS retained unchanged. Source checks passed; actual Safari layout and deployment pending.

CRG07b operator accepted equipment-first layout as beautiful. CRG07c applies equivalent full-width artwork, compact typography and padding to serving counter only, preserving plate artwork aspect 120:70, five columns above 540px and three on smaller screens. Existing equipment CSS and gameplay JS unchanged; exact scope and release checks passed. Physical acceptance pending.

CRG07c operator accepted Bakery as gorgeous and complete. CRG07b/c image-first equipment and serving counter accepted. Earlier restaurant refinements deferred by operator; next focus CRG08 Crêperie brainstorming. Preserve Bakery.

CRG08 approved and implemented: image-first griddles, ingredients and plates; localized batter pour/spread, rotating T-spreader, spatula-assisted flip and folding flap animation; six richer ingredients; animated customers over existing scenery. Existing gameplay untouched. Syntax and 60 SVG generation checks passed. Animations are stylized state-triggered sequences, not physics simulations; physical Safari acceptance and deployment pending.


CRG08 operator accepted spreader and spatula animations, image-first presentation; requested correction of container appearing on plated chocolate, sparse thick cheese shreds and rigid fold (iPad screenshots). CRG08a approved and committed: separate applied chocolate and cheese artwork, deterministic filling layering and placement, softer folded geometry and adjusted CSS fold pivot/skew; shared ticket renderer retained. Source comparison confirms all JavaScript outside crepeArt unchanged; CRG08 runtime preserved. New runtime readback and release references checked. Syntax execution, rendered inspection, Safari gameplay/offline and deployment acceptance not independently verified. Next operator appearance and gameplay test; do not claim measured performance improvement.

CRG08a operator acceptance (2026-12-29): operator reports appearance beautiful and everything working really well. Crêperie graphics accepted; all six restaurants/seven shifts have operator-accepted graphics for this modernization pass. Earlier restaurant refinements remain deferred; CR15/16 remain deferred pending direction review. Operator report establishes real-use acceptance, not independent exhaustive regression or measured performance. Preserve accepted baseline.
