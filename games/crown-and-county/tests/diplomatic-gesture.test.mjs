import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {gestureQuote} from '../regional-council.js';
test('gift transfers gold, earns favor, persists cooldown and rejects conflicting replay',()=>{
 const s=fresh(42,'gesture-test','king'),from=s.region.ownership.capitals.player,to=s.region.ownership.capitals.southern;
 const gold=(x,id)=>x.region.counties[id].economy.resources.gold;
 const a={id:'gift-1',revision:s.region.revision,type:'diplomatic-gesture',other:'southern',kind:'gift'};
 const before=JSON.stringify(s),n=apply(s,a);
 assert.equal(gold(n,from),gold(s,from)-30);assert.equal(gold(n,to),gold(s,to)+30);
 assert.equal(n.council.diplomacy.relations['player:southern'],5);
 assert.equal(JSON.stringify(s),before);assert.equal(apply(n,a),n);
 assert.throws(()=>apply(n,{...a,kind:'letter'}),/Conflicting action/);
 const restored=validate(JSON.parse(JSON.stringify(n)));
 assert.equal(gestureQuote(restored.region,restored.council,'southern','letter').wait,6);
 assert.throws(()=>apply(restored,{...a,id:'gift-2',revision:n.region.revision}),/Available in 6 turns/);
 assert.equal(gestureQuote(restored.region,restored.council,'merchant','letter').wait,0);
});
test('letters are free and unaffordable gifts are rejected without mutation',()=>{
 const s=fresh(42,'gesture-test','king'),from=s.region.ownership.capitals.player;
 s.region.counties[from].economy.resources.gold=0;
 const a={id:'letter-1',revision:s.region.revision,type:'diplomatic-gesture',other:'eastern',kind:'gift'};
 const before=JSON.stringify(s);assert.throws(()=>apply(s,a),/Insufficient capital treasury/);assert.equal(JSON.stringify(s),before);
 const n=apply(s,{...a,kind:'letter'});assert.equal(n.council.diplomacy.relations['eastern:player'],2);assert.equal(n.region.counties[from].economy.resources.gold,0);
});
