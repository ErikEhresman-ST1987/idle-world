import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync,existsSync} from 'node:fs';
const scope='/idle-world/games/space-enterprise/',origin='https://example.test',build='T03';
const file=p=>new URL('../'+p,import.meta.url);
const source=readFileSync(file('sw.js'),'utf8');
const callbacks={},stores=new Map();
let claimed=false,skipped=false;
const response=body=>({ok:true,clone:()=>response(body),text:async()=>body});
const key=r=>typeof r==='string'?new URL(r,origin).href:r.url;
const cacheFor=()=>{const data=new Map();return {async addAll(reqs){for(const r of reqs){const u=new URL(r.url);const p=u.pathname.slice(scope.length);assert.ok(existsSync(file(p)),p);data.set(r.url,response(readFileSync(file(p),'utf8')))}},match:async r=>data.get(key(r))}};
const caches={open:async name=>{if(!stores.has(name))stores.set(name,cacheFor());return stores.get(name)},keys:async()=>Array.from(stores.keys())};
let networkCalls=0;
const context={URL,Request:class{constructor(url,opts){this.url=key(url);Object.assign(this,opts)}},caches,self:{location:{origin},addEventListener:(name,fn)=>{callbacks[name]=fn},skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}}},fetch:async()=>{networkCalls++;throw Error('offline')}};
vm.runInNewContext(source,context);
let promise;
await (callbacks.install({waitUntil:p=>promise=p}),promise);
assert.ok(skipped);await(callbacks.activate({waitUntil:p=>promise=p}),promise);assert.ok(claimed);
const files=['index.html','manifest.webmanifest','icon.svg','game.js?v=T03','definitions.js?v=T03','adventure.js?v=T03','colony.js?v=T03','economy.js?v=T03','save.js?v=T03','scenes.js?v=T03','style.css?v=T03','offline-registration.js?v=T03'];
let count=2;
async function serve(path,mode='cors'){let p;callbacks.fetch({request:{url:origin+scope+path,method:'GET',mode},respondWith:r=>p=r});return p?await p:undefined}
for(const p of files){assert.ok(await serve(p),'cached '+p);count++}
assert.ok((await (await serve('?release=T03','navigate')).text()).includes('game.js?v=T03'));count++;
assert.equal(networkCalls,1);count++;
assert.equal(await serve('release.json'),undefined);count++;
const imports=new Set();
for(const path of files.filter(x=>x.endsWith('.js?v=T03'))){const s=readFileSync(file(path.split('?')[0]),'utf8');for(const m of s.matchAll(/from '\.\/([^']+)'/g))imports.add(m[1]);}
for(const p of imports){assert.ok(files.includes(p),'module asset '+p);count++}
let reported;callbacks.message({data:{type:'BUILD_VERSION'},ports:[{postMessage:m=>reported=m.build}]});assert.equal(reported,build);count++;
assert.equal(JSON.parse(readFileSync(file('release.json'),'utf8')).build,build);count++;
console.log(count+' offline-shell assertions passed (mock CacheStorage, not device offline test)');
