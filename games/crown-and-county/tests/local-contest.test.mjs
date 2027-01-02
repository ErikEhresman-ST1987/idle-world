import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,apply,validate} from '../army-campaign.js';
import {order} from '../regional-army.js';
import {assaultQuote,beginAssault,surrenderQuote} from '../regional-encounters.js';
import {neighbors} from '../regional-ownership.js';
import {choose} from '../encounter-ai.js';
import {territoryPanel} from '../army-panel.js';
import {exportData,parseBackup} from '../army-storage.js';
const go=(s,a)=>apply(s,{id:'local-'+s.region.revision,revision:s.region.revision,county:'westwood',...a},{rivals:false});
function fixture(seed=42,owner='player',kind='field'){
 const s=fresh(seed,'local-contest'),home=s.region.ownership.capitals[owner],target=neighbors(home).find(id=>s.region.ownership.owners[id]===null);
 for(const id of [home,target]){const e=s.region.counties[id].economy;e.population=144;e.resources.grain=600;e.morale=90;}
 s.production[home].equipment.swords=24;order(s,{type:'recruit',county:home,kind:'infantry',count:4},owner);
 const a=s.military.armies.find(a=>a.owner===owner);a.county=target;
 const e=s.region.counties[target].economy;e.population=96;e.levels.palisade=kind==='field'?0:1;e.levels.keep=kind==='keep'?1:0;
 validate(s);return {s,a,target,home};
}
test('local contest uses actual militia and inherited fortifications, persists and withdraws on concession',()=>{
 for(const kind of ['field','palisade','keep']){
 let {s,a,target,home}=fixture(42,'player',kind);const q=assaultQuote(s,a,target);assert.equal(q.reason,'');assert.equal(q.defenders,8);assert.equal(q.kind,kind);
 const html=territoryPanel(s,target,(label,type,attrs,disabled)=>'<button '+attrs+(disabled?' disabled':'')+'>'+label+'</button>');assert.match(html,/Contest ownership/);
 s=go(s,{type:'assault',army:a.id,target});assert.equal(s.encounters.pending.origin,target);assert.equal(s.encounters.pending.target,target);assert.deepEqual(parseBackup(exportData(s)),s);assert.throws(()=>go(s,{type:'end'}));
 s=go(s,{type:'tactical-order',order:'concede'});assert.equal(s.region.ownership.owners[target],null);assert.equal(s.military.armies.find(x=>x.id===a.id).county,home);assert.equal(s.encounters.pending,null);assert.equal(s.region.counties[target].economy.levels.keep,kind==='keep'?1:0);validate(s);
 }
});
test('local contest victory settles ownership and preserves improvements',()=>{
 let wins=0;for(let seed=1;seed<=12;seed++){let {s,a,target}=fixture(seed);const levels=structuredClone(s.region.counties[target].economy.levels);s=go(s,{type:'assault',army:a.id,target});let steps=0;while(s.encounters.pending&&steps++<150){const b=s.encounters.pending.board,o=choose(b);s=go(s,b.turn===0?{type:'tactical-order',order:o.type,unit:o.unit,pos:o.pos,target:o.target}:{type:'rival-order'});}assert.equal(s.encounters.pending,null);if(s.encounters.history[0].winner==='player'){wins++;assert.equal(s.region.ownership.owners[target],'player');assert.deepEqual(s.region.counties[target].economy.levels,levels);}validate(s);}assert.ok(wins>0);
});
test('local contest applies shared rival eligibility and blocks marching armies',()=>{const {s,a,target,home}=fixture(42,'builder');assert.equal(assaultQuote(s,a,target).reason,'');a.destination=home;assert.match(assaultQuote(s,a,target).reason,/march/);a.destination=null;beginAssault(s,'builder',a.id,target);validate(s);assert.equal(s.encounters.pending.attacker,'builder');});
test('local negotiated surrender uses existing goodwill and strength rules',()=>{let {s,a,target}=fixture();assert.match(surrenderQuote(s,a,target).reason,/goodwill/);s.council.influence[target].player.score=4;assert.equal(surrenderQuote(s,a,target).reason,'');s=go(s,{type:'demand-surrender',army:a.id,target});assert.equal(s.region.ownership.owners[target],'player');assert.equal(s.encounters.history[0].reason,'negotiated surrender');validate(s);});
