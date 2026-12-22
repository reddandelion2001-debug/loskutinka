'use strict';
// Only this game and its own files. Install a complete version before replacing the old one.
const prefix='loskutinka-pages-'+self.registration.scope+'-';
const cacheName=prefix+'6b4cb9b4b5add344';
const files=["atelier.jpg", "friend0.webp", "friend1.webp", "friend2.webp", "friend3.webp", "game.css", "game.js", "heart.svg", "hearth.mp3", "icon-192.png", "icon-512.png", "index.html", "keepsake.webp", "letter-0.webp", "letter-1.webp", "letter-2.webp", "letter-3.webp", "letter-4.webp", "letter-5.webp", "letter-6.webp", "letter-7.webp", "letter-8.webp", "linen.mp3", "lora-cyrillic-700-normal.woff2", "lora-latin-700-normal.woff2", "loskutinka.jpg", "manifest.webmanifest", "meadow.webp", "night.mp3", "nunito-cyrillic-500-normal.woff2", "nunito-cyrillic-700-normal.woff2", "nunito-latin-500-normal.woff2", "nunito-latin-700-normal.woff2", "orchard.mp3", "place-10.webp", "place-11.webp", "place-12.webp", "place-13.webp", "place-14.webp", "place-15.webp", "place-16.webp", "place-17.webp", "place-18.webp", "place-19.webp", "place-2.webp", "place-20.webp", "place-21.webp", "place-22.webp", "place-23.webp", "place-24.webp", "place-25.webp", "place-26.webp", "place-27.webp", "place-28.webp", "place-29.webp", "place-3.webp", "place-30.webp", "place-31.webp", "place-32.webp", "place-33.webp", "place-34.webp", "place-35.webp", "place-36.webp", "place-37.webp", "place-38.webp", "place-39.webp", "place-4.webp", "place-40.webp", "place-41.webp", "place-42.webp", "place-43.webp", "place-44.webp", "place-45.webp", "place-46.webp", "place-47.webp", "place-48.webp", "place-49.webp", "place-5.webp", "place-50.webp", "place-6.webp", "place-7.webp", "place-8.webp", "place-9.webp", "porch.mp3", "portrait.webp", "rain.mp3", "room-sea.webp", "room-snow.webp", "room.webp", "scene-10.webp", "scene-11.webp", "scene-12.webp", "scene-13.webp", "scene-14.webp", "scene-15.webp", "scene-16.webp", "scene-17.webp", "scene-18.webp", "scene-19.webp", "scene-2.webp", "scene-20.webp", "scene-21.webp", "scene-22.webp", "scene-23.webp", "scene-24.webp", "scene-25.webp", "scene-26.webp", "scene-27.webp", "scene-28.webp", "scene-29.webp", "scene-3.webp", "scene-30.webp", "scene-31.webp", "scene-32.webp", "scene-33.webp", "scene-34.webp", "scene-35.webp", "scene-36.webp", "scene-37.webp", "scene-38.webp", "scene-39.webp", "scene-4.webp", "scene-40.webp", "scene-41.webp", "scene-42.webp", "scene-43.webp", "scene-44.webp", "scene-45.webp", "scene-46.webp", "scene-47.webp", "scene-48.webp", "scene-49.webp", "scene-5.webp", "scene-50.webp", "scene-6.webp", "scene-7.webp", "scene-8.webp", "scene-9.webp", "shop-0.webp", "shop-1.webp", "shop-10.webp", "shop-11.webp", "shop-12.webp", "shop-13.webp", "shop-14.webp", "shop-15.webp", "shop-16.webp", "shop-17.webp", "shop-2.webp", "shop-3.webp", "shop-4.webp", "shop-5.webp", "shop-6.webp", "shop-7.webp", "shop-8.webp", "shop-9.webp", "snow.mp3", "thread.svg", "updates.css", "updates.html", "updates.js", "vk-bridge.js", "water.mp3"];
const key=name=>new URL(name,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  const queue=files.slice();
  async function populate(){
    while(queue.length){
      const path=queue.shift(),url=key(path);
      let result;
      for(let n=0;n<3;n++){
        try {
          result=await fetch(url,{cache:n===0?'no-cache':'reload',credentials:'omit'});
          if(result.ok&&!result.redirected&&result.status===200)break;
        }catch{}
        result=null;
        await new Promise(resolve=>setTimeout(resolve,750*(n+1)))
      }
      if(!result)throw new Error('Missing '+path);
      await cache.put(url,result)
    }
  }
  await Promise.all([populate(),populate(),populate()])
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('Range'))return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(!url.href.startsWith(self.registration.scope))return;
  const file=url.href.slice(self.registration.scope.length)||'index.html';
  if(!files.includes(file))return;
  event.respondWith((async()=>{
    try{
      const cached=await caches.match(key(file),{cacheName});
      if(cached)return cached
    }catch{}
    return fetch(req)
  })())
});
