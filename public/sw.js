// Placeholder Service Worker to prevent 404 errors in development.
// This is automatically fetched by some browsers/libraries.
self.addEventListener('install', () => {
    console.log('[SW] Service Worker installed.');
});

self.addEventListener('fetch', (_event) => {
    // Basic pass-through for network requests.
});
