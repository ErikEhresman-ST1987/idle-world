import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {VERSION} from '../definitions.js';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('release, cache, launch and visible version sources agree',()=>{
 assert.equal(JSON.parse(read('../release.json')).version,VERSION);
 assert.ok(read('../sw.js').includes("VERSION='"+VERSION+"'"));
 assert.ok(read('../../../index.html').includes('games/crown-and-county/?v='+VERSION+"'"));
 const html=read('../index.html');
 assert.equal((html.match(/data-game-version/g)||[]).length,2);
 assert.ok(!/P\d{2}[a-z]?(?:\.\d+)?/.test(html));
 assert.ok(read('../army-app.js').includes("querySelectorAll('[data-game-version]')"));
});
