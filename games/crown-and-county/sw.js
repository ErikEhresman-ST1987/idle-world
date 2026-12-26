const VERSION='R03a',PREFIX='crown-and-county-shell-',CACHE=PREFIX+VERSION,base=new URL('./',self.location.href);
const assets=['index.html','style.css?v=R03a','app.js?v=R03a','definitions.js','economy.js','campaign.js','storage.js','scenes.js','offline.js','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png','release.json','tactical.html','tactical.css?v=R03a','tactical-ui.js?v=R03a','tactical.js?v=R03a','tactical-ai.js?v=R03a','tactical-storage.js?v=R03a'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(assets.map(p=>new Request(new URL(p,base),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('message',e=>{if(e.data?.type==='BUILD_VERSION')e.ports[0]?.postMessage({version:VERSION})});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||u.pathname===new URL('release.json',base).pathname)return;
 if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(new URL(u.pathname.endsWith('/tactical.html')?'tactical.html':'index.html',base))||fetch(e.request)})());return;}
 e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request)})());});
