import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,freshSiege,action,SCENARIOS,limitFor} from '../tactical.js';
import {encounterResult,victoryConditions,archiveResult,checkedHistory,historyResults,HISTORY_LIMIT} from '../tactical-results.js';
const resultAt=(id,winner,reason)=>{const s=id?freshSiege(id,4,'test'):fresh(4,'test');s.result={winner,reason};return s};
test('siege capture and hold are clear from player perspective, four roles',()=>{
 for(const id of Object.keys(SCENARIOS)){
  const c=SCENARIOS[id],s=freshSiege(id,5,id);s.score[c.attacker]=2;s.structures[27]=0;s.units.find(u=>u.side===c.attacker&&u.type==='infantry').pos=19;s.turn=c.attacker;s.cp=[0,0];s.cp[c.attacker]=1;
  const capture=action(s,{type:'pass'}),r=encounterResult(capture);
  assert.equal(r.result,c.attacker===0?'victory':'defeat');assert.match(r.why,/3 of the 3/);assert.equal(r.gates,1);assert.equal(r.attacker,c.attacker);assert.equal(r.breaches,1);
  const hold=freshSiege(id,6,id+'-hold');hold.round=c.limit;hold.cp=[1,0];hold.score[c.attacker]=1;
  const h=encounterResult(action(hold,{type:'pass'}));assert.equal(h.result,c.defender===0?'victory':'defeat');assert.match(h.why,new RegExp('through round '+c.limit));assert.match(h.why,/1 of the 3/);
  assert.match(victoryConditions(hold),c.role==='defend'?/keep the rival below 3/:/earn 3 capture points/);
 }
});
test('concession and withdrawal do not imply capture or expiry',()=>{
 for(const id of [undefined,...Object.keys(SCENARIOS)])for(const winner of [0,1]){
 const s=resultAt(id,winner,'concession'),r=encounterResult(s);assert.match(r.why,/conceded/);assert.equal(r.result,winner===0?'victory':'defeat');assert.doesNotMatch(r.subtitle,/captured|defended/);
 const w=resultAt(id,winner,'withdrawal');w.units.filter(u=>u.side!==winner).forEach(u=>u.resolve=0);const rw=encounterResult(w);assert.match(rw.why,/Every/);assert.equal(rw.forces[1-winner].remaining,0);
 }
});
test('field score win, tie-break, draw and early ending are truthful',()=>{
 let s=fresh(1,'field');s.score=[7,3];s.result={winner:0,reason:'objectives'};assert.match(encounterResult(s).why,/Crown 7 · Rival 3/);
 s.score=[3,3];s.round=12;s.result={winner:1,reason:'round limit'};s.units[0].resolve=1;assert.match(encounterResult(s).why,/tie-break/);
 s.units[0].resolve=4;s.result={winner:null,reason:'round limit'};assert.equal(encounterResult(s).result,'draw');assert.match(encounterResult(s).why,/equal remaining resolve/);
 assert.equal(encounterResult(fresh(5,'open')),null);assert.match(victoryConditions(s),/7 crossing points/);
});
test('result archive is immutable, deduplicates reload and restore and caps per slot',()=>{
 const s=action(fresh(2,'saved'),{type:'concede'}),h=archiveResult([],s,123);
 assert.equal(h.length,1);assert.equal(h[0].recordedAt,123);assert.deepEqual(h[0].state,s);assert.notEqual(h[0].state,s);
 assert.equal(archiveResult(h,s,999),h);assert.equal(archiveResult(h,{...s,id:'restore'},999),h);
 assert.equal(archiveResult(h,fresh(9,'ongoing')),h);assert.equal(checkedHistory(h,undefined),h);
 assert.equal(historyResults(h)[0].result,'defeat');assert.equal(historyResults(h)[0].recordedAt,123);
 assert.throws(()=>checkedHistory(h,'keep-defend'));assert.throws(()=>checkedHistory([{recordedAt:0,state:fresh(2,'active')}],undefined));
 let many=h;for(let i=0;i<HISTORY_LIMIT+3;i++)many=archiveResult(many,action(fresh(i+10,'id-'+i),{type:'concede'}),i+200);assert.equal(many.length,HISTORY_LIMIT);assert.equal(many[0].state.id,'id-'+(HISTORY_LIMIT+2));
});
