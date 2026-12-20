const CACHE = "shell-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => self.clients.claim());
self.addEventListener("fetch", e => {
  // pass-through, hanya agar aplikasi memenuhi syarat installable (PWA)
});
