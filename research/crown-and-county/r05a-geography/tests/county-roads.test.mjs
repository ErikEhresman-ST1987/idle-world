import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {borders,geography} from '../geography.js';
import {COUNTIES,neighbors} from '../regional-ownership.js';
import {countyOverview,countyRoadSummary} from '../army-panel.js';
import {fresh} from '../army-campaign.js';

const name=id=>id[0].toUpperCase()+id.slice(1);
test('county road summary renders exactly the direct road neighbors for all 24 counties',()=>{
 for(const id of COUNTIES){
  const expected=borders.filter(edge=>edge.includes(id)).map(edge=>name(edge.find(n=>n!==id))).sort();
  assert.deepEqual(neighbors(id).map(name).sort(),expected);
  const html=countyRoadSummary(id);
  assert.equal(html,'<p class="county-roads"><strong>Road connections: '+expected.length+'</strong> · '+expected.join(', ')+'</p>');
  assert.equal(new Set(expected).size,expected.length);
  assert.ok(!expected.includes(name(id)));
 }
});
test('county information panel reflects different selections, ownership and specialties without changing campaign state',()=>{
 const s=fresh(42,'e03b-disposable-fixture'),before=structuredClone(s);
 for(const id of ['briarford','highmere','ironfell','northhaven','sunridge']){
  const html=countyOverview(s,id);
  assert.ok(html.startsWith('<h2>'+name(id)+'</h2>'));
  assert.ok(html.includes(geography[id].specialty));
  const owner=s.region.ownership.owners[id];
  assert.ok(html.includes(owner?name(owner)+' house':'Independent stewardship'));
  assert.ok(html.includes(countyRoadSummary(id)));
  assert.ok(html.includes('Population <b>120</b>'));
  assert.equal((html.match(/class="county-roads"/g)||[]).length,1);
  assert.ok(!/data-action=|<button|<input/.test(html),'summary is read-only');
 }
 assert.notEqual(countyRoadSummary('briarford'),countyRoadSummary('ironfell'));
 assert.deepEqual(s,before);
});
test('shared selected-county overview is wired into Kingdom and County inspection panels',()=>{
 const app=readFileSync(new URL('../army-app.js',import.meta.url),'utf8');
 assert.match(app,/const overview=countyOverview\(session,selected\);/);
 assert.match(app,/overview\+commandPanel\(session,selected,btn,null\)/);
 assert.match(app,/if\(activity==='County'\)\$\('panel'\)\.innerHTML=overview\+/);
});
