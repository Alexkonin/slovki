const prefix='slovki-shell-', cacheName=prefix+'12fd27587a6b9af4'
const assets=["./Manrope-OFL.txt","./Manrope-Variable.ttf","./NOTICES.txt","./Oswald-OFL.txt","./Oswald-Variable.ttf","./SOURCES.txt","./app.webmanifest","./assets/index-B89R6TBJ.js","./assets/index-De4xX3X4.css","./assets/reading-BSQ07Cs3.bin","./assets/words-Bqo0XPtg.bin","./capture-v1.js","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./logo.svg","./mountains.svg"]
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.headers.has('X-Slovki-Pack')||r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 if(r.url.startsWith(self.registration.scope+'voice/')){
   event.respondWith(caches.open('slovki-cori-v1').then(async cache=>{
      const hit=await cache.match(r,{ignoreVary:true})
      if(hit)return hit
      const res=await fetch(r)
      if(res.ok&&res.status===200)await cache.put(r,res.clone()).catch(()=>{})
      return res
   }))
   return
 }
 event.respondWith(caches.open(cacheName).then(async c=>await c.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true,ignoreVary:true})||fetch(r)))
})
