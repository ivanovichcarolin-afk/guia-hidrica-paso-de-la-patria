const V='gh-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "maskable-512.png", "img-agua.jpg", "img-alim.jpg", "img-bidon.jpg", "img-bolsa.jpg", "img-casa.jpg", "img-cesto.jpg", "img-cesto2.jpg", "img-cover.jpg", "img-def1.jpg", "img-def2.jpg", "img-def3.jpg", "img-fauna1.jpg", "img-fauna2.jpg", "img-hablar.jpg", "img-inund.jpg", "img-lepto1.jpg", "img-lepto2.jpg", "img-mapa.jpg", "img-notif.jpg", "img-plan.jpg", "img-qr.png", "img-ramas.jpg", "img-recic.jpg", "img-sofa.jpg", "img-sofa2.jpg", "img-tel.jpg", "img-v1.jpg", "img-v2.jpg", "img-v3.jpg", "img-v4.jpg", "img-v5.jpg", "img-visit.jpg", "img-zanja.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){
      e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put('index.html',c));return x}).catch(()=>caches.match('index.html')));
      return;
    }
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x})));
    return;
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>m)));
  }
});
