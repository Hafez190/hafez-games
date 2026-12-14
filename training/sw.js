const CACHE_NAME = 'football-app-v1';
const ASSETS = [
    'index.html',
    'manifest.json',
    'icon.jpg'
];

// این بخش فایل‌ها رو توی حافظه مرورگر ذخیره می‌کنه
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// این بخش وقتی اینترنت قطع باشه، فایل‌ها رو از حافظه گوشی می‌خونه
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});