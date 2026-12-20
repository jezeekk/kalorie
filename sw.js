const V='kalorie-341a562cce75',F=["./","./assets/index-35Fj5lZt.js","./assets/index-BAQZGroX.css","./assets/scan-CL5ipbTd.js","./assets/zxing_reader-xXr49bmf.wasm","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kalorie-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='skip')skipWaiting()});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(e.request)))});
