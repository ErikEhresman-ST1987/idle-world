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

## Geographic candidate pass

Crossed six geography profiles with all three personalities, 60 matched seeds, three horizons: 3,240 runs. Multipliers (grain,dairy,wood,stone,tax), percent:
```json
{
  "Briarford": [
    100,
    100,
    100,
    100,
    100
  ],
  "Westwood": [
    90,
    100,
    125,
    100,
    100
  ],
  "Highmere": [
    90,
    100,
    100,
    125,
    100
  ],
  "Oakridge": [
    100,
    120,
    100,
    90,
    100
  ],
  "Willowbank": [
    115,
    100,
    90,
    90,
    100
  ],
  "Eastwatch": [
    100,
    100,
    90,
    90,
    115
  ]
}
```
Experimental economy modifications:
```js
const capacity=s=>({population:150+30*s.levels.cottages,grain:1600+600*s.levels.granary,fields:32+10*s.levels.fields,herd:12+4*s.levels.barn});
// Labor percentages are fixed 10-point shares. Allocate leftover rounding to idle, never oversubscribe.
function workforce(s){const total=Math.floor(s.population/2),jobs=Object.fromEntries(JOBS.map(([id])=>[id,Math.floor(total*s.orders[id]/10)]));return {total,jobs,idle:total-Object.values(jobs).reduce((a,b)=>a+b,0)};}
function projectReason(s,id){const p=PROJECTS[id];if(!p)return 'Unknown project';if(s.project)return 'A project is already underway';if(s.levels[id]>=p.limit)return 'Completed to maximum';if(p.requires&&!s.levels[p.requires])return 'Requires '+PROJECTS[p.requires].name;if(['wood','stone','gold'].some(k=>s.resources[k]<p[k]))return 'Insufficient materials or gold';return '';}
function marketReason(s,id,side){const m=MARKET[id];if(!m||!['buy','sell'].includes(side))return 'Invalid trade';if(side==='buy'&&s.resources.gold<m.buy*m.lot)return 'Not enough gold';if(side==='sell'&&s.resources[id]<m.lot)return 'Not enough stock';if(side==='buy'&&s.resources[id]+m.lot>(id==='grain'?capacity(s).grain:MAX))return 'Storage full';if(side==='sell'&&s.resources.gold+m.sell*m.lot>MAX)return 'Treasury full';return '';}
function forecast(s){return advance(s).report;}
function advance(original){const s=structuredClone(original),c=calendar(s.turn),cap=capacity(s),w=workforce(s).jobs,r=s.resources, before={...r};const lines=[];let seed=0,harvest=0,spoiled=0;
 if(c.month===0){if(s.orders.plant&&r.grain>=45){seed=45;r.grain-=seed;s.crop={planted:true,effort:0,weather:null};lines.push('Spring sowing: 45 grain invested.');}else{s.crop={planted:false,effort:0,weather:null};lines.push(s.orders.plant?'Not enough seed grain to plant.':'Fields left fallow this year.');}}
 if(c.month<6&&s.crop.planted)s.crop.effort+=Math.min(w.farm,cap.fields);
 if(c.month===3){const next=weatherFrom(s.seed);s.seed=next.seed;s.crop.weather=next.index;lines.push('Summer outlook: '+WEATHER[next.index].name+'.');}
 if(c.month===6&&s.crop.planted){harvest=Math.floor(s.crop.effort*8*geo.grain/100*WEATHER[s.crop.weather??2].factor/100);r.grain+=harvest;lines.push('Harvest gathered: '+harvest+' sacks.');s.crop.planted=false;}
 const dairy=Math.min(Math.floor(w.pasture*(3+s.levels.barn)*geo.dairy/100),cap.herd*3,s.population),need=s.population-dairy,used=Math.min(r.grain,need),short=need-used;r.grain-=used;
 if(short)lines.push('Food shortage: '+short+' portions. Households need relief.');
 const wood=Math.min(MAX-r.wood,Math.floor(w.woods*2*geo.wood/100)),stone=Math.min(MAX-r.stone,Math.floor(w.quarry*geo.stone/100));r.wood+=wood;r.stone+=stone;
 const tax=Math.min(MAX-r.gold,Math.floor(s.population*s.orders.tax*geo.tax/10000)),upkeep=Math.min(r.gold+tax,6+Math.floor(s.population/25));r.gold+=tax-upkeep;
 let work=0,finished=null;if(s.project){work=Math.min(s.project.remaining,w.build*2);s.project.remaining-=work;if(!s.project.remaining){finished=s.project.id;s.levels[finished]++;s.project=null;lines.push(PROJECTS[finished].name+' completed.');}}
 const maxGrain=capacity(s).grain;if(r.grain>maxGrain){spoiled=r.grain-maxGrain;r.grain=maxGrain;lines.push('Grain beyond storage capacity lost: '+spoiled+'.');}
 let moraleChange=short?-Math.min(20,Math.ceil(short*20/s.population)): (s.orders.tax<=8?2:s.orders.tax<=12?0:-Math.ceil((s.orders.tax-10)/3));if(!short&&r.grain>=s.population*3&&s.orders.tax<=10)moraleChange++;
 const oldMorale=s.morale;s.morale=Math.max(0,Math.min(100,s.morale+moraleChange));let migration=0;
 if(c.month%3===2){if(s.morale>=75&&r.grain>=s.population*2)migration=Math.min(capacity(s).population-s.population,Math.max(1,Math.floor(s.population*.025)));else if(s.morale<40||short)migration=-Math.min(s.population-40,Math.max(1,Math.floor(s.population*.035)));s.population+=migration;if(migration)lines.push(migration>0?migration+' new residents settled.':(-migration)+' residents moved away.');}
 s.turn++;const report={turn:original.turn,seed,harvest,dairy,need,used,short,wood,stone,tax,upkeep,work,finished,spoiled,migration,morale:s.morale-oldMorale,delta:Object.fromEntries(Object.keys(r).map(k=>[k,r[k]-before[k]])),lines};s.lastReport=report;return {state:s,report};}

```
Results:
```json
[
  {
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7160.12,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 149.98,
    "morale": 99.98,
    "gold": 885.82,
    "fort": 0,
    "buildings": 5.93,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 200.52,
    "morale": 100,
    "gold": 2370.17,
    "fort": 0.98,
    "buildings": 10.98,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 20,
    "short": 0.22,
    "pop": 239.87,
    "morale": 99.37,
    "gold": 3329.5,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 149.98,
    "morale": 99.98,
    "gold": 1003.32,
    "fort": 1,
    "buildings": 3.43,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.65,
    "morale": 100,
    "gold": 3330.9,
    "fort": 2,
    "buildings": 9.88,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6262.88,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 5,
    "short": 0.13,
    "pop": 157.93,
    "morale": 100,
    "gold": 889.5,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 10,
    "short": 0.13,
    "pop": 229.1,
    "morale": 100,
    "gold": 1845.37,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 20,
    "short": 0.42,
    "pop": 239.73,
    "morale": 99.05,
    "gold": 2684.55,
    "fort": 1.73,
    "buildings": 11.73,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 5,
    "short": 0.33,
    "pop": 149.87,
    "morale": 99.85,
    "gold": 806.18,
    "fort": 0,
    "buildings": 5.93,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 10,
    "short": 0.33,
    "pop": 198.87,
    "morale": 100,
    "gold": 2096.05,
    "fort": 0.98,
    "buildings": 10.98,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 20,
    "short": 0.4,
    "pop": 239.87,
    "morale": 99.5,
    "gold": 3316.52,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 5,
    "short": 0.28,
    "pop": 149.92,
    "morale": 99.9,
    "gold": 1015.1,
    "fort": 1,
    "buildings": 3.02,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 10,
    "short": 0.28,
    "pop": 152.65,
    "morale": 100,
    "gold": 3289.18,
    "fort": 2,
    "buildings": 9.88,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 20,
    "short": 0.28,
    "pop": 240,
    "morale": 100,
    "gold": 6034.7,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 5,
    "short": 0.15,
    "pop": 158.1,
    "morale": 99.97,
    "gold": 735.02,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 10,
    "short": 0.17,
    "pop": 228.93,
    "morale": 99.98,
    "gold": 1774.9,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 20,
    "short": 0.47,
    "pop": 239.73,
    "morale": 99.03,
    "gold": 2670.73,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 871.48,
    "fort": 0,
    "buildings": 5.97,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 201.73,
    "morale": 100,
    "gold": 2246.27,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6584.7,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 999.3,
    "fort": 1,
    "buildings": 3.02,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.95,
    "morale": 100,
    "gold": 3313.72,
    "fort": 2,
    "buildings": 9.98,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 8304.63,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 158.85,
    "morale": 100,
    "gold": 782.28,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 239.38,
    "morale": 100,
    "gold": 2703.6,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7129.57,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 5,
    "short": 0,
    "pop": 150,
    "morale": 100,
    "gold": 899.93,
    "fort": 0,
    "buildings": 6,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 10,
    "short": 0,
    "pop": 202,
    "morale": 100,
    "gold": 1894.93,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7418.27,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 5,
    "short": 0,
    "pop": 150,
    "morale": 100,
    "gold": 1033.6,
    "fort": 1,
    "buildings": 3,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 10,
    "short": 0,
    "pop": 152.6,
    "morale": 100,
    "gold": 3103.6,
    "fort": 2,
    "buildings": 9.87,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 8462.2,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 158.6,
    "morale": 100,
    "gold": 739.27,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 2726.2,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 8514.2,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 818.53,
    "fort": 0,
    "buildings": 5.97,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 201.6,
    "morale": 100,
    "gold": 2100.35,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6805.22,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 968.37,
    "fort": 1,
    "buildings": 3.02,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.6,
    "morale": 100,
    "gold": 3153.87,
    "fort": 2,
    "buildings": 9.87,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 8389.27,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 157.65,
    "morale": 100,
    "gold": 690.95,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 239.15,
    "morale": 100,
    "gold": 2663.95,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7462.13,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  }
]
```
This candidate uses per-turn floor rounding for wood/stone, which can exaggerate small penalties or erase bonuses at low staffing; review fractional carry or alternative rounding before production. No production changes or native regression tests. All combinations evaluated independently, not a coupled regional campaign.

