/* sempre tenta a versão nova; sem internet usa a cópia guardada */
const C='40punhos',F=['./','index.html','data.js','mech.js','art.js','items.js','more.js','extra.js','novos.js','xadrez.js','novatos.js','mestria.js','moves.js','neutras.js','nerf.js','balance.js','game.js','coop.js','pwa.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
