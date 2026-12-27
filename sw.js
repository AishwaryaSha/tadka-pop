/* keeps the whole game on the phone, so it opens without internet; a newer version is used as soon as it can be reached */
const V='tadka-b14a3204ec',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Yatra+One&display=swap';
const fonts=async()=>{try{const c=await caches.open('tadka-fonts');if(await c.match(FONT))return;const r=await fetch(FONT);if(!r.ok)return;const t=await r.clone().text();await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(async m=>{const f=await fetch(m[1]);if(f.ok)await c.put(m[1],f)}));await c.put(FONT,r)}catch{}};
addEventListener('install',e=>e.waitUntil((async()=>{await(await caches.open(V)).addAll(FILES.map(u=>new Request(u,{cache:'reload'})));await fonts();skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('tadka-')&&k!=V&&k!='tadka-fonts')await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
  if(q.mode=='navigate'){e.respondWith((async()=>{const old=await caches.match('./',{cacheName:V});const net=fetch(q).then(async r=>{if(!r.ok)throw 0;await(await caches.open(V)).put('./',r.clone());return r});if(!old)return net;return Promise.race([net,new Promise(k=>setTimeout(k,3000,old))]).catch(()=>old)})());return}
  if(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(q,{ignoreVary:true}).then(r=>r||fetch(q)))});
