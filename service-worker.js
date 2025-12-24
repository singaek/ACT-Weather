const CACHE_NAME = 'act-weather-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.10/css/weather-icons.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.10/fonts/weathericons-regular-webfont.woff',
  'https://cdnjs.cloudflare.com/ajax/libs/weather-icons/2.0.10/fonts/weathericons-regular-webfont.woff2',
  'https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;600;700&family=Poppins:wght@400;600;700;800&display=swap',
  'https://fonts.gstatic.com/s/kanit/v15/N0b_2Bh5P_lC_Yp_B-Qz.woff2', // Example for Kanit, might need to inspect actual font files
  'https://fonts.gstatic.com/s/poppins/v20/pxiByp8kv8JHgFVUJPjtoEk.woff2', // Example for Poppins, might need to inspect actual font files
  'https://i.postimg.cc/5yTD8ZdC/Untitled-design-8.png', // PWA app icon
  'https://i.postimg.cc/sg7C4D2D/Untitled-design-9.png'  // Favicon
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});