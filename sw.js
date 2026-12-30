'use strict';
const CACHE = 'sabl-v8';
const CORE = [
  './', 'index.html', 'style.css', 'styles.css', 'cabinet.css', 'hype.css', 'sabl.css', 'extras.css',
  'script.js', 'vote.js', 'cabinet.js', 'hype.js', 'extras.js', 'reveal.js', 'skeleton.js', 'noms-data.js', 'noms-render.js', 'nav.js', 'calendar.js',
  'manifest.webmanifest', 'ceremony.js', 'konami.js', 'embers.js',
  'вспомогательные_объекты/sabl_web.png',
  'вспомогательные_объекты/Logo_sabl_2026_2027.png',
  'вспомогательные_объекты/main_part.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function staleWhileRevalidate(req){
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req);
  const fresh = fetch(req).then(res => { if(res.ok) cache.put(req, res.clone()); return res; }).catch(() => cached);
  return cached || fresh;
}
async function cacheFirst(req){
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req);
  if(cached) return cached;
  const res = await fetch(req);
  if(res.ok) cache.put(req, res.clone());
  return res;
}
async function networkFirstNav(req){
  try{ return await fetch(req); }
  catch(e){
    const cache = await caches.open(CACHE);
    return (await cache.match(req)) || (await cache.match('index.html')) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if(url.hostname.includes('firebasedatabase.app')) return;
  if(e.request.mode === 'navigate'){ e.respondWith(networkFirstNav(e.request)); return; }
  if(url.origin === location.origin){ e.respondWith(staleWhileRevalidate(e.request)); return; }
  if(url.hostname.includes('fonts.g')){ e.respondWith(cacheFirst(e.request)); }
});