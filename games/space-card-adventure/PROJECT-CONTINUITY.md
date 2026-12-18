# Orion’s Odyssey — Project continuity

**C01c-4 · Disruption practice match · December 18, 2026**

[Goal Box](GOAL-BOX.md) · [Foundation](PROJECT-FOUNDATION.md) · [Research](research/card-mechanics-balancing.md)

Idle Games lives in ErikEhresman-ST1987/idle-world on main. The game retains the space-card-adventure directory. The operator named the game Orion’s Odyssey and authorized C01 and the launcher position immediately above Space Enterprise. Pre-C01 recovery point [6917b38](https://github.com/ErikEhresman-ST1987/idle-world/commit/6917b38b96887b5874508ee91b3a3a10d5bf3c8d). Revert only C01 changes if recovery is needed.

## C01c-4 · Current practice experiment

Approved December 18 following [mixed obstacle research](research/mixed-obstacle-research.md). On iPad C01b lasted seven rounds but Explorer lost decisively and obstacle choices remained unclear. This slice tests whether reserving one point and selecting affordable obstacles creates understandable consequences.

New matches mark rules C01c-4. Three action points, 125 VP, rotating missions, decks and victory conditions remain unchanged. Positive obstacle allowance draws at least two cards, without increasing its spending budget. Zero draws none. Both Solar Flare copies in the suggested deck are disruptions (cost 2, Science 2 + Engineering 1). All other designs remain barriers. Custom decks remain editable under the existing three-copy cap. If required skills are missing, pay one remaining action point per disruption or fail. Passing counts toward cleared opposition as before. Explorer uses the tested public-information sequence search and reserves its last point when an attempt is ready; no wider AI changes. The table previews costs and outcomes and persists an explicit human payment choice before resolution. Existing C01/C01b matches without the new rules marker retain their original obstacle draw, barrier and spending policies and storage namespace. Rematch starts the new rules.

Recovery checkpoint [37a273a](https://github.com/ErikEhresman-ST1987/idle-world/commit/37a273a0023616488510edce5cfe2073ead3e666). If reverting while a C01c-4 payment is pending, finish that match or retain its saved data before loading earlier code. New pending phase is not supported by older code.

Verification: 15 focused Node checks passed (zero/one-point allowance, legacy rules, skills, payment/reload/decline, no-point block, Explorer equivalent, defense preference, multiple disruptions, invalid selection, victory duplicate protection, same storage, rematch). Existing UI interaction harness and 100-game conservation harness passed. 12,000 engine simulations (1,000 seeds × two seats × two starting orders per strategy comparison) preserved card totals, budgets, outcomes and win rules. Reserve vs spend: 54.825% reserve wins, 8.554 rounds, 23,826/46,756 successes, 1,205 payments. Both reserve: 8.469 rounds, 24,388/45,498 successes, 23,392/45,498 effective defenses, 2,320 payments, 2,250 first-player wins. Both spend: 8.702 rounds, 23,406/48,500 successes. All three zero draws. Results exactly reproduced historical FixedMid or equivalent controls. Run `node games/space-card-adventure/tests/c01c4-tests.cjs` and `node games/space-card-adventure/tests/c01c4-balance.cjs` from repo root. C01c-3 research scripts were written against earlier engine blob; run them at 37a273a rather than patching the updated engine.

Physical Safari, offline and player acceptance are pending. Check Pages against exact publishing commit separately. On device, begin a new match, retain one point when ready, assess the Solar Flare payment prompt and whether other obstacles still matter. Pay or decline and check the result; reopen during a payment choice to verify continuity. Try the opposing response. Stop for real play before changing other mechanics, opponents or expanding content.

## C01b · Prior practice experiment

The first iPad win took four rounds. Spending, mission timing and the reason to limit crew were unclear. C01a also resolved player attempts without asking Explorer to defend. The table now uses the same defense decision as the engine tests, including in resumed games.

For new games this experiment supersedes the earlier numbers in the foundation. Spend three points a turn. Reach 125 VP with both mission types. Each side shuffles all eight existing missions separately and exposes three. A success replaces that mission while supplies last. A block leaves it open. Personal and obstacle decks remain editable. Mission selection is suspended during this test. The old five-card selection remains in the saved deck for compatibility. An existing match without a mission queue retains six points, 100 VP and fixed missions. Rematch starts C01b.

Review the opening missions before choosing redraws. Hand cards identify useful missions. Attempt buttons preview the rival’s obstacle allowance for the selected team. The last turn for each side lists round, plays, draws and outcome. The match log has more detail.

Node verification used 2,000 shuffled seeds with both starting orders, suggested decks, mirrored Explorer decisions and event redraws. The 4,000 games averaged 8.19 rounds with 2,215 first-player wins, no draws and 23,486 successes in 44,304 attempts. Mission and personal card counts held throughout. Simulated UI checks covered a live defense, blocked and successful replacement behavior, save restoration, original rules, both victory conditions and rematch. Baseline simulations already used defense, so they cannot quantify the effect of the earlier interface bug.

Human acceptance pending. On iPad check whether spending the final point, choosing a mission and leaving crew behind feel consequential. Watch first-player advantage and inaccessible missions with specialized decks. No device, timing or offline verification yet. Recovery point 273856a. Keep expansion on hold.

## First playable match (historical)

The launcher points to this folder. index.html and orbit.svg provide the practice interface and original illustration. match.js owns the 33-design practice catalog, rules and normal Explorer decisions. table.js owns editing, presentation and local practice storage under idle-world:space-card-adventure:C01. Keep this separate from future owned collections. The three editable selections open with a suggested build. Revisit whether hands and decks support multiple strategies through real play.

Provisional rulings for C01: random first player, one ship and one crew minimum, events last the turn, unspent points expire, and unneeded challenges return to the bottom. All practice obstacles stop the attempt on failure. Only passed challenges reduce future opposition. A 30-round draw bounds repeated failures. Verify recurring blockers and skill-poor decks through play. The Explorer uses public information, its own cards and immediate skill needs. It favors small teams and affordable blocking responses. Additional personalities, permanent rewards, backups, production artwork, offline installation and full collection progression remain deferred.

## C01a — Turn and mission clarity

iPad play exposed silent unavailable missions, unclear spending and ambiguous obstacle wording. Keep C01 saves and match rules. The launcher and game request the updated interface. Check the computer identity, mission inspection before deployment, helpful cards, green free attempts, obstacle predictions and latest result explanations. Earlier checkpoint f8c52739bfaa40e036ffaf3b76ce12956d3fbde8.

Node interaction fixtures passed for the Quarantine response and Halcyon + Ada Kest before and after spending the final point. Restoring an obstacle response, rematch and simulated completion passed. Verify visual layout, Safari and actual clarity on device. Pause expansion pending that feedback.

## Evidence and next check

100 local simulated matches finished with a winner, checking personal and obstacle totals and nonnegative spending. A Node harness exercised editing, redraw, deployment, human obstacle responses, saving and restoring response state, rematch and leaving. The local Chromium executable was absent. No physical Safari, visual, offline, or human balance acceptance yet. Verify Pages separately.

On iPhone and iPad, open from Idle Games, swap a card, start, redraw, deploy, attempt missions and obstruct the rival. Reload at a response, finish and replay. Check sibling links and existing saves. Ask whether the player can identify a deck or play change worth trying. Keep, modify or remove based on that play before expanding.

## Conditional follow-up

- Add a persistent randomized collection, multiple decks and earned boosters. Test overlapping rewards, full rarity pools, recovery and duplicate protection.
- Review six representative illustrations at hand size and enlarged before scaling. Expand opponents and content only as useful.
- Verify offline startup, scoped caches, updates, device layouts and save compatibility before full release.
