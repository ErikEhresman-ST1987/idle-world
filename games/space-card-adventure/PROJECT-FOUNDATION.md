# Project Foundation — Competitive Space Adventure CCG

**Version 1.0 · Approved December 17, 2026**  
[Goal Box](GOAL-BOX.md) · [Current handoff](PROJECT-CONTINUITY.md) · [Balancing research](research/card-mechanics-balancing.md)

Space Card Adventure is a working name. The player builds a deck, races a computer rival to complete missions, earns packs and tries new combinations. Both physical Star Trek CCG editions informed the research. Create original rules, art, terminology, characters and card text. Keep play nonviolent, without monetization or real-time gates.

## Match rules

The following values are the approved **starting configuration for playtesting**. Keep them adjustable. Earlier estimates of 20 cards and a five-card hand remain possible comparisons. The Goal Box and this Foundation supersede inconsistent research hypotheses.

| Player chooses | Initial size | Construction |
|---|---:|---|
| Personal deck | 24 | Suggested mix of 5 spacecraft, 11 personnel, 5 equipment and 3 events |
| Obstacle deck | 12 | Suggested mix of four cost-1, four cost-2, three cost-3 and one cost-4 or cost-5 obstacle |
| Missions | 5 | Distinct, at least one space and one planet, enough points to win |

Enforce ownership and a three-copy maximum per deck. The suggested mixes are optional. Warn when the chosen deck lacks a mission's skills. Keep mission selection and both decks player-controlled. The rival follows the same restrictions.

Reveal both sets of missions at setup. Only the owner can score a mission. Shuffle the personal and obstacle decks separately. Draw six personal cards. Each player may set aside any unwanted opening cards once, draw replacements, then shuffle the set-aside cards back into their personal deck.

### A turn

1. **Refresh.** Receive six spending points. Unused points expire at turn end.
2. **Draw and play.** Spend one point per draw or pay a card's printed cost. Mix draws and plays in any affordable order. The same allowance funds both. Permanent cards stay deployed. Single-use cards resolve and enter the discard pile. Track any stated effect until its expiry.
3. **Attempt up to one mission.** Choose an unfinished personal mission and commit eligible deployed cards. The rival responds before scoring.
4. **Resolve and score.** Apply obstacles in order. If the attempt survives, total the remaining eligible participants' skills against each requirement. On success, mark the mission complete, retain it face up and award its points once. Failed missions may be retried on a later turn.
5. **End.** Discard down to eight personal cards and pass control unless the game has ended.

The six additive skills are **Science, Engineering, Navigation, Diplomacy, Medical and Communications**. For example, a ship providing Science 1, a specialist providing Science 2 and an engineer providing Engineering 1 meet Science 3 and Engineering 1. If the specialist becomes unavailable during the attempt, Science falls short.

Missions initially award 20–40 VP. Win upon satisfying all three conditions together — at least 100 VP, a completed space mission and a completed planetary mission. Points alone do not suffice.

### Obstacle response

The defender draws as many obstacle cards as the response allowance and may select none or an ordered combination within that cost. This uses a separate budget from personal draws and plays.

**Allowance = max(0, min(5, participating personnel) − obstacles previously overcome at this mission).**

For example, four personnel with two obstacles previously overcome allow two draws and two points of opposition. Count successfully overcome obstacles on the mission even if the attempt later fails. Apply each failed obstacle's stated consequence. An attempt-ending consequence stops resolution. Played obstacles go to their own discard pile after resolution. Unplayed cards return to the bottom of their deck.

When a draw pile runs out, reshuffle only its corresponding discard pile. Deployed cards stay out of circulation. Match discards never reduce ownership. Test repeated obstruction, exhausted piles and cycling of powerful single-use effects.

## Collection and rewards

Generate a randomized 70-card starter collection with 8 spacecraft, 18 personnel, 8 equipment, 8 events, 20 obstacles and 8 missions. Verify skill coverage and at least one legal combination capable of reaching both victory qualifications and the score threshold. Allow players to browse, inspect, filter by type, skill, cost and rarity, see counts and new cards, and create, edit, save and validate multiple decks.

- Award one pack per win, one extra every fifth victory and one extra for the first win against each opponent. Losses remove no cards.
- Each pack contains four commons, one uncommon and one slot with a 25% chance of rare, otherwise uncommon. All six card types can appear. Rare cards should create new strategies without automatically outclassing common cards.
- Redirect excess copies to eligible cards of the same rarity while available. Protect after three copies, or one for a mission. Resolve exhausted rarity pools before releasing rewards.

