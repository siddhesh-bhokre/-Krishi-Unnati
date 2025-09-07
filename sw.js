
const CACHE_NAME = 'krishi-unnati-cache-v7';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/metadata.json',
  '/constants.tsx',
  '/lib/translations.ts',
  '/lib/schemes-data.ts',
  '/lib/rag.ts',
  '/components/Header.tsx',
  '/components/BottomNavBar.tsx',
  '/components/DashboardView.tsx',
  '/components/DiseaseDetectionView.tsx',
  '/components/ServicesView.tsx',
  '/components/CommunityForumView.tsx',
  '/components/UserProfileView.tsx',
  '/components/MarketView.tsx',
  '/components/SchemeFinderView.tsx',
  '/components/MarketChart.tsx',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap',
  'https://esm.sh/react@18.2.0',
  'https://esm.sh/react-dom@18.2.0/client',
  'https://esm.sh/marked@13.0.2',
  'https://esm.run/@google/genai'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching assets');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      }
    )
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});