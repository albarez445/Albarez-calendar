const C="agenda-v7",A=["./","index.html","config.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"],LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(async c=>{for(const u of A){try{await c.add(u)}catch(_){}}try{await c.add(LIB)}catch(_){}}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||(u.origin!==location.origin&&u.hostname!=="cdn.jsdelivr.net"))return;
 e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));
});
