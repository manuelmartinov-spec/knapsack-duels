// the installable app (11 Dec, #78): the page and its version always fresh from the net when there is one, pictures and sounds kept once they came
const C='kd-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const fresh=r.mode==='navigate'||/\/(index\.html|version\.txt)?$/.test(u.pathname)||u.pathname.endsWith('version.txt');
 if(fresh){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})))});
