const CACHE='gold-and-fortune-shell-G01',ROOT=new URL('./',self.location.href).href,ASSETS=['index.html','style.css?v=G01','game.js?v=G01','state.js?v=G01','scenes.js?v=G01','manifest.webmanifest','icon.svg'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate')return await c.match(ROOT+'index.html')||fetch(r);return await c.match(r)||fetch(r)})())});
