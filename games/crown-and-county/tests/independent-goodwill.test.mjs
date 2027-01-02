import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {commerceQuote,countyGiftQuote,COUNTY_PREFERENCES} from '../regional-influence.js';
import {quote} from '../regional-trade.js';
const home='briarford',other='westwood',resource=COUNTY_PREFERENCES[other];
const fixture=()=>{const s=fresh(42,'goodwill','king');for(const id of [home,other]){s.region.counties[id].economy.resources.gold=500;s.region.counties[id].economy.resources[resource]=350;}return s;};
const stocks=(s,id)=>s.region.counties[id].economy.resources;
const score=s=>s.council.influence[other].player.score;
const trade=(s,buyer,seller,k)=>{const q=quote(s.region,buyer,seller,k);assert.equal(q.reason,'');return apply(s,{id:'trade-'+s.region.revision,revision:s.region.revision,type:'regional-trade',buyer,seller,resource:k,cost:q.cost},{rivals:false});};
test('preferred export earns one without demand and two with demand through real trade receipts',()=>{
 for(const [stock,gain] of [[100,1],[0,2]]){const s=fixture();stocks(s,home)[resource]=stock;const q=commerceQuote(s.region,s.council.influence,'player',home,other,resource);assert.equal(q.gain,gain);const n=trade(s,home,other,resource);assert.equal(score(n),gain);assert.equal(stocks(n,home)[resource],stock+q.lot);assert.equal(stocks(n,home).gold,500-q.cost);assert.equal(score(trade(n,home,other,resource)),gain);}
});
test('needed supplies earn two, unwanted supplies earn none, purchase and sale share cooldown',()=>{
 for(const [stock,gain] of [[0,2],[100,0]]){const s=fixture();stocks(s,other)[resource]=stock;const n=trade(s,other,home,resource);assert.equal(score(n),gain);if(gain){stocks(n,other)[resource]=350;assert.equal(score(trade(n,home,other,resource)),gain);}}
});
test('gift and commerce have separate cooldowns, gift replay is atomic and legacy history persists',()=>{
 const s=fixture();const n=trade(s,home,other,resource);const a={id:'gift',revision:n.region.revision,type:'county-gift',from:home,to:other,cost:30};const g=apply(n,a);assert.equal(score(g),score(n)+2);assert.equal(stocks(g,home).gold,stocks(n,home).gold-30);assert.equal(stocks(g,other).gold,stocks(n,other).gold+30);assert.equal(apply(g,a),g);assert.throws(()=>apply(g,{...a,cost:31}),/Conflicting action/);const restored=validate(JSON.parse(JSON.stringify(g)));assert.equal(countyGiftQuote(restored.region,restored.council.influence,'player',home,other).remaining,12);assert.throws(()=>apply(restored,{...a,id:'again',revision:g.region.revision}),/Gift unavailable/);
});
