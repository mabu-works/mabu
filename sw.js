// まぶ個人サイト Service Worker: 同一オリジンGETをキャッシュ
const CACHE_NAME = "mabu-static-v1";
const CORE_ASSETS = ["./","./index.html","./style.css","./common.js","./services.js","./news-core.js","./app.js","./manifest.webmanifest","./news.json","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",(e)=>{e.waitUntil(caches.open(CACHE_NAME).then((c)=>c.addAll(CORE_ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",(e)=>{e.waitUntil(caches.keys().then((ks)=>Promise.all(ks.filter((k)=>k!==CACHE_NAME).map((k)=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",(e)=>{
  const r=e.request; if(r.method!=="GET")return;
  const url=new URL(r.url); if(url.origin!==self.location.origin)return;
  if(url.pathname.endsWith("/news.json")){e.respondWith(fetch(r).then((res)=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE_NAME).then((c)=>c.put(r,cp));}return res;}).catch(()=>caches.match(r)));return;}
  e.respondWith(caches.match(r).then((cached)=>{const net=fetch(r).then((res)=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE_NAME).then((c)=>c.put(r,cp));}return res;}).catch(()=>cached);return cached||net;}));
});
