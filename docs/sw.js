'use strict'
const prefix='remains-r2:'+self.registration.scope+':'
const version=prefix+'4d1c331d5abf0b'
const files=["NOTICE.txt","assets/index-2uCL3XeP.js","assets/index-CB75E6gB.css","audio/blank.mp3","audio/drawer.mp3","audio/glass.mp3","audio/home.mp3","audio/keyring.mp3","audio/latch.mp3","audio/rain.mp3","audio/reel.mp3","audio/stamp.mp3","audio/theme.mp3","audio/turn.mp3","audio/undertow.mp3","audio/water.mp3","fonts/display.txt","fonts/display.woff2","fonts/mono.txt","fonts/mono.woff2","fonts/pen.txt","fonts/pen.woff2","icon.svg","icon192.png","icon512.png","img/coast.webp","img/desktop.webp","img/pad.webp","img/ph01.webp","img/ph02.webp","img/ph03.webp","img/ph04.webp","img/ph05.webp","img/ph06.webp","img/ph07.webp","img/ph08.webp","img/ph09.webp","img/ph10.webp","img/ph11.webp","img/ph12.webp","img/ph13.webp","img/ph14.webp","img/ph15.webp","img/ph16.webp","img/ph17.webp","img/ph18.webp","img/print.webp","img/recorder.webp","img/room.webp","img/shelter.webp","index.html","manifest.webmanifest","touch.png"]
const urls=files.map(p=>new URL(p,self.registration.scope).href)
const launch=new URL('index.html',self.registration.scope).href
const appRoot=new URL('.',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||req.headers.has('range'))return
 const url=new URL(req.url)
 if(url.origin!==self.location.origin)return
 url.search='';url.hash=''
 const key=url.href===appRoot?launch:url.href
 if(!urls.includes(key))return
 e.respondWith((async()=>{
   try{const item=await caches.match(key,{cacheName:version});if(item)return item}catch{}
   return fetch(req)
 })())
})
