const CACHE_NAME = "pet-estef-v1"
const urlsToCache = [
  "/",
  "/auth",
  "/dashboard",
  "/pets",
  "/agenda",
  "/agendamentos",
  "/historico",
  "/perfil",
  "/images/pet-estef-logo.jpg",
  "/manifest.json",
]

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)))
})

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response
      }
      return fetch(event.request)
    }),
  )
})
