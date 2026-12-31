import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {order} from '../regional-army.js';
import {neighbors} from '../regional-ownership.js';
import {surrenderQuote,assaultQuote,demandSurrender,rivalAssault} from '../regional-encounters.js';
import {exportData,parseBackup} from '../army-storage.js';

function fixture(owner='player'){
 const s=fresh(42,'surrender');
 const home=s.region.ownership.capitals[owner];
 const target=neighbors(home).find(c=>s.region.ownership.owners[c]===null);
 assert.ok(target);
 s.region.counties[home].economy.population=144;
 s.region.counties[home].economy.morale=100;
 s.region.counties[home].economy.resources.grain=600;
 s.production[home].equipment.bows=24;
 order(s,{type:'recruit',county:home,kind:'archers',count:6},owner);
 const army=s.military.armies.find(a=>a.owner===owner);
 s.region.counties[target].economy.population=72;
 const levels=s.region.counties[target].economy.levels;
 levels.keep=0;levels.palisade=0;
 s.council.influence[target][owner].score=4;
 return {s,army,target,home};
}
test('surrender thresholds distinguish goodwill, strength and fortification',()=>{
 const {s,army,target}=fixture();
 s.region.counties[target].economy.population=144;
 let q=surrenderQuote(s,army,target);
 assert.equal(q.defenders,12);assert.equal(q.attackers,24);assert.equal(q.required,24);assert.equal(q.reason,'');
 s.council.influence[target].player.score=3;
 assert.match(surrenderQuote(s,army,target).reason,/goodwill/);
 s.council.influence[target].player.score=4;
 const lv=s.region.counties[target].economy.levels;
 lv.palisade=1;q=surrenderQuote(s,army,target);
 assert.equal(q.required,30);assert.match(q.reason,/30 soldiers/);
 lv.keep=1;q=surrenderQuote(s,army,target);
 assert.equal(q.required,36);assert.match(q.reason,/36 soldiers/);
});
test('explicit surrender is atomic, consumes assault allowance and survives backup',()=>{
 const {s,army,target}=fixture();
 const morale=s.region.counties[target].economy.morale;
 const action={type:'demand-surrender',army:army.id,target,id:'demand',revision:s.region.revision};
 const n=apply(s,action,{rivals:false});
 assert.equal(s.region.ownership.owners[target],null);
 assert.equal(n.region.ownership.owners[target],'player');
 assert.equal(n.region.counties[target].economy.morale,Math.max(0,morale-5));
 assert.equal(n.encounters.pending,null);
 assert.equal(n.encounters.history[0].reason,'negotiated surrender');
 assert.equal(n.encounters.lastAssault.player,n.region.turn);
 assert.equal(n.military.armies.find(a=>a.id===army.id).county,target);
 assert.equal(apply(n,action,{rivals:false}),n);
 assert.throws(()=>apply(n,{...action,target:'invalid'},{rivals:false}),/Conflicting action/);
 assert.throws(()=>apply(n,{...action,id:'new'},{rivals:false}),/Stale action/);
 const next=neighbors(target).find(c=>n.region.ownership.owners[c]!== 'player');
 assert.ok(next);
 assert.match(assaultQuote(n,n.military.armies.find(a=>a.id===army.id),next).reason,/One assault/);
 validate(n);assert.deepEqual(parseBackup(exportData(n)),n);
});
test('rejected demand leaves original campaign unchanged',()=>{
 const {s,army,target}=fixture();
 s.council.influence[target].player.score=0;
 const before=structuredClone(s);
 assert.throws(()=>apply(s,{type:'demand-surrender',army:army.id,target,id:'reject',revision:s.region.revision},{rivals:false}),/goodwill/);
 assert.deepEqual(s,before);
});
test('rival demand uses identical eligibility and settlement',()=>{
 const {s,army,target}=fixture('builder');
 const morale=s.region.counties[target].economy.morale;
 assert.equal(surrenderQuote(s,army,target).required,8);
 s.council.influence[target].builder.score=3;
 assert.throws(()=>demandSurrender(s,'builder',army.id,target),/goodwill/);
 s.council.influence[target].builder.score=4;
 demandSurrender(s,'builder',army.id,target);
 assert.equal(s.region.ownership.owners[target],'builder');
 assert.equal(s.region.counties[target].economy.morale,Math.max(0,morale-5));
 assert.equal(s.encounters.lastAssault.builder,s.region.turn);
 assert.equal(s.encounters.pending,null);validate(s);
});
