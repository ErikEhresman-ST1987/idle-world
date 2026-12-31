import test from 'node:test';
import assert from 'node:assert/strict';
import {counties,borders,activeHomes} from '../r05a-geography/geography.js';
import {strategicMap} from '../r05a-geography/ux04-map.js';
import {cartography} from './cartography.js';
import {readFileSync} from 'node:fs';
const names={player:'Crown',builder:'Builder',merchant:'Merchant',northern:'Northern',eastern:'Eastern',southern:'Southern'};
const rows=counties.map(c=>[c.id,c.id,names[Object.keys(activeHomes).find(h=>activeHomes[h]===c.id)]||'Independent',c.specialty,c.polygon,...c.center]);
const forts={briarford:2,highmere:1,eastwatch:1};
const development=Object.fromEntries(Object.values(activeHomes).map(id=>[id,{capital:true,cottages:2,fields:2,barn:1,granary:1}]));
const background='<image data-terrain-art href="terrain.webp" width="1200" height="800"/>';
const a=()=>strategicMap(rows,'briarford',forts,[],null,development);
const b=()=>cartography(rows,'briarford',forts,development);
const c=()=>cartography(rows,'briarford',forts,development,background);
const values=(s,key)=>[...s.matchAll(new RegExp(key+'="([^"]+)"','g'))].map(m=>m[1]).sort();
test('all views preserve 24 interactive counties and 39 authoritative roads',()=>{
 for(const render of [a,b,c]){const s=render();assert.deepEqual(values(s,'data-county'),counties.map(x=>x.id).sort());assert.deepEqual(values(s,'data-road'),borders.map(x=>x.join(':')).sort());assert.equal(values(s,'aria-pressed').filter(x=>x==='true').length,1);}
});
test('B and C change only the terrain layer, not SVG overlays',()=>{
 const native=b(),hybrid=c();assert.equal(native.slice(native.indexOf('<defs>\n<linearGradient id="p01-masonry"')),hybrid.slice(background.length));assert.ok(hybrid.startsWith(background));
});
test('development icons, capitals and fortifications are present only for developed fixtures',()=>{
 for(const render of [b,c]){const s=render();assert.equal(values(s,'data-capital').length,6);assert.equal((s.match(/href="#p01-barn"/g)||[]).length,6);assert.equal((s.match(/href="#p01-granary"/g)||[]).length,6);assert.equal((s.match(/href="#p01-keep"/g)||[]).length,1);}
 const empty=cartography(rows,'sunridge');assert.equal(values(empty,'data-capital').length,0);assert.equal((empty.match(/href="#p01-keep"/g)||[]).length,0);assert.match(empty,/data-county="sunridge"[^>]*aria-pressed="true"/);
});
test('artwork is a real bounded WebP asset; C is enabled and no storage APIs are used',()=>{
 const img=readFileSync(new URL('./terrain.webp',import.meta.url));assert.equal(img.toString('ascii',0,4),'RIFF');assert.equal(img.toString('ascii',8,12),'WEBP');assert.ok(img.length<500000);
 const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');assert.match(html,/data-mode="C" aria-pressed="false"/);assert.doesNotMatch(html,/localStorage|sessionStorage|indexedDB|serviceWorker|caches\./);assert.match(html,/preload.onerror/);
});
