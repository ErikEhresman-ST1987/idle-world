import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {order} from '../regional-army.js';
import {neighbors} from '../regional-ownership.js';
import {protectionQuote,activeProtector,acceptProtection} from '../regional-territory.js';
import {assaultQuote,beginAssault,sideHouse,tacticalOrder} from '../regional-encounters.js';
import {exportData,parseBackup} from '../army-storage.js';
function recruit(s,house,home,count){
 const e=s.region.counties[home].economy;e.population=144;e.morale=100;e.resources.grain=600;
 s.production[home].equipment.bows=24;
 order(s,{type:'recruit',county:home,kind:'archers',count},house);
 return s.military.armies.find(a=>a.owner===house);
}
function fixture(house='player'){
 const s=fresh(42,'protection'),home=s.region.ownership.capitals[house];
 const target=neighbors(home).find(c=>s.region.ownership.owners[c]===null);
 const a=recruit(s,house,home,2);
 const e=s.region.counties[target].economy;e.population=72;e.resources.grain=600;
 s.council.influence[target][house].score=2;
 return {s,home,target,a};
}
test('presence alone grants no protection or goodwill; explicit acceptance is atomic',()=>{
 const {s,target,a}=fixture();
 assert.match(protectionQuote(s,'player',target).reason,/Station/);
 a.county=target;
 assert.equal(activeProtector(s,target),null);
 assert.equal(s.council.influence[target].player.score,2);
 const action={type:'accept-protection',county:target,id:'protect',revision:s.region.revision};
 const n=apply(s,action,{rivals:false});
 assert.equal(n.region.ownership.owners[target],null);
 assert.equal(n.council.influence[target].player.score,4);
 assert.equal(activeProtector(n,target),'player');
 assert.equal(apply(n,action,{rivals:false}),n);
 assert.match(protectionQuote(n,'player',target).reason,/recently/);
 assert.deepEqual(parseBackup(exportData(n)),n);
 const patrol=n.military.armies[0];patrol.destination=neighbors(target)[0];
 assert.equal(activeProtector(n,target),null);
});
test('protection requires goodwill and civilian reserves; rival uses identical rules',()=>{
 const {s,target,a}=fixture('builder');a.county=target;
 s.council.influence[target].builder.score=1;
 assert.match(protectionQuote(s,'builder',target).reason,/goodwill/);
 s.council.influence[target].builder.score=2;
 s.region.counties[target].economy.resources.grain=100;
 assert.match(protectionQuote(s,'builder',target).reason,/civilian reserves/);
 s.region.counties[target].economy.resources.grain=600;
 acceptProtection(s,'builder',target);
 assert.equal(activeProtector(s,target),'builder');
 assert.equal(s.region.ownership.owners[target],null);validate(s);
});
test('protected independent defense uses real companies and withdraws protectors after defender concession',()=>{
 const {s,target,a}=fixture();a.county=target;
 acceptProtection(s,'player',target);
 const origin=neighbors(target).find(c=>s.region.ownership.owners[c]!== 'player');
 assert.ok(origin);
 let rival=s.region.ownership.owners[origin];
 if(rival===null){
  rival='builder';
  // Use a connected rival origin, rather than manufacturing a disconnected realm.
  const alternate=neighbors(target).find(c=>s.region.ownership.owners[c]!==null&&s.region.ownership.owners[c]!=='player');
  if(alternate)rival=s.region.ownership.owners[alternate];
 }
 const rivalHome=neighbors(target).find(c=>s.region.ownership.owners[c]===rival);
 assert.ok(rivalHome,'fixture needs a rival neighbor');
 const attacker=recruit(s,rival,rivalHome,6);
 assert.equal(assaultQuote(s,attacker,target).defenders,20);
 beginAssault(s,rival,attacker.id,target);
 assert.equal(s.encounters.pending.protector,'player');
 assert.equal(sideHouse(s.encounters.pending,0),'player');
 assert.ok(a.companies.every(c=>s.encounters.pending.board.units.some(u=>u.id==='c'+c.id&&u.side===0)));
 validate(s);assert.deepEqual(parseBackup(exportData(s)),s);
 // The attacking side is AI controlled. Resolve through the normal tactical action path.
 for(let i=0;s.encounters.pending&&i<150;i++){
  const p=s.encounters.pending;
  tacticalOrder(s,sideHouse(p,p.board.turn)==='player'?{type:'tactical-order',order:'concede'}:{type:'rival-order'});
 }
 assert.equal(s.encounters.pending,null);validate(s);
 assert.equal(s.region.ownership.owners[target],rival);
 assert.ok(s.military.armies.filter(x=>x.owner==='player').every(x=>x.county!==target));
});

test('successful protected defense preserves independence and survives backup',()=>{
 const {s,target,a}=fixture();
 // Mirror the already verified shared-border fixture: exchange the two houses.
 const origin=neighbors(target).find(c=>s.region.ownership.owners[c]!==null&&s.region.ownership.owners[c]!=='player');
 assert.ok(origin,'fixture needs a rival neighbor');
 const protector=s.region.ownership.owners[origin];
 const playerHome=s.region.ownership.capitals.player;
 // Use the original player home as the attacking origin, swapping only fixture identities.
 for(const c of Object.keys(s.region.ownership.owners)){const h=s.region.ownership.owners[c];if(h==='player')s.region.ownership.owners[c]=protector;else if(h===protector)s.region.ownership.owners[c]='player';}
 [s.region.ownership.capitals.player,s.region.ownership.capitals[protector]]=[s.region.ownership.capitals[protector],playerHome];
 a.owner=protector;a.county=target;
 s.council.influence[target][protector].score=2;
 acceptProtection(s,protector,target);
 assert.ok(origin,'fixture needs a player neighbor');
 const attacker=recruit(s,'player',origin,6);
 const before=s.region.counties[target].economy.morale;
 const ids=a.companies.map(c=>c.id);
 beginAssault(s,'player',attacker.id,target);
 assert.equal(s.encounters.pending.protector,protector);
 assert.equal(sideHouse(s.encounters.pending,0),'player');
 assert.equal(sideHouse(s.encounters.pending,1),protector);
 tacticalOrder(s,{type:'tactical-order',order:'concede'});
 assert.equal(s.encounters.pending,null);
 assert.equal(s.region.ownership.owners[target],null);
 assert.equal(s.region.counties[target].economy.morale,before);
 assert.equal(activeProtector(s,target),protector);
 assert.ok(ids.every(id=>s.military.armies.some(x=>x.county===target&&x.owner===protector&&x.companies.some(c=>c.id===id))));
 assert.equal(s.encounters.history[0].winner,null);
 assert.equal(s.encounters.history[0].reason,'concession');
 validate(s);assert.deepEqual(parseBackup(exportData(s)),s);
});
