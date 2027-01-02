const REVISION = "a8dc0b0073865a695fa55bda41742211084e901e6134b930a0c40cbce4125c46";
const ASSETS = [["assets/AssetManifest.bin", "sha256-S0EwkeSH9KhCH0bZN41PZ+dVSzrZoSWoPVeMk8pLDoQ="], ["assets/AssetManifest.bin.json", "sha256-cpmqhQNDyyQ2ks37tFXANJ9Cxb5MmCN8lJ3wBndh4cg="], ["assets/FontManifest.json", "sha256-Oij3E9tiaQGnkufU8CdKfDQFCan7IFcmoAxWS4CfTww="], ["assets/NOTICES", "sha256-ujZvnM98tdrbJ4tvA2GQTYV9SrF4HG6IZzG7+xtJZ3o="], ["assets/assets/fonts/DungGeunMo.ttf", "sha256-PxhNlJFJ8ufmqFNZPiUWH7HTttNwjr95znhgB4j96jA="], ["assets/assets/fonts/LanguageMenu-OFL.txt", "sha256-6pBPxDIEavYspvD27u0zf+Y4iDm1Iiu6A+QNvb0D7Pk="], ["assets/assets/fonts/LanguageMenuCjk.otf", "sha256-rSzkpHWFvcWyg6Y/nZ8anMqsJOladxLtLmWcb4DTi6I="], ["assets/assets/fonts/LoreCreation.ttf", "sha256-uR+kR+ceSzgYBsBLbxZVahnWRPUFw7NzfX4KJb/2M6g="], ["assets/assets/fonts/LoreDraconian.ttf", "sha256-uX8gR+15MxbOVnUlEtQoiu+o+BSskBZSJiow9R+xURU="], ["assets/assets/fonts/LoreJapanese.otf", "sha256-p7cJf1CZpPfkZKsrjd54B2u7GUzWOvZITcJTUauuJMg="], ["assets/assets/fonts/LoreKobold.ttf", "sha256-ugjk0PNR5i6jV+zTTbE8cXtNxpSoLNWYGDtvbLKI9/A="], ["assets/assets/fonts/LoreOrc.ttf", "sha256-mSXBORa3DUFprVpk/0ZK3s/t7zG9FJRj/DJGSyD1lSg="], ["assets/assets/fonts/LoreSimplifiedChinese.otf", "sha256-I3+nR/7l0/dMz60MqO0RWVxqNNMb+tUXqTA4U2rZn2A="], ["assets/assets/fonts/LoreTitle.ttf", "sha256-jZio3Hy2aMo3LKJw9sEabS9DMzzD7hldWU8mMZaVQKM="], ["assets/assets/fonts/LoreTraditionalChinese.otf", "sha256-XGShKklUHMK4x7iPrrOWeP4Q0F3o69GNU/5DQY3y+x8="], ["assets/assets/fonts/LoreTroll.ttf", "sha256-BRy6KwoCYTCH1ae5PRS2TYVwylzZPKKGm0WuHa8TTr4="], ["assets/content-packs/base.pack", "sha256-jwxvsHH8Q4pkgzOdv6yvh2SWJt8elVGO180MhtIO+zQ="], ["assets/fonts/MaterialIcons-Regular.otf", "sha256-+kh3DVHZqoDFiB3HoC7c43W7v8CcBKnkg2mHeRDdmTo="], ["assets/fonts/fallback/Roboto-Regular.ttf", "sha256-eehRQEZX2sIQaz0irSVtR4JKmldlRY7bcskQKkWBbZU="], ["assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "sha256-nY0cXsgIm1OWOGvRRdmPEodJFE7WK8zR0RFGS92ln9A="], ["assets/shaders/ink_sparkle.frag", "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY="], ["assets/shaders/stretch_effect.frag", "sha256-q0EvB6W5tQtnqIWyTb4Wkpc4rihjBAfWSQySTK8KMiA="], ["canvaskit/canvaskit.js", "sha256-Rxm1HI4qTiNxw7NShtsDnv33bc90WfuBC/X8yqIu42w="], ["canvaskit/canvaskit.wasm", "sha256-88L/Fk8yQhfr4dhJABEOQlwBlfxj806LWN6EKgR+DBw="], ["canvaskit/chromium/canvaskit.js", "sha256-uDbjCihLp4P/yRzGrb7apU7+ldGBbkJ4G7cjSn8NMWA="], ["canvaskit/chromium/canvaskit.wasm", "sha256-4mnnF6rYSJge0H24VztPeSPM1VfS5pbylE9UH0/z358="], ["canvaskit/skwasm.js", "sha256-AughIOTrzEUX1lks4jw5IzgJN85j0Ax/0IxNt+rTBkM="], ["canvaskit/skwasm.wasm", "sha256-7ujZliMUAEqSk4DPzETM3scxlxBkdSkmX7mr06Bcwqc="], ["canvaskit/skwasm_heavy.js", "sha256-VF5ni+nNuWU5WpwkWT1yz+iPkHWdU7NQnE+LHfA6yxU="], ["canvaskit/skwasm_heavy.wasm", "sha256-fwOLRs8E4CN6gKUGz6tir3GV1IekoAlJyZJ0c3qINzs="], ["canvaskit/webparagraph/canvaskit.js", "sha256-apWXLrIT1BCUGksJJxXKuWCyVy5GypRZr26tfdXKwHM="], ["canvaskit/webparagraph/canvaskit.wasm", "sha256-AfAzfGIKKv4guSV4q17I245btuzN73UdMLrJ0daDmI4="], ["canvaskit/wimp.js", "sha256-eo/ZX8hJOJxRC8sUIzGlqdeJD6D1iBQB27MqUqY70vQ="], ["canvaskit/wimp.wasm", "sha256-/4xoxJMENviw6eGNdejdZDxPDG/CastS3m7XGWsF0RM="], ["favicon.png", "sha256-NhjMD7kzTI2SerCblnoy11labopjXS4/Jf9uQoMVsck="], ["flutter.js", "sha256-0udwjwi0pbKhvNlnHS/5bwfaoP1Y6EfQc9Tk6/+W+Y8="], ["flutter_bootstrap.js", "sha256-lH7UWtLbtHyKHLrN3D/FlrBpVz0G38BTDMvdc7NcGnc="], ["icons/Icon-192.png", "sha256-egM5qrEzOS5TqPG7Mzg9t+FgKwuS0R2SUfo9bE0rag4="], ["icons/Icon-512.png", "sha256-yMA1KgrGVX8wHfTeQ1+5F7ofIE7i0t5+zkWMCJWRfqo="], ["icons/Icon-maskable-192.png", "sha256-egM5qrEzOS5TqPG7Mzg9t+FgKwuS0R2SUfo9bE0rag4="], ["icons/Icon-maskable-512.png", "sha256-yMA1KgrGVX8wHfTeQ1+5F7ofIE7i0t5+zkWMCJWRfqo="], ["index.html", "sha256-vHvbk/p3fpTrFPWyZcoEpwbIxnVj0htMoMXDJKAEG1s="], ["main.dart.js", "sha256-/6fKJVCBi4PxKPpiuTQZ1a0JndQLfJxHDi6iUSQqF1k="], ["manifest.json", "sha256-/WROQRq/ihjwsPA06qnqNqzJrncKKGGPOb6E+tnJtlM="], ["offline-status.js", "sha256-RuiQtpQiMTFInSlZe8Trw46CLG1cuvDLLVpt9bVxIdU="], ["version.json", "sha256-hffIoVKP0oRKEjH/Lm/Ed/CrHEPNzNQSBOwSnpYQr6E="]];
// REVISION and ASSETS are generated from the release build.
const scope = new URL(self.registration.scope);
const prefix = `lore2026-offline:${scope.pathname}:`;
const cacheName = prefix + REVISION;
const assetUrls = new Map(ASSETS.map(([path, integrity]) => [new URL(path, scope).href, integrity]));
const indexUrl = new URL("index.html", scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      // Bound concurrent downloads on mobile connections.
      const entries = [...assetUrls];
      for (let start = 0; start < entries.length; start += 12) {
        const requests = entries.slice(start, start + 12)
          .map(([url, integrity]) => new Request(url, { cache: "reload", integrity }));
        await cache.addAll(requests);
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // The browser keeps updates waiting while the previous version is in use.
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(prefix) && key !== cacheName)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  const key = event.request.mode === "navigate" && url.href === scope.href
    ? indexUrl
    : url.href;
  if (!assetUrls.has(key)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || fetch(event.request);
  })());
});
