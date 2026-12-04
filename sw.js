// Ao mudar qualquer arquivo do site, aumente a versão abaixo
// para que o aplicativo instalado baixe a atualização.
const VERSAO = "vita-orationis-v58";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./css/estilo.css",
  "./js/oracoes.js",
  "./js/intencoes.js",
  "./js/pronuncia.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(chaves =>
      Promise.all(chaves.filter(k => k !== VERSAO).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Rede primeiro (para pegar atualizações); se estiver offline, usa o cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request.mode === "navigate"
      ? new Request(e.request.url, { cache: "no-cache", credentials: "same-origin" })
      : new Request(e.request, { cache: "no-cache" }))
      .then(r => {
        const copia = r.clone();
        caches.open(VERSAO).then(c => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
