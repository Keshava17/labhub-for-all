/* Lab Hub service worker: one app with all the lab apps inside. Bump VERSION on every update. */
const VERSION='labhub-v50';
const CORE=['./','./index.html','./CellSight.html','./ChemSight.html','./MicroSight.html','./ImmunoSight.html','./Periodic_Table.html','./GeneSight.html','./HistoSight.html','./CoagSight.html','./AnatomySight.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./icons/icon.svg','./icons/icon-dark.svg','./icons/icon-dark-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  /* pages: network first so updates arrive; offline, use the cached copy of that same page */
  if(r.mode==='navigate'&&u.origin===location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(u.pathname==='/'||u.pathname.endsWith('/')?'./index.html':r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));return}
  /* app files and Google Fonts: cache first, refresh in background */
  if(u.origin===location.origin||u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))}});
