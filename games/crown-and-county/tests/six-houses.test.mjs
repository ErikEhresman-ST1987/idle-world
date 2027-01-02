import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,apply,validate} from '../army-campaign.js';
import {HOUSES,RIVALS,neighbors} from '../regional-ownership.js';
import {activeHomes} from '../geography.js';
import {exportData,parseBackup} from '../army-storage.js';
const old=['player','builder','merchant'];
const added=HOUSES.filter(h=>!old.includes(h));
function legacy(){
 const s=fresh(42,'legacy-three');
 for(const h of added){s.region.ownership.owners[activeHomes[h]]=null;delete s.region.ownership.capitals[h];delete s.council.objectives[h];delete s.council.diplomacy.reliability[h];delete s.territory.lastClaim[h];delete s.encounters.lastAssault[h];for(const v of Object.values(s.council.influence))delete v[h];}
 for(const k of Object.keys(s.council.diplomacy.relations))if(k.split(':').some(h=>added.includes(h)))delete s.council.diplomacy.relations[k];
 return s;
}
test('fresh kingdom has six capitals, eighteen independent counties and fifteen relations',()=>{
 const s=fresh();assert.equal(HOUSES.length,6);assert.equal(RIVALS.length,5);assert.equal(Object.values(s.region.ownership.owners).filter(v=>v===null).length,18);assert.deepEqual(s.region.ownership.capitals,activeHomes);assert.equal(Object.keys(s.council.diplomacy.relations).length,15);validate(s);
});
test('legacy migration preserves economy, treaties, armies and old ownership; activates vacant homes',()=>{
 const s=legacy();s.council.diplomacy.treaties.push({pair:'builder:player',type:'trade',start:0,end:12});s.council.diplomacy.relations['builder:player']=20;
 const before=structuredClone(s),n=migrate(s);assert.deepEqual(s,before);assert.deepEqual(n.region.counties,s.region.counties);assert.deepEqual(n.production,s.production);assert.deepEqual(n.military,s.military);assert.deepEqual(n.council.diplomacy.treaties,s.council.diplomacy.treaties);assert.equal(n.council.diplomacy.relations['builder:player'],20);for(const h of added)assert.equal(n.region.ownership.owners[activeHomes[h]],h);assert.deepEqual(parseBackup(exportData(n)),n);assert.equal(migrate(n),n);
});
test('occupied planned home remains with existing house',()=>{
 const s=legacy(),h=added[0],home=activeHomes[h],owners=s.region.ownership.owners;
 const queue=[s.region.ownership.capitals.player],prev=new Map([[queue[0],null]]);
 for(let i=0;i<queue.length;i++)for(const c of neighbors(queue[i]))if(!prev.has(c)&&(owners[c]===null||owners[c]==='player')){prev.set(c,queue[i]);queue.push(c);}
 assert.ok(prev.has(home));for(let c=home;c!==null;c=prev.get(c))owners[c]='player';
 const n=migrate(s);assert.equal(n.region.ownership.owners[home],'player');assert.equal(n.region.ownership.capitals[h],null);for(const [c,v] of Object.entries(owners))if(v!==null)assert.equal(n.region.ownership.owners[c],v);validate(n);
});
test('six-house integrated simulation preserves valid state and backup over 60 turns',()=>{
 for(const seed of [1,42,123]){let s=fresh(seed,'six-house');for(let t=0;t<60;t++){s=apply(s,{type:'end',id:'turn-'+t,revision:s.region.revision},{rivals:true,encounters:false});validate(s);assert.deepEqual(parseBackup(exportData(s)),s);}assert.equal(s.region.turn,60);}
});
