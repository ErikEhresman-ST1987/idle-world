import test from 'node:test';
import assert from 'node:assert/strict';
import {freshCouncil,validateCouncil,recordCorrespondence} from '../regional-council.js';
import {fresh,validate} from '../army-campaign.js';
import {diplomacyPanel} from '../diplomacy-panel.js';
test('legacy council remains valid and can acquire correspondence',()=>{
 const c=freshCouncil(0);delete c.correspondence;validateCouncil(c);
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
