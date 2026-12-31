const CACHE='bahasa-kedua-75b9e63747';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bahasa-kedua-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Halaman: coba jaringan dulu (supaya update cepat), kalau offline pakai cache. File lain: cache dulu.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // Halaman lain di bawah folder ini (mis. mulai/ = landing kuis) bukan app: jangan dilayani atau disimpan sebagai index.html
  const p=new URL(r.url).pathname,akar=new URL('./',location).pathname;if(r.mode==='navigate'&&p!==akar&&p!==akar+'index.html')return;
  if(r.mode==='navigate'){e.respondWith((async()=>{
    const simpan=()=>caches.match('index.html',{cacheName:CACHE});
    const jaringan=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(!res.ok)throw 0;const c=res.clone();(await caches.open(CACHE)).put('index.html',c);return res});
    e.waitUntil(jaringan.catch(()=>{}));
    // sinyal lemah: setelah 4 detik pakai salinan di HP; halaman galat server tidak pernah disimpan
    return Promise.race([jaringan,new Promise(y=>setTimeout(y,4000))]).then(x=>x||simpan()).then(x=>x||jaringan).catch(async()=>(await simpan())||Response.error())})());return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
