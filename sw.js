const N='gs27-v4',F=['./','index.html','app.js','scenes.js','manifest.webmanifest','icon-192.png','icon-512.png',...['ka1','ka2','vaardig','bronnen','steden','verlichting','china','duitsland','rechtsstaat'].map(n=>`data/${n}.json`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gs27-')&&x!=N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Online: nieuwste versie. Offline: de bewaarde versie.
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
