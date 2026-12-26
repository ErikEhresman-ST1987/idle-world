import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {VERSION} from '../definitions.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('release versions and cache keys agree',()=>{
 assert.equal(JSON.parse(read('release.json')).version,VERSION);
 assert.ok(read('sw.js').includes("VERSION='"+VERSION+"'"));
 for(const p of ['index.html','tactical.html','sw.js','tactical-ui.js','tactical-ai.js','tactical-presentation.js','tactical-training.js','tactical-storage.js','tactical-results.js']){
  for(const m of read(p).matchAll(/\?v=([\w-]+)/g))assert.equal(m[1],VERSION,p);
 }
 for(const p of ['index.html','tactical.html'])assert.ok(read(p).includes('class="version">'+VERSION+'<'));
});
