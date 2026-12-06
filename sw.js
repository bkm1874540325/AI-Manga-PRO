const CACHE='aimanga-pro-v4-4-1-cache';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg','./production.css','./production.js','./model-center.css','./model-center.js','./muse-center.js','./frame-batch.js?v=441','./flagship.js?v=441','./flagship.css?v=441'];
const allowed=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('aimanga-pro-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='muse-v43-check'&&e.ports[0])e.ports[0].postMessage('muse-v43-no-private-cache')});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||r.headers.has('authorization'))return;
 if(r.mode==='navigate'&&(u.pathname===new URL('./',self.registration.scope).pathname||u.pathname===new URL('./index.html',self.registration.scope).pathname)){
  e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('./index.html',self.registration.scope).href))));return;
 }
 if(!allowed.has(u.href))return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
