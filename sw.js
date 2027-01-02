const build = "c6d723ae9add8456";
const prefix = "slovki-shell-",
  cacheName = prefix + build;
const assets = [["./Manrope-OFL.txt","sha256-WBcuDA+sLNqKN7NIFku1XkSw5pBR5VfpKx0/aRAUH3s="],["./Manrope-Variable.ttf","sha256-OuEcSdsEVaPMM+N9OA8g/bjH+LQdwHYlwXfj2HqdauY="],["./NOTICES.txt","sha256-RfvqzBBqCMAKxh/Gy76SrlTMbZzIxvouXkmOY1p9WZ4="],["./Oswald-OFL.txt","sha256-D9cxqQS3KaTgLq9ejr0GeD7dmr5ADoiCdgFgIwZ1tlI="],["./Oswald-Variable.ttf","sha256-WzjCRuJVoS9XEtZA1WvM7QRyRm/GiYPS0EEOwEV8KBc="],["./SOURCES.txt","sha256-wtoONCoKHl4w48ow+2CzUmruQ+cLr/lCatJCFs3LBL4="],["./app.webmanifest","sha256-cOSqMa9YmZjSPl5UjZY5ZpF+TO0eifNfTTozSkv8WIQ="],["./assets/index-CHDv6k70.css","sha256-Feig+j/UvLZArH2Uuh4dDEayd8SDSj1mOwnfTmxsg+0="],["./assets/index-Lh0NAMe8.js","sha256-Zu8de5FvD0NlHvgCJ8BQpSZ6TuBDqPbT77WtfdNjYCg="],["./assets/reading-BSQ07Cs3.bin","sha256-z50NtdmwCkB7IQgKY6/LyjFiBySLHRdo71aZXqbmRf0="],["./assets/words-C-EB9gDu.bin","sha256-XCmTRvIjCezRvha0Ip/DW4xhqjFxavqO6RpGHJ3TtXk="],["./capture-v1.js","sha256-VGIDKPFt65zZx1OGX8ZRRuxByiC05PDEIbb2+CKaJKI="],["./icon-180.png","sha256-nMNsv++xBhODaS5zH2/rNio6SPn0LXx96zEzB7LK+qI="],["./icon-192.png","sha256-PiDWHAJUnuUNi+LX/jIrSIvLwhQg+sr5Ds8o8Yslb9s="],["./icon-512.png","sha256-e7MOOANDja0F4nTr750uVd3uiFZAa8f0woO9GI8y7nM="],["./index.html","sha256-Kj3r1dJ40VBMxday3tOh6ti460giaXSnZ/ZeBI8Jifs="],["./logo.svg","sha256-GCEE8kg+aGeoU5ooe3s4+7Eg6HLf46YQjjOIPLtxYqM="],["./mountains.svg","sha256-swCH3C15qlHR/qp3GKvlyjbZ2fhwA/u7q4aZTpF+Zug="],["./practice/grammar.svg","sha256-pX3FTX0Ex6Ye2g9hNiUiYo4HZ8LLOhTjhr400pJmHSs="],["./practice/island.svg","sha256-3z7XoAyal/yeCYmdMBpuY4Jf4KwvJmurUJzXvcXedpA="],["./practice/listen.svg","sha256-PXOlW2m3HYw4uyT03kmH8fEaFbQCCBj1ZJ7eZvMQiX0="],["./practice/mistake.svg","sha256-FhIuMUVVbR+sHHLZn2bmf7FCKCdPBzEZGmcJqFSOURQ="],["./practice/read.svg","sha256-K2BZI7trJjSQ/MP+dzSjbsVLLYNf4x4OKJekHQpUcQs="],["./practice/talk.svg","sha256-1AajG8jZmB7AD7wRGQvPXFikLk/ZmV6Si6yvUxcjbyo="],["./practice/vocab.svg","sha256-UpeErVAzdkauPYinlbVYLJohEauD9nuJr3MUNmpdhx4="],["./practice/voice.svg","sha256-DnvBM0T5h64dwGrSFvR68Q8PO3yCDAWBxQQEieeg/RA="]];
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll(
        assets.map(
          ([url, integrity]) =>
            new Request(url, { cache: "reload", integrity }),
        ),
      );
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("message", (event) => {
  if (event.data === "slovki-build")
    event.source?.postMessage({ type: "slovki-build", build });
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const r = event.request;
  if (
    r.headers.has("X-Slovki-Pack") ||
    r.method !== "GET" ||
    !r.url.startsWith(self.registration.scope)
  )
    return;
  if (r.url.startsWith(self.registration.scope + "voice/")) {
    event.respondWith(
      caches.open("slovki-cori-v1").then(async (cache) => {
        const hit = await cache.match(r, { ignoreVary: true });
        if (hit) return hit;
        const res = await fetch(r);
        if (res.ok && res.status === 200)
          await cache.put(r, res.clone()).catch(() => {});
        return res;
      }),
    );
    return;
  }
  event.respondWith(
    caches
      .open(cacheName)
      .then(
        async (c) =>
          (await c.match(r.mode === "navigate" ? "./index.html" : r, {
            ignoreSearch: true,
            ignoreVary: true,
          })) || fetch(r),
      ),
  );
});
