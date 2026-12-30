import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {VERSION} from '../definitions.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('release versions and cache keys agree',()=>{
 assert.equal(JSON.parse(read('release.json')).version,VERSION);
 assert.ok(read('sw.js').includes("VERSION='"+VERSION+"'"));
 for(const p of ['index.html','county-practice.html','tactical.html','sw.js','tactical-ui.js','tactical-ai.js','tactical-presentation.js','tactical-training.js','tactical-storage.js','tactical-results.js']){
  for(const m of read(p).matchAll(/\?v=([\w-]+)/g))assert.equal(m[1],VERSION,p);
 }
 for(const p of ['index.html','county-practice.html','tactical.html'])assert.ok(read(p).includes('class="version">'+VERSION+'<'));
});

test('production and practice runtime dependency graph is cached',()=>{
 const assets=new Set(read('sw.js').match(/const assets=\[(.*?)\];/s)[1].match(/'[^']+'/g).map(x=>x.slice(1,-1)));
 assert.match(read('index.html'),/src="production-app.js"/);
 assert.match(read('regional.html'),/src="production-recovery.js"/);
 const seen=new Set();
 function visit(key){if(seen.has(key))return;seen.add(key);assert.ok(assets.has(key),'missing '+key);
 const file=key.split('?')[0],source=read(file);
 if(file.endsWith('.js'))for(const m of source.matchAll(/from ['"]\.\/([^'"]+)['"]/g))visit(m[1]);
 if(file.endsWith('.html'))for(const m of source.matchAll(/(?:src|href)="([^"]+\.(?:js|css|svg|png|webmanifest)(?:\?v=[\w-]+)?)"/g))visit(m[1]);
 }
 for(const key of ['index.html','regional.html','county-practice.html','tactical.html'])visit(key);
});
