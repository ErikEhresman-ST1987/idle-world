import {RIVALS} from '../regional-ownership.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {freshCouncil,validateCouncil,recordCorrespondence} from '../regional-council.js';
import {fresh,validate} from '../army-campaign.js';
import {diplomacyPanel} from '../diplomacy-panel.js';
test('legacy council remains valid and can acquire correspondence',()=>{
 const c=freshCouncil(0);delete c.correspondence;delete c.offers;validateCouncil(c);
 recordCorrespondence(c,'builder','trade','incoming',0);
 assert.deepEqual(validateCouncil(JSON.parse(JSON.stringify(c))).correspondence,[{house:'builder',type:'trade',kind:'incoming',turn:0}]);
});
test('invalid correspondence is rejected',()=>{
 const c=freshCouncil(0);recordCorrespondence(c,'builder','trade','incoming',1);
 assert.throws(()=>validateCouncil(c),/Invalid correspondence/);
});
test('integrated campaign preserves correspondence through serialization and filters by rival',()=>{
 const s=fresh(123,'correspondence-test');
 recordCorrespondence(s.council,'builder','trade','incoming',s.region.turn);
 recordCorrespondence(s.council,'merchant','defense','outgoing-accepted',s.region.turn);
 const restored=validate(JSON.parse(JSON.stringify(s)));
 const btn=(label,type,attrs)=>'<button '+attrs+'>'+label+'</button>';
 const b=diplomacyPanel(restored,btn,'builder'),m=diplomacyPanel(restored,btn,'merchant');
 assert.match(b,/Proposal received · Trade agreement/);
 assert.doesNotMatch(b,/Rival accepted · Mutual defense/);
 assert.match(m,/Rival accepted · Mutual defense/);
 assert.doesNotMatch(m,/Proposal received · Trade agreement/);
});

import {apply} from '../army-campaign.js';
import {evaluate,snapshot} from '../regional-diplomacy.js';
test('directed proposals record acceptance and refusal, but reject unavailable duplicates',()=>{
 const s=fresh(123,'proposal-test');
 s.council.diplomacy.relations['builder:player']=-100;
 const action=(state,id,other,treaty)=>({id,revision:state.region.revision,type:'treaty-propose',other,treaty});
 assert.equal(evaluate(s.council.diplomacy,snapshot(s.region),'builder','player','trade',s.region.turn).reason,'Insufficient interest');
 const refused=apply(s,action(s,'refusal','builder','trade'));
 assert.deepEqual(refused.council.correspondence.at(-1),{house:'builder',type:'trade',kind:'outgoing-declined',turn:s.region.turn});
 assert.equal(refused.council.diplomacy.treaties.length,0);
 assert.equal(s.council.correspondence.length,0);
 const accepted=apply(refused,action(refused,'acceptance','merchant','trade'));
 assert.deepEqual(accepted.council.correspondence.at(-1),{house:'merchant',type:'trade',kind:'outgoing-accepted',turn:s.region.turn});
 assert.equal(accepted.council.diplomacy.treaties.length,1);
 assert.throws(()=>apply(accepted,action(accepted,'duplicate','merchant','trade')),/Proposal unavailable/);
 assert.equal(accepted.council.correspondence.length,2);
 assert.deepEqual(validate(JSON.parse(JSON.stringify(accepted))).council.correspondence,accepted.council.correspondence);
});

import {pendingOffers,setPendingOffers,councilTurn} from '../regional-council.js';
import {nextPlayerOffer} from '../regional-diplomacy.js';
function twoOffers(){
 const s=fresh(123,'pending-test');
 const offers=['builder','merchant'].map(from=>({from,type:'nonaggression',turn:s.region.turn}));
 for(const o of offers)s.council.diplomacy.lastOffer[o.from+':player']=o.turn;
 setPendingOffers(s.council,offers);return validate(s);
}
test('two pending proposals survive serialization and responses address only the sender',()=>{
 const s=twoOffers(),restored=validate(JSON.parse(JSON.stringify(s)));
 assert.deepEqual(pendingOffers(restored.council),pendingOffers(s.council));
 const answer=(state,other,accept,id)=>apply(state,{type:'offer-answer',other,accept,id,revision:state.region.revision});
 const a=answer(restored,'merchant',false,'decline-merchant');
 assert.deepEqual(pendingOffers(a.council).map(o=>o.from),['builder']);
 assert.equal(a.council.correspondence.at(-1).house,'merchant');
 const b=answer(a,'builder',true,'accept-builder');
 assert.equal(pendingOffers(b.council).length,0);
 assert.equal(b.council.correspondence.at(-1).kind,'accepted');
 assert.equal(pendingOffers(s.council).length,2);
});
test('legacy single offer remains actionable',()=>{
 const s=twoOffers();setPendingOffers(s.council,[s.council.offers[0]]);delete s.council.offers;
 validate(s);const a=apply(s,{type:'offer-answer',other:'builder',accept:false,id:'legacy-answer',revision:s.region.revision});
 assert.deepEqual(pendingOffers(a.council),[]);
});
test('pending senders are excluded from new delivery',()=>{
 const s=twoOffers();assert.equal(nextPlayerOffer(s.council.diplomacy,snapshot(s.region),s.region.turn+6,RIVALS),null);
 const next=nextPlayerOffer(s.council.diplomacy,snapshot(s.region),s.region.turn+6,['builder','merchant']);assert.ok(next&&!['builder','merchant'].includes(next.from));
});
test('court displays both senders and individual response controls regardless of selection',()=>{
 const s=twoOffers(),btn=(label,type,attrs)=>'<button data-action="'+type+'" '+attrs+'>'+label+'</button>';
 for(const h of ['builder','merchant']){const html=diplomacyPanel(s,btn,h);assert.match(html,/Incoming proposals \(2\)/);for(const sender of ['builder','merchant'])for(const accept of ['true','false'])assert.ok(html.includes('data-other="'+sender+'" data-accept="'+accept+'"'));}
});
test('valid pending offers remain after advancing a turn',()=>{
 const s=twoOffers();const a=apply(s,{type:'end',id:'advance',revision:s.region.revision});
 assert.deepEqual(pendingOffers(a.council).filter(o=>pendingOffers(s.council).some(p=>p.from===o.from)),pendingOffers(s.council));assert.equal(new Set(pendingOffers(a.council).map(o=>o.from)).size,pendingOffers(a.council).length);
 assert.equal(a.council.correspondence.some(e=>e.kind==='unanswered'),false);
});
