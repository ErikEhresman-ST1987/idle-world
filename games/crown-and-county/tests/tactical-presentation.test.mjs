import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,legal,action,attackReason,validate,OBJECTIVES} from '../tactical.js';
import {opponent,choose} from '../tactical-ai.js';
import {resolveOrder,safeReceipt,stages} from '../tactical-presentation.js';
import {trainingState,lessonOrder,LESSONS,matchesLesson} from '../tactical-training.js';
test('identical next state and seed to original apply + opponent across matched encounters',()=>{
 for(let seed=1;seed<=100;seed++){
  let s=fresh(seed,'proof-'+seed);
  while(!s.result){const a=choose(s),expected=opponent(action(s,a)),r=resolveOrder(s,a);
   assert.deepEqual(r.state,expected);assert.deepEqual(safeReceipt(JSON.parse(JSON.stringify(r.receipt)),r.state),r.receipt);assert.deepEqual(r.receipt.frames[0].before,s);assert.deepEqual(r.receipt.frames.at(-1).after,r.state);s=r.state;
  }
 }
});
test('receipt association rejects missing, stale or corrupt receipts; old state still valid',()=>{
 const s=fresh(12,'old'),r=resolveOrder(s,choose(s));
 assert.equal(safeReceipt(null,s),null);assert.equal(safeReceipt(r.receipt,s),null);assert.equal(safeReceipt({...r.receipt,id:'other'},r.state),null);
 const broken=structuredClone(r.receipt);broken.frames[0].after.seed++;assert.equal(safeReceipt(broken,r.state),null);
 assert.deepEqual(validate(JSON.parse(JSON.stringify(s))),s);
});
test('archer reasons match actual legal attacks across positions',()=>{
 for(let i=0;i<5;i++){const s=trainingState(i);for(const u of s.units.filter(u=>u.side===0))for(const v of s.units.filter(v=>v.side===1)){
   assert.equal(!attackReason(s,u,v),legal(s).some(a=>a.type==='attack'&&a.unit===u.id&&a.target===v.id));
 }}
 const s=trainingState(1),u=s.units.find(u=>u.id==='0-2'),v=s.units.find(u=>u.id==='1-0');
 assert.equal(attackReason(s,u,v),null);s.units.find(u=>u.id==='0-0').pos=35;assert.match(attackReason(s,u,v),/blocked/);
 v.pos=12;assert.match(attackReason(s,u,v),/Out of range/);u.used=true;assert.match(attackReason(s,u,v),/already acted/);
});
test('five drills use actual legal orders and distinct disposable states',()=>{
 for(let i=0;i<LESSONS.length;i++){const s=trainingState(i),a=lessonOrder(i);assert(a);assert(matchesLesson(i,a));const r=resolveOrder(s,a,false);assert.equal(r.state.revision,1);assert.equal(s.revision,0);assert.equal(r.receipt.frames.length,1);}
 const archer=resolveOrder(trainingState(1),lessonOrder(1),false);assert.equal(archer.receipt.frames[0].roll.hits,1);assert.equal(archer.receipt.frames[0].resolve.withdrawn,true);assert.deepEqual(stages(archer.receipt).map(x=>x.kind),['order','outcome','withdrawal']);
 const cover=resolveOrder(trainingState(2),lessonOrder(2),false).receipt.frames[0];assert.equal(cover.roll.dice.length,3);assert.equal(cover.roll.threshold,5);
 const retreat=resolveOrder(trainingState(3),lessonOrder(3),false).receipt.frames[0];assert.deepEqual(retreat.resolve,{from:1,to:2,withdrawn:false});
 const score=resolveOrder(trainingState(4),lessonOrder(4),false);assert.equal(score.state.result.winner,0);assert.deepEqual(score.receipt.frames[0].control,OBJECTIVES.map(pos=>({pos,side:0})));assert.equal(stages(score.receipt).at(-1).kind,'score');
});
test('review is read-only; skipping or repeating does not advance seed or revision',()=>{
 const s=fresh(5,'replay'),r=resolveOrder(s,choose(s)),snapshot=JSON.stringify(r.state);
 for(let i=0;i<5;i++)stages(safeReceipt(r.receipt,r.state));
 assert.equal(JSON.stringify(r.state),snapshot);
});