## Rules and computer play

The match engine owns legal actions, phases, spending, card locations, temporary effects, response windows, scoring and termination. Human controls and AI submit the same intents. Validate before changing state, persist consequential changes, then render. Keep animation and selection state separate. Resolve each match result and its rewards exactly once, including after interruption.

Start with one normal Explorer. Score legal options using mission progress, skill gaps, cost, future opportunities and obstacle exposure. Reassess after each action. Evaluate obstacle combinations against the visible team and discard cards with low expected value. Exclude concealed opponent cards and future draws. Never manipulate randomness or grant hidden bonuses.

The intended opponent styles are Explorer (quick finishes), Strategist (versatility and valuable missions) and Disruptor (interference). Difficulty is independent of personality. Test Normal before adding Easy, Hard or Expert. Keep evaluation local to this game until evidence supports reuse.

## Technical ownership and recovery

Deliver a static, offline-capable PWA under `games/space-card-adventure/` in `ErikEhresman-ST1987/idle-world` on GitHub Pages. Use native JavaScript, HTML, CSS and local assets. No backend or runtime third-party dependencies are needed. Target portrait Safari on iPhone and an expanded iPad layout.

| Owner | Responsibility |
|---|---|
| Card catalog | Stable IDs, type, rarity, applicable costs, skills, lifespan, effect and art references. Keep rules data separate from art. Add new behavior explicitly when existing effects cannot represent it. |
| Collection manager | Ownership, unopened packs, duplicate protection, wins and first-win awards |
| Deck builder | Saved deck choices, validation and skill warnings |
| Match engine | Sole rules authority, usable without a display for simulation |
| Computer player | Legal choices based on information available to that player |
| Presentation | Touch and keyboard controls, cards, artwork and feedback |
| Storage | Versioned local JSON, recovery, migration and portable backups |

Use a game-specific localStorage namespace. Preserve collection, decks, unopened packs, victory records, any unlocks, settings and unfinished match. Save draw order, current decision, committed cards and pending responses so reopening cannot reroll a draw or repeat an award. Keep match outcome and reward accounting in one durable update.

Validate IDs, counts, references and phase consistency before activation. Validate old data, migrate supported versions, then validate again. Only initialize a new collection on a genuine first run. Preserve unreadable or newer saves, report storage failures and offer recovery. Confirm replacement only after validating an imported backup. Keep a last good save. Separate data schema, release and cache versions.

Scope offline assets and cache cleanup to this game. Cache the required shell, definitions and art for offline use. Never clear player data to update code. Verify initial online setup, offline reopening, interruption, updates and recovery on physical devices. Preserve sibling games, saves and launcher behavior.

## Card presentation and production

Use a reusable CSS frame with live text, a separate rarity emblem and a visible type label. Keep scores, points, turn and available actions readable. Tap to inspect and deploy without mandatory dragging. Support reduced motion and avoid color-only information.

| Type | Frame | First illustration | Release target |
|---|---|---|---:|
| Spacecraft | Blue | Detailed modular SVG | 10 |
| Personnel | Green | Original illustrated portrait | 24 |
| Equipment | Amber | Mechanical SVG | 12 |
| Event | Purple | Composed scene | 10 |
| Obstacle | Red | Environmental challenge | 16 |
| Mission | Teal | Planetary or space landscape | 12 |

The 84 designs are a provisional collectible release target. Review one of each type at hand size and enlarged before scaling. Use stable SVG compositions and prepared WebP artwork as appropriate. Preserve approved original sources and verify derivatives. Assess legibility, distinction, consistency and production effort separately from technical correctness.

## Acceptance

Check card conservation, legal moves, spending, scoring, opponent information boundaries and match termination. Use paired simulations with reversed starting sides to inspect first-player advantage, match length, card use, mission success, loops and deadlocks. Preserve the rules revision and seeds for comparisons. Verify save recovery, backup round trips, updates and offline play. Human play on iPhone and iPad decides whether choices are clear, competition feels fair and another match is appealing.

Follow the Module Library [principles](https://github.com/ErikEhresman-ST1987/module-library/blob/main/principles/app-development-principles.md) and [graphics guidance](https://github.com/ErikEhresman-ST1987/module-library/blob/main/graphics/START-HERE.md). Record actual results and approved changes in the handoff. Foundation approval covers design. Implementation requires separate authorization.
