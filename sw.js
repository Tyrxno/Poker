// Offline copy: always try the network first, so updates arrive; use the saved copy when there is no connection.
const C='poker-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('poker-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const page=e.request.mode==='navigate',key=page?self.registration.scope:e.request,saved=()=>caches.match(key,{ignoreSearch:true});
 const net=fetch(e.request,page?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(key,c)))}return r});
 const slow=new Promise(ok=>setTimeout(ok,4000)).then(saved).then(r=>r||net);
 e.respondWith(Promise.race([net.catch(()=>saved().then(r=>r||Response.error())),slow]))});
