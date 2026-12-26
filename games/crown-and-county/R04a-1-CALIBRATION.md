# R04a-1 — Preliminary personality calibration

Actual R03b-3 economy advance, fresh state, project and market legality helpers evaluated in V8 with JSON clone substitute for plain state. 60 matched seeds per personality and duration (5/10/20 years), 540 runs per pass. Experimental policies directly set orders and apply legal market/project costs; not production campaign actions or full integration tests. First pass: balanced and builder averaged one building and zero gold at year five; merchant 5.42 buildings and 525.35 gold. Revised pass: common tax 10, sell surplus wood/stone, retain 60 gold after construction and require 100 before starting. Results (means; short = turns with shortage; keepBy5 = fraction completing keep by year five):

```json
[
  {
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 975.57,
    "fort": 0,
    "buildings": 5.98,
    "keepBy5": 0
  },
  {
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 201.73,
    "morale": 100,
    "gold": 2423.27,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "p": "balanced",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6941.03,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 1147.05,
    "fort": 1,
    "buildings": 3,
    "keepBy5": 0
  },
  {
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.95,
    "morale": 100,
    "gold": 3461.72,
    "fort": 2,
    "buildings": 9.98,
    "keepBy5": 0
  },
  {
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 8452.63,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 158.9,
    "morale": 100,
    "gold": 886.28,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 239.52,
    "morale": 100,
    "gold": 2922.67,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7160.12,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  }
]
```

Reproducible experimental policy (use with existing economy/definitions/fresh):
```js
function simulate(personality,years,seed){let s=fresh(Math.imul(seed,2654435761)>>>0,"test"),short=0,firstKeep=0;for(let t=0;t<years*12;t++){const priority=personality==="builder"?["palisade","keep","barn","granary","fields","cottages"]:personality==="merchant"?["barn","granary","cottages","fields","palisade","keep"]:["barn","fields","granary","cottages","palisade","keep"];s.orders={farm:4,pasture:3,woods:1,quarry:1,build:1,tax:10,plant:true};if(personality==="builder"){s.orders.pasture=2;s.orders.quarry=2;}if(s.resources.grain<s.population*2){s.orders.pasture=4;s.orders.quarry=0;s.orders.woods=1;s.orders.build=1;while(s.resources.grain<s.population*2&&!marketReason(s,"grain","buy")){s.resources.grain+=20;s.resources.gold-=40;}}for(const k of ["wood","stone"]){const reserve=personality==="builder"?(k==="stone"?200:140):personality==="merchant"?100:150;if(s.resources[k]>reserve&&!marketReason(s,k,"sell")){s.resources[k]-=MARKET[k].lot;s.resources.gold+=MARKET[k].lot*MARKET[k].sell;}}if(!s.project&&s.resources.gold>=100){const p=priority.find(p=>!projectReason(s,p)&&s.resources.gold-PROJECTS[p].gold>=60);if(p){for(const k of ["wood","stone","gold"])s.resources[k]-=PROJECTS[p][k];s.project={id:p,remaining:PROJECTS[p].work};}}const a=advance(s);s=a.state;short+=+(a.report.short>0);if(!firstKeep&&s.levels.keep)firstKeep=t+1;}return {short,pop:s.population,morale:s.morale,gold:s.resources.gold,fort:s.levels.palisade+s.levels.keep,buildings:Object.values(s.levels).reduce((a,b)=>a+b,0),keepBy5:+(firstKeep>0&&firstKeep<=60)};}
```

Geographic modifiers not yet tested; no production code changed. Do not accept final calibration until geographic modifiers and policy differentiation are verified, including food resilience and bounded development. Native tests and device verification outstanding.
