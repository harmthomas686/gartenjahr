// Offline-Zwischenspeicher: App-Dateien aus dem Cache, Wetter immer frisch aus dem Netz.
const C="gartenjahr-v1";
const DATEIEN=["./","index.html","daten.js","pflegekalender.html","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(!r.ok)return r;const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)));
});
