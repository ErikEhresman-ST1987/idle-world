import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,migrate} from '../army-campaign.js';
import {route,dispatch,advanceShipments,GOODS,rivalShipments} from '../regional-shipments.js';
import {neighbors} from '../regional-ownership.js';
import {MAX} from '../definitions.js';
function fixture(){const s=fresh(42,'shipment-test','king'),a=s.region.ownership.capitals.player,b=neighbors(a).find(x=>s.region.ownership.owners[x]===null),c=neighbors(b).find(x=>x!==a&&!neighbors(a).includes(x)&&s.region.ownership.owners[x]===null);assert.ok(b&&c);for(const id of [b,c])s.region.ownership.owners[id]='player';s.production[a].iron=100;return {s,a,b,c};}
test('two boundaries, conservation, interrupted route and full storage',()=>{const {s,a,b,c}=fixture();assert.deepEqual(route(s.region,'player',a,c),[a,b,c]);const before=s.production[c].iron;dispatch(s,'player',{id:'iron',from:a,to:c,resource:'iron',amount:30});assert.equal(s.production[a].iron,70);advanceShipments(s);assert.equal(s.shipments[0].at,a);s.region.turn++;advanceShipments(s);assert.equal(s.shipments[0].at,b);assert.equal(s.production[c].iron,before);s.region.ownership.owners[c]=null;s.region.turn++;advanceShipments(s);assert.equal(s.shipments[0].at,b);s.region.ownership.owners[c]='player';s.production[c].iron=MAX;s.region.turn++;advanceShipments(s);assert.equal(s.shipments[0].at,c);s.production[c].iron=before;s.region.turn++;advanceShipments(s);assert.equal(s.production[c].iron,before+30);assert.equal(s.shipments.length,0);});
test('campaign dispatch receipt, migration and turn integration',()=>{const {s,a,b}=fixture();delete s.shipments;const old=structuredClone(s),m=migrate(s);assert.deepEqual(m.shipments,[]);assert.deepEqual(m.region,old.region);const action={type:'dispatch-supply',id:'send',revision:m.region.revision,from:a,to:b,resource:'iron',amount:30};const n=apply(m,action);assert.equal(n.production[a].iron,70);assert.equal(apply(n,action),n);assert.throws(()=>apply(n,{...action,amount:31}));const next=apply(n,{type:'end',id:'turn',revision:n.region.revision},{rivals:false,encounters:false});assert.equal(next.shipments.length,0);assert.equal(next.production[b].iron,30);});
test('reject gold, invalid quantities and excess stock without deduction',()=>{const {s,a,b}=fixture();assert.equal(GOODS.length,8);for(const [resource,amount] of [['gold',1],['iron',0],['iron',101],['iron',1.5]])assert.throws(()=>dispatch(s,'player',{id:'bad',from:a,to:b,resource,amount}));assert.equal(s.production[a].iron,100);assert.equal(s.shipments.length,0);});

test('rival logistics uses actual surplus, owned routes, delayed delivery and no gold',()=>{
 const {s}=fixture(),owner='builder',a=s.region.ownership.capitals[owner],b=neighbors(a).find(x=>s.region.ownership.owners[x]===null);assert.ok(b);s.region.ownership.owners[b]=owner;
 s.production[a].iron=100;s.production[b].iron=0;
 const gold=[a,b].map(id=>s.region.counties[id].economy.resources.gold);
 rivalShipments(s);const q=s.shipments.find(q=>q.owner===owner);assert.ok(q);assert.equal(q.from,a);assert.equal(q.to,b);assert.equal(q.resource,'iron');assert.equal(s.production[a].iron+q.amount,100);assert.equal(s.production[b].iron,0);
 rivalShipments(s);assert.equal(s.shipments.filter(q=>q.owner===owner).length,1);
 advanceShipments(s);assert.equal(s.production[b].iron,0);s.region.turn++;advanceShipments(s);assert.equal(s.production[b].iron,q.amount);assert.equal(s.production[a].iron+s.production[b].iron,100);assert.deepEqual([a,b].map(id=>s.region.counties[id].economy.resources.gold),gold);
});
