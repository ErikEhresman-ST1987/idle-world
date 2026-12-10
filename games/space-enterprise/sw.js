// Adapted from Module Library offline-app-shell and versioned-offline-build.
const BUILD="ER02",PREFIX='space-enterprise-shell-',CACHE=PREFIX+BUILD,SCOPE="/idle-world/games/space-enterprise/",ASSETS=["/idle-world/games/space-enterprise/legacy.js?v=ER02","/idle-world/games/space-enterprise/index.html","/idle-world/games/space-enterprise/manifest.webmanifest","/idle-world/games/space-enterprise/icon.svg","/idle-world/games/space-enterprise/game.js?v=ER02","/idle-world/games/space-enterprise/economy.js?v=ER02","/idle-world/games/space-enterprise/contracts.js?v=ER02","/idle-world/games/space-enterprise/exploration.js?v=ER02","/idle-world/games/space-enterprise/personnel.js?v=ER02","/idle-world/games/space-enterprise/save.js?v=ER02","/idle-world/games/space-enterprise/format.js?v=ER02","/idle-world/games/space-enterprise/style.css?v=ER02","/idle-world/games/space-enterprise/offline-registration.js?v=ER02"];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{if(event.data?.type==='BUILD_VERSION')event.ports[0]?.postMessage({build:BUILD})});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(SCOPE)||u.pathname===SCOPE+'release.json')return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);
 if(r.mode==='navigate'){if(u.searchParams.get('release')===BUILD){try{const res=await fetch(r,{cache:'no-store'});if(res.ok){const html=await res.clone().text();if(html.includes('game.js?v='+BUILD))return res}}catch{}}return await c.match(SCOPE+'index.html')||fetch(r)}
 const hit=await c.match(r);if(hit)return hit;
 for(const name of await caches.keys()){if(name===CACHE||!name.startsWith(PREFIX))continue;const old=await (await caches.open(name)).match(r);if(old)return old}
 return fetch(r)})())});