## Fractional production correction — approved candidate

3,240 additional matched simulations with integer hundredth carry for dairy, timber and stone; annual harvest and tax retain existing whole-unit event rounding with geographic factor applied before rounding. 484 arithmetic checks (100 turns each) confirm exact cumulative production for fixed inputs and tested factors. Carry is fractional only, never stored as whole output above capacity. Production integration must validate carry 0–99 and preserve it on save/restore; neutral geography must reproduce original behavior. Experimental source:
```js
const capacity=s=>({population:150+30*s.levels.cottages,grain:1600+600*s.levels.granary,fields:32+10*s.levels.fields,herd:12+4*s.levels.barn});
// Labor percentages are fixed 10-point shares. Allocate leftover rounding to idle, never oversubscribe.
function workforce(s){const total=Math.floor(s.population/2),jobs=Object.fromEntries(JOBS.map(([id])=>[id,Math.floor(total*s.orders[id]/10)]));return {total,jobs,idle:total-Object.values(jobs).reduce((a,b)=>a+b,0)};}
function projectReason(s,id){const p=PROJECTS[id];if(!p)return 'Unknown project';if(s.project)return 'A project is already underway';if(s.levels[id]>=p.limit)return 'Completed to maximum';if(p.requires&&!s.levels[p.requires])return 'Requires '+PROJECTS[p.requires].name;if(['wood','stone','gold'].some(k=>s.resources[k]<p[k]))return 'Insufficient materials or gold';return '';}
function marketReason(s,id,side){const m=MARKET[id];if(!m||!['buy','sell'].includes(side))return 'Invalid trade';if(side==='buy'&&s.resources.gold<m.buy*m.lot)return 'Not enough gold';if(side==='sell'&&s.resources[id]<m.lot)return 'Not enough stock';if(side==='buy'&&s.resources[id]+m.lot>(id==='grain'?capacity(s).grain:MAX))return 'Storage full';if(side==='sell'&&s.resources.gold+m.sell*m.lot>MAX)return 'Treasury full';return '';}
function forecast(s){return advance(s).report;}
function advance(original){const s=structuredClone(original),c=calendar(s.turn),cap=capacity(s),w=workforce(s).jobs,r=s.resources, before={...r};const lines=[];s.carry??={};const scaled=(k,n,f)=>{const v=n*f+(s.carry[k]??0);s.carry[k]=v%100;return Math.floor(v/100);};let seed=0,harvest=0,spoiled=0;
 if(c.month===0){if(s.orders.plant&&r.grain>=45){seed=45;r.grain-=seed;s.crop={planted:true,effort:0,weather:null};lines.push('Spring sowing: 45 grain invested.');}else{s.crop={planted:false,effort:0,weather:null};lines.push(s.orders.plant?'Not enough seed grain to plant.':'Fields left fallow this year.');}}
 if(c.month<6&&s.crop.planted)s.crop.effort+=Math.min(w.farm,cap.fields);
 if(c.month===3){const next=weatherFrom(s.seed);s.seed=next.seed;s.crop.weather=next.index;lines.push('Summer outlook: '+WEATHER[next.index].name+'.');}
 if(c.month===6&&s.crop.planted){harvest=Math.floor(s.crop.effort*8*WEATHER[s.crop.weather??2].factor*geo.grain/10000);r.grain+=harvest;lines.push('Harvest gathered: '+harvest+' sacks.');s.crop.planted=false;}
 const dairy=Math.min(scaled('dairy',w.pasture*(3+s.levels.barn),geo.dairy),cap.herd*3,s.population),need=s.population-dairy,used=Math.min(r.grain,need),short=need-used;r.grain-=used;
 if(short)lines.push('Food shortage: '+short+' portions. Households need relief.');
 const wood=Math.min(MAX-r.wood,scaled('wood',w.woods*2,geo.wood)),stone=Math.min(MAX-r.stone,scaled('stone',w.quarry,geo.stone));r.wood+=wood;r.stone+=stone;
 const tax=Math.min(MAX-r.gold,Math.floor(s.population*s.orders.tax*geo.tax/10000)),upkeep=Math.min(r.gold+tax,6+Math.floor(s.population/25));r.gold+=tax-upkeep;
 let work=0,finished=null;if(s.project){work=Math.min(s.project.remaining,w.build*2);s.project.remaining-=work;if(!s.project.remaining){finished=s.project.id;s.levels[finished]++;s.project=null;lines.push(PROJECTS[finished].name+' completed.');}}
 const maxGrain=capacity(s).grain;if(r.grain>maxGrain){spoiled=r.grain-maxGrain;r.grain=maxGrain;lines.push('Grain beyond storage capacity lost: '+spoiled+'.');}
 let moraleChange=short?-Math.min(20,Math.ceil(short*20/s.population)): (s.orders.tax<=8?2:s.orders.tax<=12?0:-Math.ceil((s.orders.tax-10)/3));if(!short&&r.grain>=s.population*3&&s.orders.tax<=10)moraleChange++;
 const oldMorale=s.morale;s.morale=Math.max(0,Math.min(100,s.morale+moraleChange));let migration=0;
 if(c.month%3===2){if(s.morale>=75&&r.grain>=s.population*2)migration=Math.min(capacity(s).population-s.population,Math.max(1,Math.floor(s.population*.025)));else if(s.morale<40||short)migration=-Math.min(s.population-40,Math.max(1,Math.floor(s.population*.035)));s.population+=migration;if(migration)lines.push(migration>0?migration+' new residents settled.':(-migration)+' residents moved away.');}
 s.turn++;const report={turn:original.turn,seed,harvest,dairy,need,used,short,wood,stone,tax,upkeep,work,finished,spoiled,migration,morale:s.morale-oldMorale,delta:Object.fromEntries(Object.keys(r).map(k=>[k,r[k]-before[k]])),lines};s.lastReport=report;return {state:s,report};}

```
Results:
```json
[
  {
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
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
    "county": "Briarford",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7160.12,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 149.98,
    "morale": 99.98,
    "gold": 885.82,
    "fort": 0,
    "buildings": 5.93,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 200.52,
    "morale": 100,
    "gold": 2370.17,
    "fort": 0.98,
    "buildings": 10.98,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "balanced",
    "y": 20,
    "short": 0.22,
    "pop": 239.87,
    "morale": 99.37,
    "gold": 3329.5,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 149.98,
    "morale": 99.98,
    "gold": 1003.32,
    "fort": 1,
    "buildings": 3.43,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.65,
    "morale": 100,
    "gold": 3330.9,
    "fort": 2,
    "buildings": 9.88,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6262.88,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 5,
    "short": 0.13,
    "pop": 157.93,
    "morale": 100,
    "gold": 889.5,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 10,
    "short": 0.13,
    "pop": 229.1,
    "morale": 100,
    "gold": 1845.37,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Westwood",
    "p": "merchant",
    "y": 20,
    "short": 0.42,
    "pop": 239.73,
    "morale": 99.05,
    "gold": 2684.55,
    "fort": 1.73,
    "buildings": 11.73,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 5,
    "short": 0.33,
    "pop": 149.87,
    "morale": 99.85,
    "gold": 854.43,
    "fort": 0,
    "buildings": 5.95,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 10,
    "short": 0.33,
    "pop": 198.73,
    "morale": 100,
    "gold": 2180.18,
    "fort": 0.98,
    "buildings": 10.98,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "balanced",
    "y": 20,
    "short": 0.4,
    "pop": 239.95,
    "morale": 99.62,
    "gold": 3431.1,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 5,
    "short": 0.28,
    "pop": 149.92,
    "morale": 99.9,
    "gold": 1033.43,
    "fort": 1,
    "buildings": 3.02,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 10,
    "short": 0.28,
    "pop": 152.65,
    "morale": 100,
    "gold": 3307.52,
    "fort": 2,
    "buildings": 9.88,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "builder",
    "y": 20,
    "short": 0.28,
    "pop": 240,
    "morale": 100,
    "gold": 6053.03,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 5,
    "short": 0.15,
    "pop": 158.02,
    "morale": 99.97,
    "gold": 791.25,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 10,
    "short": 0.15,
    "pop": 229.22,
    "morale": 100,
    "gold": 1806.43,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Highmere",
    "p": "merchant",
    "y": 20,
    "short": 0.38,
    "pop": 239.73,
    "morale": 99.15,
    "gold": 2725.73,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 901.98,
    "fort": 0,
    "buildings": 5.97,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 201.67,
    "morale": 100,
    "gold": 2235.45,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "balanced",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 6719.4,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 1051.38,
    "fort": 1,
    "buildings": 3,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.95,
    "morale": 100,
    "gold": 3366.05,
    "fort": 2,
    "buildings": 9.98,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 8356.97,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 158.9,
    "morale": 100,
    "gold": 818.95,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 239.47,
    "morale": 100,
    "gold": 2765.28,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Oakridge",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7103.68,
    "fort": 1.48,
    "buildings": 11.48,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 5,
    "short": 0,
    "pop": 150,
    "morale": 100,
    "gold": 956.68,
    "fort": 0,
    "buildings": 6,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 10,
    "short": 0,
    "pop": 202,
    "morale": 100,
    "gold": 2140.93,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "balanced",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7645.93,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 5,
    "short": 0,
    "pop": 150,
    "morale": 100,
    "gold": 1153.27,
    "fort": 1,
    "buildings": 3,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 10,
    "short": 0,
    "pop": 153,
    "morale": 100,
    "gold": 3303.27,
    "fort": 2,
    "buildings": 10,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "builder",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 8701.6,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 159,
    "morale": 100,
    "gold": 835.6,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 2909.93,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Willowbank",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 8404.6,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 886.43,
    "fort": 0,
    "buildings": 5.97,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 10,
    "short": 0.13,
    "pop": 201.73,
    "morale": 100,
    "gold": 2214.85,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "balanced",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 7062.73,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 5,
    "short": 0.13,
    "pop": 150,
    "morale": 100,
    "gold": 1067.03,
    "fort": 1,
    "buildings": 3.02,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 10,
    "short": 0.13,
    "pop": 152.95,
    "morale": 100,
    "gold": 3302.45,
    "fort": 2,
    "buildings": 9.98,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "builder",
    "y": 20,
    "short": 0.13,
    "pop": 240,
    "morale": 100,
    "gold": 8596.65,
    "fort": 2,
    "buildings": 12,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 5,
    "short": 0,
    "pop": 158.9,
    "morale": 100,
    "gold": 794.28,
    "fort": 0,
    "buildings": 5,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 10,
    "short": 0,
    "pop": 239.47,
    "morale": 100,
    "gold": 2821.42,
    "fort": 1,
    "buildings": 11,
    "keepBy5": 0
  },
  {
    "county": "Eastwatch",
    "p": "merchant",
    "y": 20,
    "short": 0,
    "pop": 240,
    "morale": 100,
    "gold": 7520.37,
    "fort": 1.48,
    "buildings": 11.48,
    "keepBy5": 0
  }
]
```
No production code changed; native regression and integrated migration remain required.
