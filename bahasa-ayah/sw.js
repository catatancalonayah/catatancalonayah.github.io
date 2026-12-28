// Alamat lama: hapus salinan app lama di HP lalu berhenti, supaya halaman pindah yang tampil.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bahasa-ayah-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:'window'})).then(c=>Promise.all(c.map(x=>x.navigate(x.url).catch(()=>{})))))});
