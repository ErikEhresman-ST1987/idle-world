import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh} from '../army-campaign.js';
import {courtOverview,diplomacyPanel} from '../diplomacy-panel.js';
test('court overview shows only active bilateral treaties and does not mutate campaign',()=>{
 const s=fresh(42,'court-test','king'),d=s.council.diplomacy;
 d.relations['eastern:player']=25;d.relations['builder:player']=-25;
 d.treaties=[{pair:'eastern:player',type:'trade',start:0,end:12},{pair:'eastern:player',type:'nonaggression',start:0,end:12},{pair:'builder:merchant',type:'alliance',start:0,end:12},{pair:'merchant:player',type:'trade',start:0,end:12}];
 s.region.turn=1;
 const before=JSON.stringify(s),html=courtOverview(s,'eastern');
 assert.equal((html.match(/data-court-summary=/g)||[]).length,5);
 assert.match(html,/Friendly · Trust 25/);assert.match(html,/Hostile · Trust -25/);
 assert.match(html,/Trade agreement \(11 turns\) · Nonaggression pact \(11 turns\)/);
 assert.doesNotMatch(html,/Alliance \(/);
 assert.match(html,/data-court-summary="eastern" aria-pressed="true"/);
 assert.equal(JSON.stringify(s),before);
 s.region.turn=12;assert.doesNotMatch(courtOverview(s),/Trade agreement \(/);
});
test('selected house proposal controls identify active agreement',()=>{
 const s=fresh(42,'court-test','king');s.council.diplomacy.treaties.push({pair:'eastern:player',type:'trade',start:0,end:12});
 assert.match(diplomacyPanel(s,()=>'', 'eastern'),/Trade agreement · Active agreement/);
});

test('pending proposals and terminated treaties update the correct house only',async()=>{
 const {terminate}=await import('../regional-diplomacy.js');
 const s=fresh(42,'court-test','king'),d=s.council.diplomacy;
 s.council.offers=[{from:'eastern',type:'nonaggression',turn:0},{from:'merchant',type:'trade',turn:0}];s.council.offer=s.council.offers[0];
 d.treaties.push({pair:'eastern:player',type:'trade',start:0,end:12});
 const row=(h)=>courtOverview(s).split('data-court-summary="'+h+'"')[1].split('</button>')[0];
 assert.match(row('eastern'),/New proposal: Nonaggression pact/);assert.match(row('merchant'),/New proposal: Trade agreement/);assert.doesNotMatch(row('builder'),/New proposal/);
 s.council.diplomacy=terminate(d,'player','eastern','trade',1,'breach');s.region.turn=1;
 assert.match(row('eastern'),/No active agreements/);assert.match(row('eastern'),/Hostile · Trust -25/);
 s.council.offers=s.council.offers.filter(o=>o.from!=='eastern');s.council.offer=s.council.offers[0];
 assert.doesNotMatch(row('eastern'),/New proposal/);assert.match(row('merchant'),/New proposal/);
});
