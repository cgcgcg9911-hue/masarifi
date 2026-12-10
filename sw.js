const V='masarifi-v1';
const FILES=['./','index.html','tailwind.js','icons.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','favicon-32.png'];
const FONT=['fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('masarifi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const mine=u.origin===location.origin&&u.pathname.startsWith(new URL('./',self.location).pathname);if(e.request.method!=='GET'||(!mine&&!FONT.includes(u.hostname)))return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>{const n=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}).catch(()=>m);return m||n})))});
