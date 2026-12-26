import {fresh,apply} from '../campaign.js';import {forecast,marketReason,projectReason} from '../economy.js';
const N=1000;for(const strategy of ['standing','adaptive']){let shortages=0,shortTurns=0,meanPop=0,meanProjects=0,meanGold=0,meanPurchases=0,meanGrain=0;
for(let seed=1;seed<=N;seed++){let s=fresh(seed,'sim'),had=false,purchases=0;function go(type,extra={}){s=apply(s,{type,id:'a'+s.revision,revision:s.revision,...extra})}function change(job,value){if(s.orders[job]!==value)go('labor',{job,value})}for(let t=0;t<60;t++){if(strategy==='adaptive'){const m=s.turn%12; // Adjust seasonally, not each month; food first, spare labor goes to construction post-harvest.
if(m===0){change('build',0);change('woods',1);change('farm',5);change('build',1)}else if(m===6){change('farm',0);change('build',5);change('woods',2)}
if(m===0&&s.orders.woods===2){change('woods',1);if(s.orders.build===0)change('build',1)}
// Respect ten shares: spring reset before allocating (wood is two after harvest).
if(!s.project){for(const p of ['barn','palisade','cottages','granary','keep','fields'])if(!projectReason(s,p)){go('project',{project:p});break}}
let f=forecast(s),loops=0;while(f.short&&loops++<20){if(!marketReason(s,'grain','buy')){go('trade',{resource:'grain',side:'buy'});purchases++}else if(!marketReason(s,'wood','sell'))go('trade',{resource:'wood',side:'sell'});else if(!marketReason(s,'stone','sell'))go('trade',{resource:'stone',side:'sell'});else break;f=forecast(s)}
}go('end');if(s.lastReport.short){shortTurns++;had=true}}shortages+=had;meanPop+=s.population;meanProjects+=Object.values(s.levels).reduce((a,b)=>a+b,0);meanGold+=s.resources.gold;meanPurchases+=purchases;meanGrain+=s.resources.grain;}
console.log({strategy,N,shortages,shortTurns,meanPop:meanPop/N,meanProjects:meanProjects/N,meanGold:meanGold/N,meanPurchases:meanPurchases/N,meanGrain:meanGrain/N})}
