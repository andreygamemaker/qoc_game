const V='qoc-v7',CORE=['./qoc.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!u.protocol.startsWith('http')||u.hostname.endsWith('peerjs.com'))return;/* sinalização do online nunca vai pro cache */
 const save=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(h=>h||caches.match('./qoc.html'))));return}/* página: rede primeiro (pega atualizações), cache se offline */
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(save)))});/* three.js, fontes e imagens: cache primeiro */
