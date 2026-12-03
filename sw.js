// Offline support for the installable site. Maintains original text and counter behavior.
const CACHE = 'yudhakkirukum-30b6afd9737c';
const CORE = ['./','./index.html','./content.js','./app.js','./pwa.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./verse.mp3','./poem.mp3'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('yudhakkirukum-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET' || new URL(req.url).origin!==self.location.origin) return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).then(resp=>resp.ok?resp:Promise.reject(resp.status)).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(req).then(found=>found || fetch(req).then(resp=>{
    if(resp.ok && resp.type==='basic'){
      const copy=resp.clone(); caches.open(CACHE).then(cache=>cache.put(req,copy));
    }
    return resp;
  })));
});
