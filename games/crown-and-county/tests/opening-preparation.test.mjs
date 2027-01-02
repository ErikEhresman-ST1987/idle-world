import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {RIVALS} from '../regional-ownership.js';
import {order} from '../regional-army.js';
const end=s=>apply(s,{type:'end',id:'end-'+s.region.revision,revision:s.region.revision});
test('rivals retain initial territory and cannot initiate assaults during twelve completed months',()=>{
 for(const seed of [1,42,123]){
  let s=fresh(seed,'preparation-'+seed);
  const initial=structuredClone(s.region.ownership);
  for(let i=0;i<12;i++){
   s=end(s);validate(s);
   assert.equal(s.region.turn,i+1);
   assert.deepEqual(s.region.ownership,initial);
   assert.equal(s.encounters.pending,null);
   assert.equal(s.encounters.history.length,0);
   for(const a of s.military.armies.filter(a=>RIVALS.includes(a.owner)))assert.equal(s.region.ownership.owners[a.county],a.owner);
  }
  assert.ok(s.military.armies.some(a=>RIVALS.includes(a.owner)),'Recruitment continues');
 }
});
test('qualified rival claim blocked at month twelve and permitted on next end turn',()=>{
 let s=fresh(42,'boundary');
 for(let i=0;i<11;i++)s=end(s);
 s.council.influence.westwood.builder.score=30;
 s=end(s);
 assert.equal(s.region.turn,12);
 assert.equal(s.region.ownership.owners.westwood,null);
 s.council.influence.westwood.builder.score=30;
 s=end(s);
 assert.equal(s.region.turn,13);
 assert.equal(s.region.ownership.owners.westwood,'builder');
});
test('player may march during preparation',()=>{
 let s=fresh(42,'player-march');
 s.production.briarford.equipment.bows=8;
 s.region.counties.briarford.economy.resources.grain=600;
 order(s,{type:'recruit',county:'briarford',kind:'archers',count:1},'player');
 const army=s.military.armies[0].id;
 s=apply(s,{type:'march',army,target:'elmstead',id:'march',revision:s.region.revision});
 s=end(s);
 assert.equal(s.military.armies.find(a=>a.id===army).county,'elmstead');
 assert.equal(s.military.armies.find(a=>a.id===army).destination,null);
});
