import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {RIVALS,neighbors} from '../regional-ownership.js';
import {recruitLimit,armySize} from '../regional-army.js';
import {assaultQuote} from '../regional-encounters.js';
test('diagnostic: exact six-pike recruitment through campaign transaction',()=>{
 let s=fresh(42,'pike-diagnostic');const c=s.region.counties.briarford.economy;c.population=140;c.morale=84;s.production.briarford.equipment.pikes=6;
 assert.equal(recruitLimit(s,'briarford','pikes').max,1);
 const cmd={type:'recruit',county:'briarford',kind:'pikes',count:1,army:null,id:'pikes',revision:s.region.revision};
 s=apply(s,cmd);validate(s);assert.equal(s.production.briarford.equipment.pikes,0);assert.equal(armySize(s.military.armies.find(a=>a.owner==='player')),6);assert.equal(apply(s,cmd),s);
});
test('diagnostic: natural rival progression with full encounter rules',()=>{
 for(const seed of [1,42,123]){
 let s=fresh(seed,'expansion-diagnostic-'+seed);
 for(let i=0;i<48&&!s.conclusion;i++){
 if(s.encounters.pending){let n=0;while(s.encounters.pending&&n++<150){const p=s.encounters.pending;const type=p.attacker==='player'||(p.protector??p.defender)==='player'?'tactical-order':'rival-order';s=apply(s,{type,order:'concede',id:'battle-'+s.region.revision,revision:s.region.revision});}if(s.conclusion)break;}
 s=apply(s,{type:'end',id:'end-'+s.region.revision,revision:s.region.revision});validate(s);
 if([12,24,31,36,48].includes(s.region.turn)){const counts=Object.fromEntries(RIVALS.map(h=>[h,Object.values(s.region.ownership.owners).filter(x=>x===h).length]));const armies=s.military.armies.filter(a=>a.owner!=='player').map(a=>({house:a.owner,county:a.county,held:s.region.ownership.owners[a.county]===a.owner,size:armySize(a),quotes:neighbors(a.county).filter(c=>s.region.ownership.owners[c]!==a.owner).map(c=>{const q=assaultQuote(s,a,c);return [c,q.defenders,q.reason]})}));console.log('EXPANSION',JSON.stringify({seed,turn:s.region.turn,counts,armies,encounters:s.encounters.history.length,diplomacy:Object.fromEntries(RIVALS.map(h=>[h,{goodwill:Object.entries(s.council.influence).filter(([id,v])=>v[h].score>0).map(([id,v])=>({county:id,...v[h]})),objective:s.council.objectives[h],protection:s.territory.history.filter(e=>e.house===h&&e.type==='protection').length,allegiance:s.territory.history.filter(e=>e.house===h&&e.type==='allegiance').length}]))}));}
 }
 }
});
