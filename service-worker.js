const CACHE='mylife-v1.2.8';
const CORE=['./index.html','./styles.css?v=1.2.8','./app.js?v=1.2.8','./manifest.webmanifest','./icons/icon-48.png','./icons/icon-96.png','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png',...['documents','vehicles','properties','insurance','banking','investments','contracts','assets','activities','contacts','emergency','checks'].map(x=>`./icons/sections/${x}.png`)];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put('./index.html',response.clone()));return response}).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>{
  const network=fetch(event.request,{cache:'no-store'}).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response}).catch(()=>cached);
  return cached||network;
 }));
});
