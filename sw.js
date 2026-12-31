const prefix='slovki-shell-', cacheName=prefix+'7883ad9005e64809'
const assets=["./Manrope-OFL.txt","./Manrope-Variable.ttf","./Oswald-OFL.txt","./Oswald-Variable.ttf","./app.webmanifest","./assets/index-CC30fFZZ.js","./assets/index-ELgnupNG.css","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./logo.svg","./mountains.svg"]
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(cacheName).then(async c=>await c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true,ignoreVary:true})||fetch(r)))
})
