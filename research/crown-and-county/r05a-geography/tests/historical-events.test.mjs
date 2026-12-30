import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,migrate,apply} from '../army-campaign.js';
import {freshEvents,eventForTurn,applyEventBeforeTurn,merchantReason} from '../historical-events.js';
import {advance} from '../economy.js';
import {exportData,parseBackup} from '../army-storage.js';
test('legacy campaign migration preserves region and identity',()=>{
 const s=fresh(42,'legacy-events','queen');delete s.events;
 const n=migrate(s);assert.deepEqual(n.region,s.region);assert.equal(n.monarch,'queen');assert.deepEqual(n.events,freshEvents());assert.deepEqual(parseBackup(exportData(n)),n);
});
test('rats remove bounded grain and deterministic selection does not mutate input',()=>{
 const s=fresh(42,'rats'),county=s.region.ownership.capitals.player,r=s.region.counties[county].economy.resources;
 r.grain=100;const old=structuredClone(s);assert.deepEqual(eventForTurn(s.region,s.events),eventForTurn(s.region,s.events));assert.deepEqual(s,old);
 applyEventBeforeTurn(s,{kind:'rats',county,turn:0});assert.equal(r.grain,90);assert.equal(s.events.history[0].amount,10);
});
test('hard winter reduces dairy before household consumption',()=>{
 const s=fresh(42,'winter'),e=s.region.counties[s.region.ownership.capitals.player].economy;
 const normal=advance(e),winter=advance(e,null,null,{home:0,local:0,hardWinter:true});
 assert.ok(normal.report.dairy>0);assert.equal(winter.report.dairy,Math.floor(normal.report.dairy/2));assert.equal(winter.report.need-normal.report.need,normal.report.dairy-winter.report.dairy);
});
test('merchant transaction is persistent and idempotent',()=>{
 const s=fresh(42,'merchant'),county=s.region.ownership.capitals.player,r=s.region.counties[county].economy.resources;
 r.gold=100;r.grain=100;s.events.offer={kind:'merchant',county,turn:0};
 assert.equal(merchantReason(s),'');const a={type:'merchant-response',accept:true,id:'buy',revision:s.region.revision};
 const n=apply(s,a);assert.equal(n.region.counties[county].economy.resources.gold,70);assert.equal(n.region.counties[county].economy.resources.grain,120);assert.equal(n.events.offer,null);assert.equal(apply(n,a),n);assert.deepEqual(parseBackup(exportData(n)),n);assert.throws(()=>apply(n,{...a,accept:false}));
});
test('merchant decline and unaffordable purchase do not charge gold',()=>{
 const s=fresh(42,'decline'),county=s.region.ownership.capitals.player,r=s.region.counties[county].economy.resources;r.gold=0;s.events.offer={kind:'merchant',county,turn:0};
 const a={type:'merchant-response',accept:true,id:'answer',revision:s.region.revision};assert.throws(()=>apply(s,a),/Not enough gold/);
 const n=apply(s,{...a,accept:false});assert.deepEqual(n.region.counties[county].economy.resources,r);assert.equal(n.events.offer,null);
});
