// Minimal service worker: makes the site installable. No caching on purpose,
// so the app always loads the newest version from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
