// Basic Service Worker for PWA Installability
self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
    // Basic pass-through
    return fetch(e.request);
});
