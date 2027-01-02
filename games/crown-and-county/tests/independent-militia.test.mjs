import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {order} from '../regional-army.js';
import {assaultQuote,localMilitia} from '../regional-encounters.js';
import {choose} from '../encounter-ai.js';
import {exportData,parseBackup} from '../army-storage.js';
const go=(s,a)=>apply(s,{...a,id:'militia-'+s.region.revision,revision:s.region.revision},{rivals:false});
function fixture(seed){
 const s=fresh(seed,'militia');
 s.region.counties.briarford.economy.population=144;
 s.region.counties.briarford.economy.resources.grain=600;
 s.production.briarford.equipment.bows=24;
 order(s,{type:'recruit',county:'briarford',kind:'archers',count:6},'player');
 return s;
}
test('independent militia uses existing tactical board and survives backup roundtrip',()=>{
 let s=fixture(42);const a=s.military.armies[0],target='westwood';
 assert.equal(assaultQuote(s,a,target).reason,'');
 assert.equal(assaultQuote(s,a,target).defenders,localMilitia(s,target).length*4);
 s=go(s,{type:'assault',army:a.id,target});
 assert.equal(s.encounters.pending.defender,null);
 assert.ok(s.encounters.pending.board.units.some(u=>u.side===1));
 validate(s);assert.deepEqual(parseBackup(exportData(s)),s);
 s=go(s,{type:'tactical-order',order:'concede'});
 assert.equal(s.region.ownership.owners[target],null);
 assert.equal(s.encounters.pending,null);validate(s);
});
test('independent conquest settles once and applies morale cost without creating militia armies',()=>{
 let wins=0;const outcomes=[];
 for(let seed=1;seed<=12;seed++){
  let s=fixture(seed);const a=s.military.armies[0],target='westwood',morale=s.region.counties[target].economy.morale;
  s=go(s,{type:'assault',army:a.id,target});
  for(let i=0;s.encounters.pending&&i<150;i++){
   const b=s.encounters.pending.board,o=choose(b,b.turn===0?(seed%3===0?'rush':seed%3===1?'attack':'balanced'):'balanced');
   s=go(s,b.turn===0?{type:'tactical-order',order:o.type,unit:o.unit,pos:o.pos,target:o.target}:{type:'rival-order'});
  }
  assert.equal(s.encounters.pending,null);validate(s);
  outcomes.push({seed,militia:localMilitia(s,target).length,winner:s.encounters.history[0].winner,reason:s.encounters.history[0].reason,log:s.encounters.history[0].finalLog});
  if(s.encounters.history[0].winner==='player'){
   wins++;assert.equal(s.region.ownership.owners[target],'player');
   assert.equal(s.region.counties[target].economy.morale,Math.max(0,morale-10));
  }else assert.equal(s.region.ownership.owners[target],null);
  assert.ok(s.military.armies.every(a=>a.owner==='player'));
  assert.deepEqual(parseBackup(exportData(s)),s);
 }
 console.log('MILITIA DIAGNOSTICS',JSON.stringify(outcomes));
 assert.ok(wins>0,'At least one conquest must succeed');
});
