import test from 'node:test';
import assert from 'node:assert/strict';
import {RIVALS} from '../regional-ownership.js';
import {RIVAL_PERSONALITIES,rivalPriority} from '../rival-personalities.js';
test('every rival has one immutable profile with bounded priorities',()=>{
 assert.deepEqual(Object.keys(RIVAL_PERSONALITIES).sort(),[...RIVALS].sort());
 for(const p of Object.values(RIVAL_PERSONALITIES)){
  assert.ok(Object.isFrozen(p)&&Object.isFrozen(p.priorities));
  assert.equal(Object.keys(p.priorities).length,5);
  assert.ok(Object.values(p.priorities).every(v=>Number.isInteger(v)&&v>=1&&v<=5));
 }
});
test('each rival leads its approved strategic dimension',()=>{
 for(const [h,d] of [['eastern','diplomacy'],['southern','expansion'],['builder','development'],['northern','military'],['merchant','commerce']]){
  assert.equal(rivalPriority(h,d),5);
  assert.ok(RIVALS.filter(x=>x!==h).every(x=>rivalPriority(x,d)<5));
 }
 assert.equal(rivalPriority('player','military'),3);
});
