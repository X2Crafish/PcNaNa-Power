const V='pcwatt-3',F=['./','index.html','app.js','parts-lib.js','price-lib.js','parts.json','classic.json','prices.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return;
const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x});
if(r.mode==='navigate')return e.respondWith(net().catch(()=>caches.match('./')));
if(u.pathname.endsWith('.json'))return e.respondWith(net().catch(()=>caches.match(r).then(h=>h||Response.error())));
e.respondWith(caches.match(r).then(h=>h||net()))});
