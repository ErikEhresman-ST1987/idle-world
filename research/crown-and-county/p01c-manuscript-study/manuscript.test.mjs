import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {counties,borders,geography,activeHomes} from '../r05a-geography/geography.js';
import {cartography} from '../p01b-visual-study/cartography.js';
import {manuscript,roadGeometry} from './manuscript.js';
const names={player:'Crown',builder:'Builder',merchant:'Merchant',northern:'Northern',eastern:'Eastern',southern:'Southern'};
const rows=counties.map(c=>[c.id,c.id,names[Object.keys(activeHomes).find(h=>activeHomes[h]===c.id)]||'Independent',c.specialty,c.polygon,...c.center]);
const forts={briarford:2,highmere:1,eastwatch:1};
const dev=Object.fromEntries(Object.values(activeHomes).map(id=>[id,{capital:true,cottages:2,fields:2,barn:1,granary:1}]));
const map=()=>manuscript(rows,'briarford',forts,dev);
const vals=(s,key)=>[...s.matchAll(new RegExp(key+'="([^"]+)"','g'))].map(m=>m[1]).sort();
test('B and manuscript render exactly the shared 24 counties and 39 roads',()=>{
 for(const s of [cartography(rows,'briarford',forts,dev),map()]){
 assert.deepEqual(vals(s,'data-county'),counties.map(c=>c.id).sort());assert.deepEqual(vals(s,'data-road'),borders.map(p=>p.join(':')).sort());assert.equal(vals(s,'aria-pressed').filter(x=>x==='true').length,1);}
});
test('every curved road starts and ends at its authoritative county centers',()=>{
 for(const [a,b] of borders){const d=roadGeometry(a,b);assert.ok(d.startsWith('M'+geography[a].center.join(' ')+' C'));assert.ok(d.endsWith(' '+geography[b].center.join(' ')));assert.ok(!d.includes('NaN'));}
});
test('settlement and economic development is derived from supplied state',()=>{
 const s=map();assert.equal(vals(s,'data-settlement').length,24);assert.equal(vals(s,'data-specialty').length,24);assert.equal(vals(s,'data-capital').length,6);assert.equal(vals(s,'data-crest').length,6);assert.equal(vals(s,'data-fort').filter(x=>x==='2').length,1);assert.equal(vals(s,'data-fort').filter(x=>x==='1').length,2);assert.equal((s.match(/href="#ms-barn"/g)||[]).length,6);assert.equal((s.match(/href="#ms-granary"/g)||[]).length,6);
 const empty=manuscript(rows,'sunridge');assert.equal(vals(empty,'data-fort').filter(x=>x==='0').length,24);assert.equal(vals(empty,'data-capital').length,0);assert.equal((empty.match(/href="#ms-barn"/g)||[]).length,0);assert.match(empty,/data-county="sunridge"[^>]*aria-pressed="true"/);
});
test('asset references resolve, deterministic vector-only rendering, finite byte budget',()=>{
 const s=map(),defs=new Set(vals(s,'id'));for(const href of vals(s,'href'))assert.ok(href.startsWith('#')&&defs.has(href.slice(1)),href);
 assert.equal(s,map());assert.doesNotMatch(s,/<image|https?:\/\//);assert.ok(Buffer.byteLength(s)<100000);
});
test('study defaults to manuscript and contains no campaign storage or service worker',()=>{
 const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');assert.match(html,/let mode='M'/);assert.doesNotMatch(html,/localStorage|sessionStorage|indexedDB|serviceWorker|caches\./);assert.match(html,/data-mode="B"/);assert.match(html,/data-mode="M"/);
});
