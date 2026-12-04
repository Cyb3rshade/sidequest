// Ersetzt den Service Worker der alten Adresse und meldet ihn ab. Ohne das würde ein Gerät, das die App unter der alten Adresse
// installiert hatte, weiter die alte, zwischengespeicherte Version zeigen. Caches fasst diese Datei nicht an (sie gehören der App).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll({ type: "window" })).then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {})))).catch(() => {}));
