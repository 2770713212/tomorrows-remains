'use strict'
const prefix='remains-r2:'+self.registration.scope+':'
const version=prefix+'9e876b8fd16cdf'
const files=["NOTICE.txt","assets/index-CB75E6gB.css","assets/index-CC0xE85E.js","audio/blank.mp3","audio/drawer.mp3","audio/glass.mp3","audio/home.mp3","audio/keyring.mp3","audio/latch.mp3","audio/rain.mp3","audio/reel.mp3","audio/stamp.mp3","audio/theme.mp3","audio/turn.mp3","audio/undertow.mp3","audio/water.mp3","fonts/display.txt","fonts/display.woff2","fonts/mono.txt","fonts/mono.woff2","fonts/pen.txt","fonts/pen.woff2","icon.svg","icon192.png","icon512.png","img/coast.webp","img/desktop.webp","img/pad.webp","img/ph01.webp","img/ph02.webp","img/ph03.webp","img/ph04.webp","img/ph05.webp","img/ph06.webp","img/ph07.webp","img/ph08.webp","img/ph09.webp","img/ph10.webp","img/ph11.webp","img/ph12.webp","img/ph13.webp","img/ph14.webp","img/ph15.webp","img/ph16.webp","img/ph17.webp","img/ph18.webp","img/print.webp","img/recorder.webp","img/room.webp","img/shelter.webp","index.html","manifest.webmanifest","touch.png"]
const lengths=[1257,200471,588936,216908,313244,169388,715220,30716,13868,512108,337220,15596,743444,15596,517148,337004,4346,456396,4456,11620,4390,445356,1196,15717,41614,174122,304690,107092,67320,69078,46242,53118,71488,44796,25558,74434,44396,56590,38462,49960,45436,68660,55470,44052,68746,21580,193792,84140,196872,267746,1655,497,15567]
const digests=["9b6284bbf7a90d8b50a3f801ebfa0be4228ab0e6e839c85a356fba0a31333920","2f6b3aefc34d519f1f29ea33bdddccb1939c62970d57ebd6ced459c71f89f6d5","a9b5e911cb517c3472eed08355f44b973172597c431ee416fce8f748d31ce9ed","28e54c88fe04e12daac11a0700688492114786a2e20bf458fe91fb142d0d8c11","10ed405032e672bf3fdc0a091f067715012e798636ce1e849a9b47d9cff764ad","f239e8b68be86c787bf92fa6d64c82713d4cd469db5e975ce05ea574df0565a1","2600473b5f194cd580083273c868a24c86feac4b25f000fbde9b5144bedea191","9cd302a2e04e3084385f3838366933c9b9e317192e844b57ba7677825d187f11","389ad3deb1d124cc1ea3e734c2e020792912d8e12eca22a03112c414f85b7eab","d2edcb690d61d0d731698b6d56b30a65c1a3313414e5e98d07389a08235ebcc9","96d78728c21589710ae857e87d202a5f81c466003041d54ffae5dfaccbf4c56e","7318098843fdb659837c5496cb6859c149a2b12bff3c4959968c34706d6a9e51","ce6d2d3b3f3400f7b6809c0bbd981ec1448befdb9627828e5a5d7a1cd0a59b6e","66e089e92199fb0593d86670a6c924ac9e219f8ac7ab1c6bfe6178d4c589b215","822c5a7a233bf5e4ede878d068984cb966fae9cdb11f8d9c5d968d428ea78435","61896b36b67b6f010a64224887c094c5dd26ee58ecb863ed40482ab979c96d22","8be5176e17b68f19a1a8091548ebc5e953336b66abfda04603b953e551b0d7b3","2258176704a28f0e87ae8f8398d48a61ae76bea09068d4599195e154205a0096","7e6b2818edbd8f6a01ae80641cc8f16a51080d08fb4e532be3a0b6f74adb07da","292f48c2face09aec5b21a4f1d0f50ce5b0e5553719f9cafda5cfb3257ccaf20","4fff27d35db0e22cd81d58da6f20e09f415cf354a3338e3cf1fc0eb9222c7174","899583e5b78e3a2fe6cfca3a0651572ba6cc689aa996fc9327390cbd4f1a18b9","8b571d7944725bf20d62591e0cab007158ca5372bc4160297046eef926b95408","170963bd21f0bcb777099f00f3562b636f16f0889c99d050c51f1a5e6a5af386","562aed1048d91a2dce9b147d74b82a9bee067f075706c2919e15502eae782675","9b7adea3eaeb627d5c3d43a0274a6e8d4e3356fa03c89a287011e991507b4b56","0dd3f1e1b8bc9b1a9d9605b45d329c7ac40b192b3d79fbd262bf64b03f07f655","1f985279dee861509621f7bf686417536e37724b8e14c99659c92b31f704d238","9eaca9e1de3020a7d237ab5330a9cfbbf5aab5c25c7ba11c38751595d7fa3ee5","3ae76f8e2349b3dc3bcccdbe80a1558e40eaba29db3e802adc30cc1a9298e6e1","acaa1da8d5ae6e78c1dfa5e7368e565ccdafff7e6cd77975666b13453ecda0c7","4db3cf0787ca5f9eb51e046474e53725a798f2efc1af9a9decfa4e3c330f3572","4d36f3d732181269c34f0facf4858a8f2bf5ffae810ed6c4091936be9865dd7c","6e3a0715f0d88d2bb9951f8788119ec4efa848aa1283fa8c8499e4142f89a851","503622006846ee2d76323171f9f4b83bf7620ee814ad61c725a51d66c9968b28","65d63c107a1c365cb38b50a0a44f4d4ae7da1641cb7fdfeccdf970be60946cc3","a0a86f3e8fcdc8c49107c151a0a137cdcb111cd1bb376294c04ed2f78a21d95d","f2997d201eaa527615f6816a965f770e042fe33cf36f8ff23edd211c480c70f1","07aba9e8f2b7e78093abb4cfd6b96b848bb306911868e01d2c0adbee78f1a136","b07371429e092a57934fb52b9eb36aaa77d15c8240036f5313732ab8504010c9","35f92f697462495a2894373e52c432d74ed6e57699bca2860c7b3043e03d7f50","da386c161f5dd65005c12c2308b8473dda097016f0322108622ab1ee804a5e4d","8bd4249e5f563b78a1613df9de25429c0294ad71ec282f1d25755f0d76cb462e","e517cdffc9a3ccd0ab7c6250767b7f4c4fffd975443a0ffc56142d8ebef9699f","9ff98f0e52fc4e6794262168ab8a783bef9fc5920ea74f7fed25527bb67840bd","534e743fb0cd14fe90d756fe097e6ab9611faba9bbc2065525804203454e019a","7172f2176444360331d0ab3bffd3688085b2b861d410819524f8c80ec72665a0","2565a43bb1ddad0527ef1fc9d38eddf755ba956e89986f4c54265e61638eff0b","74721a6bc27ffed049fafd45fa0a02f5001628f93ce2fb7cd0ac8ba759e76a10","8d369e73afb34e8f61813f1990f549972b1e541cdb8b1d3660591b3766da09be","f0f26d331f0a8069dd9dadfcc192bd5eb9355fee00f4e792f2cb2f689d92fe43","326da45dd3541aaef35ef6b45053b25f64e3aea43436126e5a7540a9035798c1","8a33438211ec372ed11916bae5930cc1871e5e2e7318ae1c353f0e2a0ce806b0"]
// Built with a scope-specific manifest by cache.mjs. Keep game assets separate
// from the player's saves. A new revision never replaces the active one until
// all of its assets are readable.
const urls=files.map(path=>new URL(path,self.registration.scope).href)
const home=new URL('index.html',self.registration.scope).href
const root=new URL('.',self.registration.scope).href
const archive='remains-media:'+self.registration.scope
let checking,preferred
let dbPromise
function database(){
 if(dbPromise)return dbPromise
 dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(archive,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('files')
  req.onsuccess=()=>{
   const db=req.result
   db.onversionchange=()=>{db.close();dbPromise=null}
   db.onclose=()=>{dbPromise=null}
   resolve(db)
  }
  req.onblocked=req.onerror=()=>reject(new Error('Cannot access asset storage'))
 })
 dbPromise.catch(()=>{dbPromise=null})
 return dbPromise
}
async function transaction(mode,work){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('files',mode)
  tx.onabort=()=>reject(tx.error||new Error('Cannot save asset snapshot'))
  const request=work(tx.objectStore('files'))
  tx.oncomplete=()=>resolve(request?.result)
 })
}
const keyFor=i=>[version,i]
const read=i=>transaction('readonly',store=>store.get(keyFor(i)))
async function valid(i,record){
 if(record?.bytes?.byteLength!==lengths[i])return false
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',record.bytes))
 return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')===digests[i]
}
async function cached(i,cache){
 const r=await cache.match(urls[i])
 if(!r||r.status!==200)return
 return {type:r.headers.get('Content-Type'),bytes:await r.arrayBuffer()}
}
// Bound simultaneous reads and release buffers between batches. Keys alone
// cannot detect a corrupted script or a write that silently lost its body.
async function readable(get){
 for(let j=0;j<urls.length;j+=5){
  const ok=await Promise.all(urls.slice(j,j+5).map(async(_,k)=>valid(j+k,await get(j+k))))
  if(!ok.every(Boolean))return false
 }
 return true
}
async function canUseArchive(){
 try{
  const marker=await read(-1)
  if(marker!==urls.length)return false
  const keys=await transaction('readonly',store=>store.getAllKeys(IDBKeyRange.bound(keyFor(0),keyFor(urls.length-1))))
  if(keys.length!==urls.length)return false
  return await readable(read)
 }catch{return false}
}
async function snapshot(){
 try{
  if(!await caches.has(version))return
  const cache=await caches.open(version)
  const listed=new Set((await cache.keys()).map(item=>item.url))
  if(!urls.every(u=>listed.has(u)))return
  if(await readable(i=>cached(i,cache)))return cache
 }catch{}
}
async function writeArchive(items){
 await transaction('readwrite',store=>{
  for(let i=0;i<items.length;i++)store.put(items[i],keyFor(i))
  store.put(items.length,keyFor(-1))
 })
 if(!await canUseArchive())throw new Error('Cannot verify asset snapshot')
}
function asResponse(record){
 return new Response(record.bytes,{headers:{'Content-Type':record.type,'X-Content-Type-Options':'nosniff'}})
}
async function download(){
 // Reuse verified local entries when repairing a partially evicted snapshot.
 // Fetch the directory URL as some hosts redirect index.html to that URL.
 const items=new Array(urls.length)
 let local,backup
 try{if(await caches.has(version))local=await caches.open(version)}catch{}
 try{backup=await read(-1)===urls.length}catch{}
 let next=0
 const pull=async()=>{
  while(next<urls.length){
   const i=next++,url=urls[i]
   if(local||backup){
    try{
     const item=local?await cached(i,local):await read(i)
     if(await valid(i,item)){items[i]=item;continue}
    }catch{}
   }
   const r=await fetch(url===home?root:url,{cache:'reload',credentials:'same-origin',redirect:'error'})
   if(r.status!==200)throw new Error('Incomplete download')
   const record={type:r.headers.get('Content-Type')||'application/octet-stream',bytes:await r.arrayBuffer()}
   if(!await valid(i,record))throw new Error('Unexpected asset content')
   items[i]=record
  }
 }
 await Promise.all(Array.from({length:5},pull))
 return items
}
async function ensureSnapshot(){
 const native=await snapshot()
 if(native)return preferred='cache'
 if(await canUseArchive())return preferred='database'
 const items=await download()
 try{
  const cache=await caches.open(version)
  // Some implementations fulfil put() even when a subsequent read returns
  // no records. Use the entry page to check read-back before writing media.
  const i=urls.indexOf(home)
  await cache.put(home,asResponse(items[i]))
  if(await cache.match(home)){
   for(let j=0;j<urls.length;j+=6){
    await Promise.all(items.slice(j,j+6).map((record,k)=>j+k===i?null:cache.put(urls[j+k],asResponse(record))))
   }
   if(await snapshot())return preferred='cache'
  }
 }catch{}
 // Free partial writes so that the fallback does not need double the quota.
 try{await caches.delete(version)}catch{}
 await writeArchive(items)
 return preferred='database'
}
function verify(){
 if(checking)return checking
 checking=ensureSnapshot().finally(()=>{checking=null})
 return checking
}
async function cleanOld(){
 try{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 }catch{}
 try{
  await transaction('readwrite',store=>{
   const request=store.openKeyCursor()
   request.onsuccess=()=>{
    const cursor=request.result
    if(!cursor)return
    if(cursor.key[0]!==version)store.delete(cursor.key)
    cursor.continue()
   }
  })
 }catch{}
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 await verify()
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await cleanOld()
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data!=='remains:check-assets'||!e.ports[0]||!e.source?.url?.startsWith(root))return
 const reply=value=>e.ports[0].postMessage(value)
 e.waitUntil(verify().then(reply,()=>reply('unavailable')))
})
async function lookup(i,request){
 if(preferred!=='database'){
  try{
   const res=await caches.match(urls[i],{cacheName:version})
   if(res&&res.status===200){
    const entry={type:res.headers.get('Content-Type'),bytes:await res.arrayBuffer()}
    if(await valid(i,entry)){preferred='cache';return asResponse(entry)}
   }
  }catch{}
 }
 try{
  const record=await read(i)
  if(await valid(i,record)){preferred='database';return asResponse(record)}
 }catch{}
 return fetch(request)
}
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||req.headers.has('range'))return
 const url=new URL(req.url)
 if(url.origin!==self.location.origin)return
 url.search='';url.hash=''
 const i=urls.indexOf(url.href===root?home:url.href)
 if(i!==-1)e.respondWith(lookup(i,req))
})
