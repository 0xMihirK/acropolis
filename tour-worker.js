// Acropolis keeps only the versioned imagery that a visitor actually sees.
// The browser owns the HTML, scripts, catalogue, fonts and range requests.
const scope=new URL(self.registration.scope);
const prefix='acropolis:'+scope.pathname+':media-1:';
const sizes={detail:24,small:90};
const queues=new Map();
const failed=new Set();
function group(value) {
  const url=new URL(value);
  if (url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||!/^\?v=[a-f0-9]{16}$/.test(url.search)) return;
  const path=url.pathname.slice(scope.pathname.length);
  if (path==='free/skin.bin.gz'||/^free\/(?:(?:top-|sky-|district-|ground-|detail-)?(?:day|night)\.webp|trees\.webp|(?:depth|shade)\.png)$/.test(path)) return 'detail';
  if (/^(?:rooms\/[a-z0-9-]+|(?:front|orbit)\/(?:landscape|portrait)\/(?:full|ring)\/[a-z0-9-]+)\.webp$/.test(path)) return 'detail';
  if (/^(?:(?:tiles|maps|preview)\/[\w-]+|arrival)\.webp$/.test(path)) return 'small';
  if (/^(?:front|orbit)\/(?:pick\/\d{3}\.png|(?:landscape|portrait)\/(?:motion\/[a-z0-9-]+\.webp|(?:depth|ring)\/[a-z0-9-]+\.png))$/.test(path)) return 'small';
}
function valid(response) {
  const mesh=new URL(response.url).pathname===scope.pathname+'free/skin.bin.gz';
  const encoding=mesh?/^application\/(?:x-gzip|gzip|octet-stream)(?:;|$)/i:/^image\/(webp|png)(?:;|$)/i;
  return response.status===200&&response.type==='basic'&&!response.redirected&&
    encoding.test(response.headers.get('content-type')||'')&&
    !/no-store/i.test(response.headers.get('cache-control')||'');
}
function mutate(name,operation) {
  // A failed decode can arrive while the corresponding write is pending.
  // Sequence deletes with writes and FIFO trimming in each cache.
  const next=(queues.get(name)||Promise.resolve()).then(operation).catch(()=>{});
  queues.set(name,next);
  return next;
}
function store(cache,name,key,response) {
  return mutate(name,async()=>{
    await cache.put(key,response);
    const keys=await cache.keys();
    await Promise.all(keys.slice(0,Math.max(0,keys.length-sizes[name])).map(k=>cache.delete(k)));
  });
}
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  const bitmap=!req.destination&&req.mode==='same-origin'&&['image/webp','image/png'].includes(req.headers.get('accept'));
  const mesh=!req.destination&&req.mode==='same-origin'&&req.headers.get('accept')==='application/octet-stream'
    &&new URL(req.url).pathname===scope.pathname+'free/skin.bin.gz';
  if (req.method!=='GET'||(!bitmap&&!mesh&&req.destination!=='image')||req.headers.has('range')||
      ['reload','no-cache','no-store'].includes(req.cache)) return;
  const name=group(req.url);
  if (!name) return;
  // A malformed 200 response may also be in the browser's HTTP cache.
  // Revalidate just that image when the visitor retries.
  const retry=failed.delete(req.url);
  let write;
  const response=(async()=>{
    let cache;
    try {
      cache=await caches.open(prefix+name);
      const hit=!retry&&await cache.match(req);
      if (hit) return hit;
    } catch { cache=null; }
    const fresh=retry?await fetch(req,{cache:'reload'}):await fetch(req);
    if (cache&&valid(fresh)) write=store(cache,name,req,fresh.clone());
    return fresh;
  })();
  event.respondWith(response);
  event.waitUntil(response.then(()=>write,()=>{}));
});

// Installation can finish after the first frame. Prime those entries from
// the HTTP cache only, without downloading a second copy or crawling angles.
self.addEventListener('message',event=>{
  if (!event.source?.url?.startsWith(scope.href)) return;
  const {action,images}=event.data||{};
  if (!Array.isArray(images)||!['prime','evict'].includes(action)) return;
  event.waitUntil(Promise.allSettled(images.slice(0,10).map(async key=>{
    const name=group(key);
    if (!name) return;
    if (action==='evict') {
      failed.add(key);
      if (failed.size>12) failed.delete(failed.values().next().value);
      return mutate(name,async()=>{await (await caches.open(prefix+name)).delete(key);});
    }
    if (failed.has(key)) return;
    const cache=await caches.open(prefix+name);
    if (await cache.match(key)) return;
    const response=await fetch(key,{cache:'only-if-cached',mode:'same-origin'});
    if (!failed.has(key)&&valid(response)) await store(cache,name,key,response);
  })));
});
