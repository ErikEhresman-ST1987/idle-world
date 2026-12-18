# C01c-3 — Mixed obstacle deck research

Status: research completed, proposed playtest only. No gameplay changes. Engine blob 986fff87047589bab7f5f71cb41b9776c07d89bb (C01b), verified byte-for-byte against main before experiments.

## Published evidence

- [Star Trek CCG Second Edition rulebook, v4, pp. 11–12](https://www.trekcc.org/op/rulebook.pdf?v=2015-04-06): the number of available dilemmas and their combined cost are tied to the attempting team, with reductions for previously overcome dilemmas. Personnel removed from an attempt no longer contribute, and remaining personnel must meet mission requirements.
- [Magic: The Gathering Core Set 2021 and Jumpstart release notes](https://magic.wizards.com/en/news/feature/core-set-2021-and-jumpstart-release-notes-2020-06-20): a published example of an effect that can be prevented by paying an existing resource.

These are precedents for general mechanics. The effects, distributions and values below are Orion experiments, not findings from those publications.

## Method

Run the three scripts from the repository root using Node.js (default N=1000). The scripts read match.js and patch an in-memory copy; no live code changes. Keep 24 personal cards, 12 obstacles, eight rotating missions, 125 VP, three action points, planet+space and 30-round limit. For positive obstacle allowance, draw at least two; zero draws zero. Retain the original skill and cost distribution with unique experimental IDs for each physical copy. Per seed randomly assign the specified number of effects to original card copies, identical for both opponents. FixedLow and FixedMid instead use two copies of the existing Ion Tide (1 point) or Solar Flare (2 points) as disruptions respectively, with all others barriers. These are statistical tests of distributions; random assignments are not proposed final card designs.

Barrier: unmet skills block. Disruption: unmet skills blocks unless the attacker spends one remaining action point. Complication: unmet skills removes one participating crew member from this attempt only; recheck requirements and subsequent obstacle skills. No permanent removal. Defender chooses crew in the primary experiment; sensitivity experiment has attacker choose the qualifying remainder with the broadest catalogue coverage. The defender searches affordable sequences and prioritizes a block, then forced spending. It declines plays which achieve neither. This is a stronger hypothetical defender than the live first-block policy, with access only to the current public team, allowance, drawn options and remaining points. Chosen complication targets and actual resolution agree with the planner. No future deck knowledge. Attackers keep the original utility policy except reserve stops spending at one point if a mission is currently ready; extra uses the first available additional crew member after normal pruning. Both combines these. Both/both gives both players both adaptations. Reserve/reserve gives both reserve only.

1,000 pseudorandom seeds across each row, both starting orders and both assignments of challenger to seat, 4,000 runs per row. This repeats identical scenarios for symmetric strategies; results are descriptive, not independent inferential samples. Matched starting streams; later random draws can diverge with different play. The scripts assert personal/obstacle card conservation, mission deck identity, nonnegative points, valid victory, and agreement between predicted and actual block. 80,000 main runs and 100,000 follow-up runs including repeated controls. No human or device verification.

Defensive effectiveness = percentage of attempts where the defender could block or force spending. Multiple = distinct first card instances of effective sequences (copies may duplicate a design, so this is an upper bound on distinct strategic choices). Draw = match reached 30-round limit. Challenger wins includes draws in denominator. Success denominator all attempts. Round length counts the partial final round. No availability or partial effects are added to the live engine.

## Results

### Primary experiment (defender selects crew)

| Distribution | Strategy | Rounds | Success % | Effective % | Multiple % | Challenger wins % | Draws | Attempts | Paid responses | Successful attempts with removal |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | spend | 8.70 | 48.3 | 51.7 | 13.6 | 50.0 | 0 | 48500 | 0 | 0 |
| A | reserve | 8.78 | 48.4 | 51.6 | 13.6 | 48.8 | 0 | 48647 | 0 | 0 |
| A | crew | 9.22 | 43.3 | 56.7 | 18.4 | 38.2 | 2 | 52752 | 0 | 0 |
| A | both | 9.29 | 43.2 | 56.8 | 18.5 | 37.4 | 2 | 53051 | 0 | 0 |
| A | both/both | 10.08 | 38.7 | 61.3 | 23.0 | 50.0 | 4 | 59170 | 0 | 0 |
| B | spend | 8.70 | 48.3 | 51.7 | 13.6 | 50.0 | 0 | 48500 | 0 | 0 |
| B | reserve | 8.52 | 51.3 | 51.6 | 13.7 | 54.9 | 0 | 46422 | 1347 | 0 |
| B | crew | 9.19 | 43.5 | 56.5 | 18.4 | 39.0 | 2 | 52548 | 0 | 0 |
| B | both | 8.98 | 46.4 | 56.9 | 18.6 | 43.8 | 0 | 50392 | 1667 | 0 |
| B | both/both | 9.31 | 44.6 | 62.1 | 23.5 | 50.0 | 0 | 52716 | 3582 | 0 |
| C | spend | 8.70 | 48.3 | 51.7 | 13.6 | 50.0 | 0 | 48500 | 0 | 0 |
| C | reserve | 8.34 | 53.2 | 51.6 | 13.7 | 59.1 | 0 | 44941 | 2181 | 0 |
| C | crew | 9.19 | 43.6 | 56.4 | 18.3 | 39.1 | 2 | 52496 | 0 | 0 |
| C | both | 8.78 | 48.5 | 56.9 | 18.6 | 49.3 | 0 | 48652 | 2754 | 0 |
| C | both/both | 8.86 | 48.8 | 62.2 | 23.7 | 50.0 | 0 | 48826 | 5614 | 0 |
| D | spend | 8.70 | 48.3 | 51.7 | 13.6 | 50.0 | 0 | 48500 | 0 | 0 |
| D | reserve | 8.21 | 54.6 | 51.8 | 13.8 | 62.0 | 0 | 43804 | 2864 | 0 |
| D | crew | 9.17 | 43.7 | 56.3 | 18.3 | 39.5 | 2 | 52377 | 0 | 0 |
| D | both | 8.61 | 50.4 | 57.0 | 18.7 | 53.8 | 0 | 47217 | 3624 | 0 |
| D | both/both | 8.54 | 52.5 | 62.1 | 24.0 | 50.0 | 0 | 46066 | 7012 | 0 |

### Sensitivity (attacker selects crew and fixed disruption variants)

| Distribution | Strategy | Rounds | Success % | Effective % | Multiple % | Challenger wins % | Draws | Attempts | Paid responses | Successful attempts with removal |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| B | reserve | 8.52 | 51.3 | 51.6 | 13.7 | 54.9 | 0 | 46422 | 1347 | 0 |
| B | both | 8.76 | 48.8 | 54.7 | 16.7 | 49.3 | 0 | 48507 | 1723 | 21 |
| B | both/both | 8.84 | 49.1 | 57.9 | 19.8 | 50.0 | 0 | 48786 | 3472 | 34 |
| C | reserve | 8.34 | 53.2 | 51.6 | 13.7 | 59.1 | 0 | 44941 | 2181 | 0 |
| C | both | 8.39 | 52.5 | 53.9 | 15.7 | 58.1 | 0 | 45464 | 2974 | 38 |
| C | both/both | 8.22 | 56.0 | 56.8 | 18.2 | 50.0 | 0 | 43504 | 5694 | 60 |
| D | reserve | 8.21 | 54.6 | 51.8 | 13.8 | 62.0 | 0 | 43804 | 2864 | 0 |
| D | both | 8.09 | 55.9 | 53.0 | 15.2 | 65.2 | 0 | 42904 | 3930 | 74 |
| D | both/both | 7.76 | 62.9 | 54.5 | 17.2 | 50.0 | 0 | 39574 | 7130 | 116 |
| FixedLow | reserve | 8.30 | 53.1 | 51.9 | 13.7 | 58.7 | 0 | 44599 | 2343 | 0 |
| FixedLow | both | 9.03 | 46.2 | 57.0 | 18.8 | 44.0 | 2 | 50703 | 1807 | 0 |
| FixedLow | both/both | 9.35 | 44.4 | 62.2 | 23.8 | 50.0 | 0 | 52954 | 3894 | 0 |
| FixedMid | reserve | 8.55 | 51.0 | 51.6 | 13.6 | 54.8 | 0 | 46756 | 1205 | 0 |
| FixedMid | both | 8.99 | 46.5 | 57.1 | 18.6 | 44.7 | 0 | 50470 | 1845 | 0 |
| FixedMid | both/both | 9.28 | 44.7 | 62.7 | 23.7 | 50.0 | 0 | 52422 | 3940 | 0 |

### Both players reserve and fixed disruption variants

| Distribution | Strategy | Rounds | Success % | Effective % | Multiple % | Challenger wins % | Draws | Attempts | Paid responses | Successful attempts with removal |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| B | reserve | 8.52 | 51.3 | 51.6 | 13.7 | 54.9 | 0 | 46422 | 1347 | 0 |
| B | reserve/reserve | 8.38 | 54.3 | 51.4 | 13.8 | 50.0 | 0 | 44746 | 2574 | 0 |
| C | reserve | 8.34 | 53.2 | 51.6 | 13.7 | 59.1 | 0 | 44941 | 2181 | 0 |
| C | reserve/reserve | 8.10 | 58.0 | 51.4 | 13.9 | 50.0 | 0 | 42398 | 4034 | 0 |
| D | reserve | 8.21 | 54.6 | 51.8 | 13.8 | 62.0 | 0 | 43804 | 2864 | 0 |
| D | reserve/reserve | 7.90 | 60.7 | 51.9 | 14.0 | 50.0 | 0 | 40716 | 5236 | 0 |
| FixedLow | reserve | 8.30 | 53.1 | 51.9 | 13.7 | 58.7 | 0 | 44599 | 2343 | 0 |
| FixedLow | reserve/reserve | 8.00 | 58.1 | 52.0 | 13.8 | 50.0 | 0 | 41562 | 4392 | 0 |
| FixedMid | reserve | 8.55 | 51.0 | 51.6 | 13.6 | 54.8 | 0 | 46756 | 1205 | 0 |
| FixedMid | reserve/reserve | 8.47 | 53.6 | 51.4 | 13.6 | 50.0 | 0 | 45498 | 2320 | 0 |

A = 12/0/0, B = 8/2/2, C = 6/3/3, D = 4/4/4 (barrier/disruption/complication). FixedLow and FixedMid = 10/2/0.

## Decision

B produces the most restrained reserve advantage among the requested mixes (54.9% challenger wins). C and D make reserving more dominant (59.1% and 62.0%). With both players reserving, B stays near the desired pacing (8.38 rounds). Defender-selected complications act like barriers against minimally qualified teams; attacker-selected removal offers only rare successful missions that actually lose crew. Sending one additional crew indiscriminately reduces wins because it increases exposure. This does not rule out situational team selection.

Recommend the simpler FixedMid 10/2/0 for an initial human playtest, with only two existing cost-2 Solar Flare copies converted to disruptions. Both sides use identical rules. Its reserve strategy wins 54.8% against the spending policy, and when both reserve it averages 8.47 rounds, 53.6% success, 51.4% effective defenses and zero draws. Its results are close to B with fewer rules and no crew targeting interface. The low-cost alternative produces a bigger reserve advantage (58.7%). This is a provisional candidate, not a balance guarantee. Human playtesting must establish whether defending and reserving are interesting. Do not implement yet.

Limits: mirrored starter personal decks, no specialized builds, simplified reserve/extra policies, perfect tactical defense over drawn cards, partial final rounds, correlated starts, randomized assignment of prototype effect labels, and no player interface. A match where a defender forces spending and also blocks counts once in effectiveness. The benefit of paying is limited by whether the player has an unused point, and neither extra team size nor reservation is optimized. Additional effect types are deferred; no change to economy, missions, deck size, rewards or live AI.
