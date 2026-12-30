// Switch Ports Daily service worker.
// Deliberately minimal: it makes the catalogue installable as a web app and
// passes every request straight to the network, so the page always loads
// exactly as it would without a service worker. No caching on purpose: the
// catalogue page is very large and changes twice a day.
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});
