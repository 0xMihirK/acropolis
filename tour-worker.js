// Answers with the pictures that js/preload.js has stored and lets all else
// through. It stores nothing itself.
const {origin,pathname}=new URL(self.registration.scope);
const STORE='tour:'+pathname;
let opened;
async function stored(url) {
  try {
    opened??=caches.open(STORE);
    return await (await opened).match(url);
  } catch { opened=null; }
}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // The stores of the releases before this one.
  for (const name of await caches.keys()) if (name.startsWith('acropolis:'+pathname+':')) await caches.delete(name);
  await self.clients.claim();
})()));
// A page reloaded past the cache has no worker until it asks for one.
self.addEventListener('message',event=>{
  if (event.data==='claim') event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch',event=>{
  const req=event.request, url=new URL(req.url);
  if (req.method!=='GET'||url.origin!==origin||!url.pathname.startsWith(pathname)||
      !/\.(?:avif|webp|png)$/.test(url.pathname)||!/^\?v=[a-f0-9]{8}$/.test(url.search)||
      req.headers.has('range')||['reload','no-cache','no-store'].includes(req.cache)) return;
  event.respondWith(stored(req.url).then(hit=>hit||fetch(req)));
});
