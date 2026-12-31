import test from 'node:test';
import assert from 'node:assert/strict';
import {counties} from '../geography.js';
import {strategicMap,ownershipLegend} from '../ux04-map.js';
const rows=counties.map(c=>[c.id,c.id,c.id==='briarford'?'Crown':'Independent',c.specialty,c.polygon]);
test('ownership overlay follows county owner and preserves road and county targets',()=>{
 const a=strategicMap(rows,'briarford',{});
 assert.equal((a.match(/data-territory-owner="Crown"/g)||[]).length,1);
 const b=strategicMap(rows.map(c=>c[0]==='briarford'?[c[0],c[1],'Eastern',...c.slice(3)]:c),'briarford',{});
 assert.ok(b.includes('data-territory-owner="Eastern"'));
 assert.ok(!b.includes('data-territory-owner="Crown"'));
 assert.equal((b.match(/data-county="/g)||[]).length,24);
 assert.equal((b.match(/data-road="/g)||[]).length,39);
});
test('completed improvements change map symbols without changing input',()=>{
 const d={briarford:{cottages:2,fields:2,barn:1,granary:1,capital:true}};
 const before=JSON.stringify(d);
 const a=strategicMap(rows,'briarford',{}),b=strategicMap(rows,'briarford',{briarford:2},[],null,d);
 const count=(s,id)=>s.split('href="#'+id+'"').length-1;
 assert.equal(count(b,'barn')-count(a,'barn'),1);
 assert.equal(count(b,'granary')-count(a,'granary'),1);
 assert.equal(count(b,'field')-count(a,'field'),2);
 assert.ok(count(b,'tower')>count(a,'tower'));
 assert.equal(JSON.stringify(d),before);
});
test('legend identifies all five approved rivals',()=>{
 for(const name of ['The Countess','The Duchess','The Baron','The Knight','The Merchant','Your house','Independent'])assert.ok(ownershipLegend().includes(name));
});
