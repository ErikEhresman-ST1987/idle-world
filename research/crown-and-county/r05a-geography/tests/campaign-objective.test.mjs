import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,apply,validate} from '../army-campaign.js';
import {campaignOutcome,campaignProgress} from '../campaign-objective.js';
import {HOUSES,neighbors,COUNTIES} from '../regional-ownership.js';
import {exportData,parseBackup} from '../army-storage.js';
function territory(h,n){
 const s=fresh(42,'objective'),o=s.region.ownership,root=o.capitals[h],q=[root],seen=new Set(q);
 for(let i=0;i<q.length;i++)for(const c of neighbors(q[i]))if(!seen.has(c)){seen.add(c);q.push(c);}
 for(const c of COUNTIES)o.owners[c]=null;
 for(const k of HOUSES)o.capitals[k]=null;
 o.capitals[h]=root;for(const c of q.slice(0,n))o.owners[c]=h;
 if(h!=='player'){const c=q[n];o.owners[c]='player';o.capitals.player=c;}
 return s.region;
}
test('shared threshold applies equally to all houses',()=>{
 for(const h of HOUSES){assert.equal(campaignOutcome(territory(h,15)),null);const r=territory(h,16);assert.equal(campaignProgress(r.ownership)[h],16);assert.deepEqual(campaignOutcome(r),{winner:h,reason:'territorial-victory',turn:r.turn});}
});
test('elimination without kingdom winner',()=>{const r=territory('builder',5);r.ownership.owners[r.ownership.capitals.player]=null;r.ownership.capitals.player=null;assert.equal(campaignOutcome(r).reason,'player-eliminated');assert.equal(campaignOutcome(r).winner,null);});
test('legacy identity selection preserves campaign and survives actions and backup',()=>{
 const s=fresh(42,'legacy');delete s.monarch;delete s.conclusion;const n=migrate(s);assert.equal(n.monarch,null);assert.deepEqual(n.region,s.region);
 const a={type:'choose-monarch',monarch:'queen',id:'choose',revision:n.region.revision};const q=apply(n,a);assert.equal(q.monarch,'queen');assert.equal(apply(q,a),q);assert.throws(()=>apply(q,{...a,id:'again',revision:q.region.revision,monarch:'king'}));const t=apply(q,{type:'end',id:'turn',revision:q.region.revision},{rivals:false,encounters:false});assert.equal(t.monarch,'queen');assert.deepEqual(parseBackup(exportData(t)),t);assert.equal(fresh(42,'king','king').monarch,'king');assert.throws(()=>fresh(42,'bad','other'));validate(t);
});

test('terminal result persists through migration and backup; strategic actions are blocked',()=>{
 for(const h of HOUSES){
  const s=fresh(42,'terminal-'+h);s.region.ownership=territory(h,16).ownership;
  delete s.conclusion;delete s.monarch;
  const n=migrate(s);assert.equal(n.conclusion.winner,h);
  assert.deepEqual(parseBackup(exportData(n)),n);
  assert.throws(()=>apply(n,{type:'end',id:'blocked',revision:n.region.revision}),/Campaign concluded/);
  const q=apply(n,{type:'choose-monarch',monarch:'queen',id:'identity',revision:n.region.revision});
  assert.deepEqual(q.conclusion,n.conclusion);assert.equal(q.monarch,'queen');
  assert.deepEqual(parseBackup(exportData(q)),q);
  const bad=structuredClone(q);bad.conclusion.winner=h==='player'?'builder':'player';assert.throws(()=>validate(bad),/Invalid campaign conclusion/);
 }
});
