import {fresh,apply,validate} from './army-campaign.js';
import {choose} from './encounter-ai.js';
import {HOUSES} from './regional-ownership.js';
for(const swap of [false,true]){
const totals=Object.fromEntries(HOUSES.map(h=>[h,{counties:0,assaults:0,wins:0,gold:0}]));
for(let seed=1;seed<=12;seed++){
let s=fresh(seed,'audit');
if(swap){const o=s.region.ownership;const a=o.capitals.merchant,b=o.capitals.southern;o.capitals.merchant=b;o.capitals.southern=a;o.owners[a]='southern';o.owners[b]='merchant';validate(s);}
const go=a=>{s=apply(s,{id:'audit-'+s.region.revision,revision:s.region.revision,...a});};
while(s.region.turn<60&&!s.conclusion){go({type:'end'});while(s.encounters.pending){const b=s.encounters.pending.board,o=choose(b);go(b.turn===0?{type:'tactical-order',order:o.type,unit:o.unit,pos:o.pos,target:o.target}:{type:'rival-order'});}}
for(const h of HOUSES){const ids=Object.keys(s.region.ownership.owners).filter(c=>s.region.ownership.owners[c]===h);totals[h].counties+=ids.length;totals[h].gold+=ids.reduce((n,c)=>n+s.region.counties[c].economy.resources.gold,0);totals[h].assaults+=s.encounters.history.filter(e=>e.attacker===h).length;totals[h].wins+=s.encounters.history.filter(e=>e.attacker===h&&e.winner===h).length;}
}
console.log('AUDIT',JSON.stringify({swap,totals}));
}
