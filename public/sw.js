// Kill-switch for the old Gatsby service worker.
// Deregisters itself and clears all caches so visitors always get fresh content.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', async () => {
  await Promise.all([
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))),
    self.clients.claim(),
  ]);
  await self.registration.unregister();
});
