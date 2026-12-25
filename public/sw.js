// Невеликий офлайн-кеш. Запити до /api завжди йдуть у мережу.
const CACHE = "espanol-ferrol-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const page = await fetch("./", { cache: "reload" });
      await cache.put("./", page.clone());
      // Імена файлів збірки беремо із самої сторінки, а шрифти зі стилів.
      const files = [...(await page.text()).matchAll(/(?:src|href)="([^"]*assets\/[^"]+)"/g)].map((m) => new URL(m[1], self.registration.scope).href);
      await cache.addAll(files);
      for (const css of files.filter((f) => f.endsWith(".css"))) {
        const text = await (await cache.match(css)).text();
        await cache.addAll([...text.matchAll(/url\(["']?([^"')]+\.woff2)/g)].map((m) => new URL(m[1], css).href));
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;

  // Сторінка: спершу мережа, щоб оновлення приходили одразу.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (r) => {
          if (r.ok) await (await caches.open(CACHE)).put("./", r.clone());
          return r;
        })
        .catch(() => caches.match("./")),
    );
    return;
  }

  // Файли збірки мають унікальні імена, тож кеш для них надійний.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ??
        fetch(request).then(async (r) => {
          if (r.ok) await (await caches.open(CACHE)).put(request, r.clone());
          return r;
        }),
    ),
  );
});
