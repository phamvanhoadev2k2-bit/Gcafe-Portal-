// Mỗi lần cập nhật hệ thống, tăng số phiên bản bên dưới
const V='gcafe-v3',F=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "favicon-48.png", "icon-192.png", "icon-512.png", "maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gcafe-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true}),net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});if(hit){net.catch(()=>{});return hit}return net.catch(()=>c.match('index.html'))}))});
