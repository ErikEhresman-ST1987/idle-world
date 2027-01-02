import test from 'node:test';
import assert from 'node:assert/strict';
import {counties,geography,borders,plannedHomes,activeHomes} from '../geography.js';
import {COUNTIES,HOUSES,neighbors,initialOwnership,settleOwnership} from '../regional-ownership.js';
import {fresh,apply,validate} from '../army-campaign.js';
import {quote,transfer} from '../regional-trade.js';
import {DEPOSITS,produce} from '../regional-production.js';
import {exportData,parseBackup} from '../army-storage.js';
import {strategicMap} from '../ux04-map.js';
const act=(s,a)=>apply(s,{id:'geo-'+s.region.revision,revision:s.region.revision,county:'briarford',...a},{rivals:false});
const canonical=(a,b)=>[a,b].sort().join(':');
test('24 unique counties, six planned homes, six active houses, 18 independent',()=>{
 assert.equal(new Set(COUNTIES).size,24);assert.equal(counties.length,24);assert.equal(new Set(plannedHomes).size,6);assert.equal(HOUSES.length,6);
 assert.deepEqual(initialOwnership().capitals,activeHomes);assert.equal(Object.values(initialOwnership().owners).filter(x=>x===null).length,18);
 for(const id of plannedHomes){assert.ok(neighbors(id).length>=2);assert.ok(new Set(neighbors(id).map(n=>geography[n].specialty)).size>=2);}
});
test('roads exactly match shared polygon edges, symmetric, connected, and preserve eight legacy roads',()=>{
 const edges=new Map(); for(const c of counties)for(let i=0;i<c.points.length;i++){const key=canonical(c.points[i].join(','),c.points[(i+1)%c.points.length].join(','));const owners=edges.get(key)||[];owners.push(c.id);edges.set(key,owners);}
 const expected=[...edges.values()].filter(x=>x.length===2).map(x=>canonical(...x)).sort();assert.ok([...edges.values()].every(x=>x.length<=2));
 assert.deepEqual(borders.map(x=>canonical(...x)).sort(),expected);assert.equal(borders.length,39);
 const core=COUNTIES.slice(0,6);assert.equal(borders.filter(e=>e.every(c=>core.includes(c))).length,8);
 const seen=new Set(['briarford']),q=['briarford'];for(const id of q)for(const n of neighbors(id)){assert.ok(neighbors(n).includes(id));if(!seen.has(n)){seen.add(n);q.push(n);}}assert.equal(seen.size,24);
});
test('new counties advance production, road trade conserves stocks and non-neighbor routes fail',()=>{
 let s=fresh(42,'geography');assert.equal(Object.keys(s.production).length,24);assert.equal(DEPOSITS.ironfell,2);
 const a=s.region.counties.ironfell.economy;a.orders={...a.orders,farm:1,pasture:1,woods:1,quarry:1,build:0};s.production.ironfell.mine=3;const r=produce(s.production,'ironfell',a);assert.ok(r.mined>0);
 const b=s.region.counties.briarford.economy.resources,v=s.region.counties.greenford.economy.resources;b.gold=1000;v.grain=1000;b.grain=10;const q=quote(s.region,'briarford','greenford','grain');assert.equal(q.reason,'');
 const total=b.grain+v.grain,gold=b.gold+v.gold;transfer(s.region,'briarford','greenford','grain',q.cost);assert.equal(b.grain+v.grain,total);assert.equal(b.gold+v.gold,gold);assert.throws(()=>quote(s.region,'briarford','greyhaven','grain'));
 s=act(s,{type:'end'});assert.equal(s.region.turn,1);for(const id of COUNTIES)assert.equal(s.region.counties[id].economy.turn,1);validate(s);
});
test('expanded territory can be marched into and claimed, disconnected holdings release',()=>{
 let s=fresh(42,'geo-claim');s.production.briarford.equipment.swords=12;s=act(s,{type:'recruit',kind:'infantry',count:2});const army=s.military.armies[0].id;
 assert.throws(()=>act(s,{type:'march',army,target:'southport'}));for(const target of ['greenford','southport']){s=act(s,{type:'march',army,target});s=act(s,{type:'end'});assert.equal(s.military.armies[0].county,target);assert.throws(()=>act(s,{type:'allegiance',county:target}));s.council.influence[target].player.score=8;s=act(s,{type:'allegiance',county:target});assert.equal(s.region.ownership.owners[target],'player');}
 const ownership=structuredClone(s.region.ownership);ownership.owners.greenford=null;assert.equal(settleOwnership(ownership).state.owners.southport,null);
 assert.deepEqual(parseBackup(exportData(s)),s);const old=JSON.parse(exportData(s));for(const id of COUNTIES.slice(6))delete old.data.region.ownership.owners[id];assert.throws(()=>parseBackup(JSON.stringify(old)),/24-county backup/);
});
test('map renders one interactive polygon per county and one visible road per border',()=>{
 const rows=counties.map(c=>[c.id,c.id,'Independent',null,c.polygon]);const html=strategicMap(rows,'briarford',{});assert.equal([...html.matchAll(/data-county="/g)].length,24);assert.equal([...html.matchAll(/data-road="/g)].length,39);for(const c of counties)assert.ok(html.includes('data-county="'+c.id+'"'));
});
