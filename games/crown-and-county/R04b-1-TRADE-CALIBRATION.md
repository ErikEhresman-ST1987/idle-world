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
