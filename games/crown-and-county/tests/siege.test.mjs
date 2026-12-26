import test from 'node:test';
import assert from 'node:assert/strict';
import {freshSiege,fresh,validate,legal,action,SCENARIOS,terrainAt,blocked,at,attackReason,odds,breachOdds,objectivesFor} from '../tactical.js';
import {choose} from '../tactical-ai.js';
import {resolveOrder,safeReceipt} from '../tactical-presentation.js';
import {siegeLessons,siegeTraining} from '../tactical-training.js';
import {exportData,parseBackup} from '../tactical-storage.js';
const ram=s=>s.units.find(u=>u.type==='ram');
test('all four role slots are distinct and preserve field schema',()=>{
 assert.equal(fresh(1,'old').scenario,undefined);for(const id of Object.keys(SCENARIOS)){const s=freshSiege(id,1,'test'),c=SCENARIOS[id];assert.equal(s.scenario,id);assert.equal(s.units.filter(u=>u.side===c.attacker).length,6);assert.equal(s.units.filter(u=>u.side===c.defender).length,4);assert.equal(s.cp[c.attacker],4);assert.equal(s.cp[c.defender],3);assert.deepEqual(parseBackup(exportData(s)),s);}
});
test('wall blocks movement and archer shots; breach opens only at zero',()=>{
 const s=freshSiege('keep-attack',5,'test');ram(s).pos=35;
 const archer=s.units.find(u=>u.id==='0-2'),foe=s.units.find(u=>u.id==='1-0');archer.pos=36;foe.pos=20;
 assert.equal(blocked(s,27),true);assert.match(attackReason(s,archer,foe),/blocked/);
 assert.ok(!legal(s).some(a=>a.type==='move'&&a.pos===27));
 assert.ok(legal(s).some(a=>a.type==='breach'&&a.unit===ram(s).id&&a.pos===27));assert.equal(breachOdds(s,ram(s),27).dice,3);
 s.structures[27]=1;const a={type:'breach',unit:ram(s).id,pos:27},r=resolveOrder(s,a,false);
 assert.equal(r.state.structures[27],0);assert.equal(terrainAt(r.state,27),'breach');assert.equal(blocked(r.state,27),false);
 assert.equal(r.receipt.frames[0].structure.from,1);assert.equal(r.receipt.frames[0].structure.to,0);assert.ok(safeReceipt(r.receipt,r.state));assert.equal(s.structures[27],1);
 assert.throws(()=>validate({...s,structures:{27:9,28:4}}));assert.throws(()=>action(s,{...a,pos:24}));
});
test('defensive cover, ram restrictions, and independent objective rules',()=>{
 const s=freshSiege('palisade-attack',3,'test'),u=s.units.find(u=>u.id==='0-0'),v=s.units.find(u=>u.id==='1-2');assert.equal(odds(s,u,v).threshold,5);
 assert.ok(!legal(s).some(a=>a.unit===ram(s).id&&a.type==='attack'));
 s.structures[27]=0;u.pos=19;s.score[0]=2;s.cp=[1,0];const n=action(s,{type:'pass'});assert.deepEqual(n.result,{winner:0,reason:'objectives'});
 const d=freshSiege('keep-defend',1,'test');d.round=SCENARIOS[d.scenario].limit;d.cp=[1,0];assert.deepEqual(action(d,{type:'pass'}).result,{winner:0,reason:'round limit'});
});
test('all eight guided siege drills use legal real orders and valid receipts',()=>{
 for(const id of Object.keys(SCENARIOS))for(const [i,a] of siegeLessons(id).entries()){const s=siegeTraining(id,i),order=legal(s).find(o=>o.type===a.type&&o.unit===a.unit&&o.pos===a.pos&&o.target===a.target);assert.ok(order,id+' '+i);const r=resolveOrder(s,order,false);assert.ok(safeReceipt(r.receipt,r.state));if(a.type==='breach')assert.equal(r.state.structures[27],0);if(a.type==='move')assert.equal(r.state.result.winner,0);if(a.type==='pass')assert.equal(r.state.result.winner,0);}
});
test('siege AI legal, seeded deterministic, both roles can finish',()=>{
 for(const id of Object.keys(SCENARIOS)){let s=freshSiege(id,101,'test');for(let i=0;!s.result&&i<150;i++){const a=choose(s);assert.deepEqual(a,choose({...s,seed:99}));assert.ok(legal(s).some(o=>JSON.stringify(o)===JSON.stringify(a)));const n=action(s,a);assert.deepEqual(n,action(s,a));s=n;}assert.ok(s.result);}
});
test('field archers retain original shot across water',()=>{
 const s=fresh(3,'field'),a=s.units.find(u=>u.id==='0-2'),b=s.units.find(u=>u.id==='1-0');a.pos=32;b.pos=16;assert.equal(attackReason(s,a,b),null);
});
