# R04b-1a initial trade calibration
270 campaigns: 30 matched seeds × 5/10/20 years × no/conservative/active trade. Actual committed regional engine, isolated module scopes, JSON clone substitute. Before each end turn, iterate canonical borders in both directions, excluding Briarford, and grain/wood/stone. Buy one existing market lot when buyer stock below threshold, seller retains reserve, buyer retains 60 gold, capacity and MAX respected. Midpoint local market price (grain 30 gold/20, wood 25/10, stone 30/10). Grain threshold 2× population, reserve 4× population; materials conservative threshold 60/reserve 200, active threshold 100/reserve 140. Check resource and gold conservation every trade. Existing steward/local market unchanged.
| Years | Policy | Trades | Shortage county turns | Mean ending gold | Mean population |
|---|---|---:|---:|---:|---:|
|5|none|0|14|782|162|
|5|conservative|143|10|816|162|
|5|active|973|12|832|162|
|10|none|0|30|2558|186|
|10|conservative|588|22|2693|186|
|10|active|1908|23|2721|186|
|20|none|0|31|6209|204|
|20|conservative|1012|23|6383|204|
|20|active|2483|24|6419|204|
Conservative recommended as initial baseline. Limitations: fixed midpoint, not yet supply/demand pricing; no player transactions, no personality-specific thresholds, fixed iteration order, no adversarial tests. Further calibration required before production. No gameplay code changed.

## Second calibration pass
270 additional campaigns, 30 matched seeds × 3 horizons × fixed/dynamic/personality. Include Briarford as automated proxy, not actual manual play. Rotate directed border list by (seed+turn)%16. Conservative reserves/needs unchanged except personality candidate Highmere stone need 120 and Eastwatch material reserve 150. Dynamic lot cost = round((sell+(buy-sell)*clamp(0.5+(need-buyerStock)/(2*need)-(sellerStock-reserve)/(4*reserve),0,1))*lot). 1,814,400 price bound checks, conservation checked on every executed trade. Actual market grain 1–2 per unit lot20, wood 2–3 lot10, stone 2–4 lot10.
| Years | Policy | Trades | Briarford trades | Shortage county turns (all six) | Mean ending gold |
|---|---|---:|---:|---:|---:|
|5|fixed|236|103|94|717|
|5|dynamic|230|96|94|718|
|5|personality|230|96|94|718|
|10|fixed|861|288|210|2303|
|10|dynamic|852|278|209|2303|
|10|personality|852|278|209|2303|
|20|fixed|1551|553|320|5426|
|20|dynamic|1533|536|320|5424|
|20|personality|1533|536|320|5424|
Recommend dynamic conservative baseline. Personality candidate had no measurable effect; defer special thresholds, retain existing economic personalities. Rotation exercised but fairness not independently quantified. Manual player trades, stale quotes, repeated reverse trades, invalid actions, local-market arbitrage and production integration still need adversarial verification. First pass shortage and treasury denominators differ, do not compare directly. No production code changed.
