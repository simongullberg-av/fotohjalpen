const CACHE_NAME = "fotohjalpen-beta-app-c98e4dbb1d02";
const IMAGE_CACHE_NAME = "fotohjalpen-beta-images-v1";
const APP_CACHE_PREFIX = "fotohjalpen-beta-app-";
const LEGACY_CACHE_PREFIX = "fotohjalpen-beta-legacy-";
const CRITICAL_URLS = ["./assets/dist-Y0rigYas.js","./assets/index-B5K27GmF.js","./assets/index-CHRI15l7.css","../fotohjalpen-icon-180.png","../fotohjalpen-icon-192.png","../fotohjalpen-icon-512.png","../fotohjalpen-icon-maskable-512.png","./index.html","./manifest.webmanifest"];
const IMAGE_URLS = ["../pose-art/009f5bc3854043e7bf8d.webp","../pose-art/0567fbc5bdcabb38e275.webp","../pose-art/06c6ad669716a0f9eac6.webp","../pose-art/07b46c029f1508c49018.webp","../pose-art/0842fc9214f718e39191.webp","../pose-art/092424608a5b3165bd05.webp","../pose-art/0d81481ee71dae2d6d4c.webp","../pose-art/14fb875652771547e282.webp","../pose-art/1585810522b632854d64.webp","../pose-art/17e53c2c0218b0018f89.webp","../pose-art/1ed409a66999fed770ee.webp","../pose-art/1f60434daf82853457cb.webp","../pose-art/273baf615f2289da1719.webp","../pose-art/2776269044e15d5d44a9.webp","../pose-art/284173a08bbda47bfd26.webp","../pose-art/28a57fc37298a341e18e.webp","../pose-art/290a98e59f680b49f11a.webp","../pose-art/2f1fe3807deee9b621c7.webp","../pose-art/311a8bbb4eef5a27cacb.webp","../pose-art/31404c795610e67e92cd.webp","../pose-art/3796c90aea6467e53840.webp","../pose-art/3b75c6b57feac8639dcd.webp","../pose-art/3c53517fb03aa30a4f7b.webp","../pose-art/3d22442bdf998d21d107.webp","../pose-art/3faf3fba0d60cccaff49.webp","../pose-art/40dd43fd478982e4942a.webp","../pose-art/44ae3b0edfb9aabc0158.webp","../pose-art/4709abbd22cf6a8aaee3.webp","../pose-art/4753fe3f9ed5eba52380.webp","../pose-art/49b24e9136d32b04df2e.webp","../pose-art/506425ff1a0c521aa55e.webp","../pose-art/513b087540f8a06932b3.webp","../pose-art/55282fee4bd1fa2648f2.webp","../pose-art/5617f7bdd5ac6e500156.webp","../pose-art/561d5ae9559f8c4697e0.webp","../pose-art/5a29e75a29ce64f015f5.webp","../pose-art/5a337460bee6b79dc82e.webp","../pose-art/5a92a8fc04f1b4fd909a.webp","../pose-art/5f290be8c3a9a8d27249.webp","../pose-art/61802f5e1dc62efdec82.webp","../pose-art/621af0a8ac84acb04afb.webp","../pose-art/635be204823010e85c3d.webp","../pose-art/6bd4521c45d81bbd755c.webp","../pose-art/6bfb61e57fdb211243fd.webp","../pose-art/6d55503e2ffa55f2dea0.webp","../pose-art/7bb43b12c5a795dd4c4e.webp","../pose-art/7d024c9a070ebba9f982.webp","../pose-art/7f4378d504303d2f348c.webp","../pose-art/8535165277e4d7a8318f.webp","../pose-art/8b26ce225afbcaff2fdb.webp","../pose-art/917aa3cc902eaaef2773.webp","../pose-art/92d7077c155280d066e0.webp","../pose-art/934209b778a59493cbec.webp","../pose-art/9582732b766c2b2f0f9c.webp","../pose-art/96bbdf8e604228d27b5c.webp","../pose-art/993bb29b946c85304c51.webp","../pose-art/9957cb7c33b1427cf0a8.webp","../pose-art/9a4254ea07108d2e934c.webp","../pose-art/9d7d245618dcc3e5715e.webp","../pose-art/9f2aa2b47238c8973daf.webp","../pose-art/a14285ec4d2bd5f336f4.webp","../pose-art/a51b0c7f87410577d819.webp","../pose-art/a6552c50b3b60b4d8bd3.webp","../pose-art/a9a623dd6a455e2ed13f.webp","../pose-art/a9c003e38c79c46f2aee.webp","../pose-art/b3fa28696e86aefb11c0.webp","../pose-art/barn-pose-01-v28.webp","../pose-art/barn-pose-04-v28.webp","../pose-art/barn-pose-10-v28.webp","../pose-art/barn-pose-12-v28.webp","../pose-art/barn-pose-13-v28.webp","../pose-art/barn-pose-14-v28.webp","../pose-art/barn-pose-15-v28.webp","../pose-art/barn-pose-16-v28.webp","../pose-art/barn-pose-17-v28.webp","../pose-art/barn-pose-18-v28.webp","../pose-art/barn-pose-21-v28.webp","../pose-art/barn-pose-22-v28.webp","../pose-art/barn-pose-23-v28.webp","../pose-art/barn-pose-24-v28.webp","../pose-art/barn-pose-25-v28.webp","../pose-art/barn-pose-27-v28.webp","../pose-art/barn-pose-30-v28.webp","../pose-art/barn-pose-31-v28.webp","../pose-art/barn-pose-32-v28.webp","../pose-art/barn-pose-33-v28.webp","../pose-art/barn-pose-34-v28.webp","../pose-art/barn-pose-36-v28.webp","../pose-art/barn-pose-37-v28.webp","../pose-art/barn-pose-39-v28.webp","../pose-art/barn-pose-40-v28.webp","../pose-art/barn-pose-41-v28.webp","../pose-art/barn-pose-43-v28.webp","../pose-art/barn-pose-44-v28.webp","../pose-art/barn-pose-46-v28.webp","../pose-art/barn-pose-47-v28.webp","../pose-art/barn-pose-49-v28.webp","../pose-art/barn-pose-50-v28.webp","../pose-art/bbd693b44e61ff4f4591.webp","../pose-art/bcef5f1c38b41bd8a93c.webp","../pose-art/bededba648d033c790ee.webp","../pose-art/c11e9f20607b4d86b41c.webp","../pose-art/c4d1c4c28e1a6e1b7832.webp","../pose-art/cbf6dcbe782540ba6211.webp","../pose-art/d00f1a16178f369e0c7d.webp","../pose-art/d15b5b7038e4bcf92639.webp","../pose-art/d23f4ea7003d4eb9fb1c.webp","../pose-art/d7d5a09173000fdf64bf.webp","../pose-art/d8234687807ed0d89ed3.webp","../pose-art/d8c0ddaea0074cd311a3.webp","../pose-art/dcfadf1bb680a6f62203.webp","../pose-art/e43aa34b3aaf4675f5a0.webp","../pose-art/e4d50e4218b4a61b0471.webp","../pose-art/e82ff9c167dfd447520a.webp","../pose-art/e835c63b09f66214e2db.webp","../pose-art/ebe13ff26411a5424823.webp","../pose-art/ed6784bc9783b6d222a2.webp","../pose-art/fad31f843e9bad1a5079.webp","../pose-art/family-pose-01-v29.webp","../pose-art/family-pose-08-v29.webp","../pose-art/family-pose-14-v29.webp","../pose-art/family-pose-16-v29.webp","../pose-art/family-pose-18-v29.webp","../pose-art/family-pose-19-v29.webp","../pose-art/family-pose-20-v29.webp","../pose-art/men-pose-26-v25.webp","../pose-art/men-pose-27-v25.webp","../pose-art/men-pose-28-v25.webp","../pose-art/men-pose-29-v25.webp","../pose-art/men-pose-30-v25.webp","../pose-art/men-pose-31-v25.webp","../pose-art/men-pose-32-v25.webp","../pose-art/men-pose-33-v25.webp","../pose-art/men-pose-34-v25.webp","../pose-art/men-pose-35-v25.webp","../pose-art/men-pose-36-v25.webp","../pose-art/men-pose-37-v25.webp","../pose-art/men-pose-38-v25.webp","../pose-art/men-pose-39-v25.webp","../pose-art/men-pose-40-v29.webp","../pose-art/men-pose-41-v29.webp","../pose-art/men-pose-42-v29.webp","../pose-art/men-pose-44-v29.webp","../pose-art/men-pose-45-v25.webp","../pose-art/men-pose-46-v25.webp","../pose-art/men-pose-47-v25.webp","../pose-art/men-pose-48-v25.webp","../pose-art/men-pose-49-v25.webp","../pose-art/men-pose-50-v25.webp","../pose-art/women-pose-1-v26.webp","../pose-art/women-pose-10-v26.webp","../pose-art/women-pose-12-v26.webp","../pose-art/women-pose-14-v26.webp","../pose-art/women-pose-15-v26.webp","../pose-art/women-pose-16-v29.webp","../pose-art/women-pose-17-v29.webp","../pose-art/women-pose-18-v29.webp","../pose-art/women-pose-19-v26.webp","../pose-art/women-pose-2-v26.webp","../pose-art/women-pose-20-v26.webp","../pose-art/women-pose-21-v29.webp","../pose-art/women-pose-22-v26.webp","../pose-art/women-pose-23-v26.webp","../pose-art/women-pose-25-v29.webp","../pose-art/women-pose-26-v27.webp","../pose-art/women-pose-27-v27.webp","../pose-art/women-pose-28-v27.webp","../pose-art/women-pose-29-v27.webp","../pose-art/women-pose-3-v26.webp","../pose-art/women-pose-30-v29.webp","../pose-art/women-pose-31-v29.webp","../pose-art/women-pose-32-v27.webp","../pose-art/women-pose-33-v27.webp","../pose-art/women-pose-34-v27.webp","../pose-art/women-pose-35-v27.webp","../pose-art/women-pose-36-v29.webp","../pose-art/women-pose-37-v29.webp","../pose-art/women-pose-38-v27.webp","../pose-art/women-pose-39-v27.webp","../pose-art/women-pose-40-v27.webp","../pose-art/women-pose-41-v27.webp","../pose-art/women-pose-42-v27.webp","../pose-art/women-pose-43-v29.webp","../pose-art/women-pose-44-v27.webp","../pose-art/women-pose-46-v27.webp","../pose-art/women-pose-47-v29.webp","../pose-art/women-pose-48-v29.webp","../pose-art/women-pose-49-v29.webp","../pose-art/women-pose-50-v29.webp","../pose-art/women-pose-8-v26.webp","../pose-art/women-pose-9-v26.webp"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const appCache = await caches.open(CACHE_NAME);
    await appCache.addAll(CRITICAL_URLS);

  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
  if (event.data?.type === "COUNT_APP_CLIENTS") {
    event.waitUntil((async () => {
      const scopePath = new URL(self.registration.scope).pathname;
      const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      const count = windows.filter(client => new URL(client.url).pathname.startsWith(scopePath)).length;
      const reply = { type: "APP_CLIENT_COUNT", requestId: event.data.requestId, count };
      if (event.ports?.[0]) event.ports[0].postMessage(reply);
      else event.source?.postMessage(reply);
    })());
  }
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const imageCache = await caches.open(IMAGE_CACHE_NAME);
    const cacheNames = await caches.keys();
    const legacyNames = cacheNames.filter(name =>
      (name.startsWith(LEGACY_CACHE_PREFIX) || name.startsWith(APP_CACHE_PREFIX)) &&
      name !== CACHE_NAME && name !== IMAGE_CACHE_NAME
    );

    for (const name of legacyNames) {
      const oldCache = await caches.open(name);
      for (const request of await oldCache.keys()) {
        if (!new URL(request.url).pathname.includes("/pose-art/")) continue;
        if (await imageCache.match(request)) continue;
        const response = await oldCache.match(request);
        if (response) await imageCache.put(request, response);
      }
      await caches.delete(name);
    }

    const currentImages = new Set(IMAGE_URLS.map(url => new URL(url, self.registration.scope).href));
    for (const request of await imageCache.keys()) {
      if (new URL(request.url).pathname.includes("/pose-art/") && !currentImages.has(request.url)) {
        await imageCache.delete(request);
      }
    }

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes("/pose-art/")) {
    const refresh = (async () => {
      const imageCache = await caches.open(IMAGE_CACHE_NAME);
      const response = await fetch(request);
      if (response.ok) await imageCache.put(request, response.clone());
      return response;
    })();
    event.waitUntil(refresh.then(() => undefined).catch(() => undefined));
    event.respondWith((async () => {
      const imageCache = await caches.open(IMAGE_CACHE_NAME);
      const cached = await imageCache.match(request);
      if (cached) return cached;
      return refresh.catch(() => Response.error());
    })());
    return;
  }

  event.respondWith((async () => {
    const appCache = await caches.open(CACHE_NAME);
    const cached = await appCache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && url.pathname.endsWith("/index.html")) appCache.put(request, response.clone());
      return response;
    } catch (error) {
      if (request.mode === "navigate") return (await appCache.match("./index.html")) || Response.error();
      return Response.error();
    }
  })());
});
