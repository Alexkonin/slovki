const build = "3f755e943e51900c";
const prefix = "slovki-shell-",
  cacheName = prefix + build;
const assets = [["./Manrope-OFL.txt","sha256-WBcuDA+sLNqKN7NIFku1XkSw5pBR5VfpKx0/aRAUH3s="],["./Manrope-Variable.ttf","sha256-OuEcSdsEVaPMM+N9OA8g/bjH+LQdwHYlwXfj2HqdauY="],["./NOTICES.txt","sha256-RfvqzBBqCMAKxh/Gy76SrlTMbZzIxvouXkmOY1p9WZ4="],["./Oswald-OFL.txt","sha256-D9cxqQS3KaTgLq9ejr0GeD7dmr5ADoiCdgFgIwZ1tlI="],["./Oswald-Variable.ttf","sha256-WzjCRuJVoS9XEtZA1WvM7QRyRm/GiYPS0EEOwEV8KBc="],["./SOURCES.txt","sha256-wtoONCoKHl4w48ow+2CzUmruQ+cLr/lCatJCFs3LBL4="],["./app.webmanifest","sha256-cOSqMa9YmZjSPl5UjZY5ZpF+TO0eifNfTTozSkv8WIQ="],["./assets/grammar-course-CTzf9KyE.bin","sha256-srKegNwa6f1ry8TDw5KcuYDyHtJyP687bqqeQFARu4Q="],["./assets/index-BcwLOPdO.js","sha256-ilcPDrKxw6CG0XFqhuU/szjVS1eZQBigNkW1m8nX8aQ="],["./assets/index-Dm5DrDD7.css","sha256-b3wuiS0HzmcJd21yVB0BLZjGm25IFT7uFQndmKcyx9A="],["./assets/reading-BSQ07Cs3.bin","sha256-z50NtdmwCkB7IQgKY6/LyjFiBySLHRdo71aZXqbmRf0="],["./assets/words-C-EB9gDu.bin","sha256-XCmTRvIjCezRvha0Ip/DW4xhqjFxavqO6RpGHJ3TtXk="],["./capture-v1.js","sha256-VGIDKPFt65zZx1OGX8ZRRuxByiC05PDEIbb2+CKaJKI="],["./icon-180.png","sha256-nMNsv++xBhODaS5zH2/rNio6SPn0LXx96zEzB7LK+qI="],["./icon-192.png","sha256-PiDWHAJUnuUNi+LX/jIrSIvLwhQg+sr5Ds8o8Yslb9s="],["./icon-512.png","sha256-e7MOOANDja0F4nTr750uVd3uiFZAa8f0woO9GI8y7nM="],["./index.html","sha256-493ijCU+iUtEcex+h3e39ceYM3oaOENGNKh3o1mXkK4="],["./logo.svg","sha256-GCEE8kg+aGeoU5ooe3s4+7Eg6HLf46YQjjOIPLtxYqM="],["./mountains.svg","sha256-swCH3C15qlHR/qp3GKvlyjbZ2fhwA/u7q4aZTpF+Zug="],["./practice/grammar.svg","sha256-pX3FTX0Ex6Ye2g9hNiUiYo4HZ8LLOhTjhr400pJmHSs="],["./practice/island.svg","sha256-3z7XoAyal/yeCYmdMBpuY4Jf4KwvJmurUJzXvcXedpA="],["./practice/listen.svg","sha256-PXOlW2m3HYw4uyT03kmH8fEaFbQCCBj1ZJ7eZvMQiX0="],["./practice/mistake.svg","sha256-FhIuMUVVbR+sHHLZn2bmf7FCKCdPBzEZGmcJqFSOURQ="],["./practice/read.svg","sha256-K2BZI7trJjSQ/MP+dzSjbsVLLYNf4x4OKJekHQpUcQs="],["./practice/talk.svg","sha256-1AajG8jZmB7AD7wRGQvPXFikLk/ZmV6Si6yvUxcjbyo="],["./practice/topics/art.svg","sha256-TFis+95S5qLKVBlV/8V5/3a+laXczjMfRi9vZ6y6zZY="],["./practice/topics/cinema.svg","sha256-D7m9TVLqd5XiUZG7xlIeFQJ2IQ/1laP1fq0wNOLP7ZI="],["./practice/topics/everyday.svg","sha256-1sr9tUMQYLzXpNzyl9Kjojn+C7JYHuRlDL7ZMuqOO4Q="],["./practice/topics/food.svg","sha256-JqwSRJ/6XtOsGZor9tJ59/obZ/fvnPuFPVw2f2inma0="],["./practice/topics/history.svg","sha256-QH3MgTT8RcNg4/4oIO+8jLwsLvT83yQUy9kDPW00QoM="],["./practice/topics/mind.svg","sha256-XL8cz/SR3qNXxIQne404hZVC0BdA/v52gdWeLYxw5ZM="],["./practice/topics/money.svg","sha256-wJZqlVCMKH8mqkglFEb5Lzkm8KiFNmKnxhbC0MUwzrM="],["./practice/topics/music.svg","sha256-AATw9scq4dazwlP7hS1+tmEdhxeI4cBLYjFfddigsJA="],["./practice/topics/nature.svg","sha256-Rzqwr41TqiKugPl5UUApcMb3pj7SJwzApNbe4mL0Xr0="],["./practice/topics/science.svg","sha256-+jOMj3pITR8VZm9gGC4BqPaE8+KHXHJg1KNMwPXli6s="],["./practice/topics/space.svg","sha256-zRXUwcBVZItqGdoSBgbs4qLsLEJJL4a7HXcoBbUc1s0="],["./practice/topics/sport.svg","sha256-CpHc3DMB2UOA+Cm6aku0293CP6H9GZd185iwfb/fRm0="],["./practice/topics/tech.svg","sha256-BKTXju6/39ohyOu+SVIUZD1xcLmY/y6tgZW+o0j2F9I="],["./practice/topics/work.svg","sha256-Ar+WeoRtSoJVs96hfJvK/HWOLpnHqpZGb1sog/2yrnY="],["./practice/vocab.svg","sha256-UpeErVAzdkauPYinlbVYLJohEauD9nuJr3MUNmpdhx4="],["./practice/voice.svg","sha256-DnvBM0T5h64dwGrSFvR68Q8PO3yCDAWBxQQEieeg/RA="]];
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
