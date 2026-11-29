const CACHE='church-app-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  await clients.claim();
  try{
   const cs=await clients.matchAll({type:'window'});
   const c=await caches.open(CACHE);
   for(const cl of cs){await c.add(cl.url).catch(()=>{});}
  }catch(err){}
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(
  caches.match(e.request).then(hit=>hit||fetch(e.request).then(resp=>{
   if(resp&&resp.status===200&&resp.type==='basic'){
    const copy=resp.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy));
   }
   return resp;
  }))
 );
});
