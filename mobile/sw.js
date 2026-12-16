'use strict';
const CACHE_NAME = 'yeo-pwa-shell-v6';
const APP_SHELL = [
  '/live-camera/mobile/',
  '/live-camera/mobile/index.html',
  '/live-camera/mobile/manifest.webmanifest',
  '/live-camera/mobile/icons/yeo-app.svg',
  '/live-camera/mobile/icons/yeo-app-192.png',
  '/live-camera/mobile/icons/yeo-app-512.png',
  '/live-camera/mobile/icons/apple-touch-icon.png',
  '/live-camera/mobile/assets/yeo-energy-background.svg'
];
const APP_SCOPE_URL = new URL(self.registration.scope);
const APP_BASE_PATH = APP_SCOPE_URL.pathname;
const APP_INDEX_URL = new URL('index.html', APP_SCOPE_URL).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('yeo-pwa-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request=event.request;
  const requestUrl=new URL(request.url);
  if(request.method!=='GET'||requestUrl.origin!==APP_SCOPE_URL.origin||!requestUrl.pathname.startsWith(APP_BASE_PATH))return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(APP_INDEX_URL,copy));}
      return response;
    }).catch(()=>caches.match(APP_INDEX_URL)));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
    return response;
  })));
});