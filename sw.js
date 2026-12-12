const base=new URL(self.registration.scope)
const PREFIX="life-os-demo-"+base.pathname+'-'
const CACHE=PREFIX+'df2632db8dbc8a7'
const files=["app.webmanifest","apple.png","assets/index-B-eunXKn.js","assets/index-BlDMaEWD.css","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","icon.png","index.html","logo.svg","small.png"].map(f=>new URL(f,base).href)
const allowed=new Set(files)
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload',credentials:'omit'})))
})()))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',ev=>{
 const r=ev.request
 if(r.method!=='GET')return
 const url=r.url===base.href?new URL('index.html',base).href:r.url
 if(!allowed.has(url))return
 ev.respondWith(caches.open(CACHE).then(c=>c.match(url)).then(hit=>hit||fetch(r)))
})