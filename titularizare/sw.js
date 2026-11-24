// Caiet de titularizare — funcționare offline
const V="caiet-v4";
const FILES=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "lectii/d1.txt", "lectii/d2.txt", "lectii/d3.txt", "lectii/d4.txt", "lectii/d5.txt", "lectii/d6.txt", "lectii/d7.txt", "lectii/d8.txt", "lectii/d9.txt", "lectii/f1.txt", "lectii/f2.txt", "lectii/f3.txt", "lectii/f4.txt", "lectii/r1.txt", "lectii/r2.txt", "lectii/r3.txt", "lectii/r4.txt", "lectii/u1.txt", "lectii/u10.txt", "lectii/u2.txt", "lectii/u3.txt", "lectii/u4.txt", "lectii/u5.txt", "lectii/u6.txt", "lectii/u7.txt", "lectii/u8.txt", "lectii/u9.txt", "date/intrebari-1.json", "date/intrebari-2.json", "date/intrebari-3.json", "date/intrebari-4.json", "date/lucrari-1.json", "date/lucrari-2.json", "date/lucrari-3.json", "date/lucrari-4.json", "date/lucrari-5.json", "date/simulari.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  // servește din cache imediat, actualizează în fundal (conținutul nou apare la următoarea deschidere)
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
