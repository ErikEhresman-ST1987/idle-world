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
