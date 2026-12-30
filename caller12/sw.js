const V='c12raiz-28',F=["./", "banderas/en.svg", "banderas/es.svg", "banderas/fr.svg", "banderas/de.svg", "banderas/it.svg", "fotos/cabina.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=await caches.keys(),v=k.filter(x=>x.startsWith('caller12-'));await Promise.all(k.filter(x=>v.includes(x)||x.startsWith('c12raiz-')&&x!=V).map(x=>caches.delete(x)));await clients.claim();
 if(v.length)for(const c of await clients.matchAll({type:'window'}))if(new URL(c.url).pathname==new URL(registration.scope).pathname)c.navigate(c.url).catch(()=>0)})()));
self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
