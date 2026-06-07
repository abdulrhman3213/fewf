const CACHE_NAME = 'uw-fa-tracker-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  // لو ضفت أيقونات، شيل الشرطتين (//) من السطور اللي تحت دي عشان تتخزن أوفلاين
  // './icon-192.png',
  // './icon-512.png'
];

// تسطيب الـ Service Worker وحفظ الملفات
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS);
      })
  );
});

// تشغيل الملفات من الكاش لو مفيش نت
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        return response || fetch(event.request);
      })
  );
});

// تحديث الكاش لو حصل تغيير في نسخة التطبيق
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});