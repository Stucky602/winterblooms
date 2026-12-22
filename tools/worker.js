// Generated builds prepend edition, historyNotes, files and fingerprint.
// The active worker always serves a single verified edition, never a partially downloaded one.
const scope=self.registration.scope
const prefix='winter-blooms:'+scope+':'
const name=prefix+edition+'-'+fingerprint
const url=file=>new URL(file,scope).href
const routes=new Map(Object.keys(files).map(file=>[url(file),file]))
const key=href=>href===scope?'index.html':routes.get(href)
const windows=()=>self.clients.matchAll({type:'window',includeUncontrolled:true})
async function tell(data){
 for(const w of await windows())if(w.url.startsWith(scope))w.postMessage({winter:true,edition,...data})
}
async function matches(res,digest){
 if(!res||res.status!==200||res.redirected)return false
 const bytes=await res.clone().arrayBuffer()
 const buf=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,'0')).join('')===digest
}
async function load(file,prior){
 const path=url(file)
 if(prior){
  const hit=await prior.match(path)
  if(await matches(hit,files[file]))return hit
 }
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),45000)
 try{
  const res=await fetch(path,{cache:'no-store',redirect:'error',signal:ctl.signal})
  if(!await matches(res,files[file]))throw Error('Incomplete file '+file)
  return res
 }finally{clearTimeout(timer)}
}
async function complete(cache){
 const keys=new Set((await cache.keys()).map(r=>r.url))
 return Array.from(routes.keys()).every(path=>keys.has(path))
}
async function prepare(repair=false){
 const cache=await caches.open(name)
 const prev=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name).pop()
 const prior=repair?cache:prev&&await caches.open(prev)
 const todo=Array.from(routes.values()),total=todo.length
 let done=0,failure
 async function fill(){
  while(todo.length&&!failure){
   const file=todo.shift()
   try{
    const res=await load(file,prior)
    await cache.put(url(file),res)
    done++
    if(done%5===0)await tell({kind:'progress',done,total})
   }catch(error){failure=error}
  }
 }
 await Promise.all(Array.from({length:4},fill))
 if(failure||!await complete(cache)){
  if(!repair)await caches.delete(name)
  await tell({kind:'failed'})
  throw failure||Error('Incomplete garden')
 }
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 // Reject a stale CDN response instead of downgrading a working installation.
 const older=(a,b)=>a.localeCompare(b,'en',{numeric:true})<0
 for(const k of await caches.keys())if(k.startsWith(prefix)&&older(edition,k.slice(prefix.length).split('-')[0])&&await (await caches.open(k)).match(url('index.html'))){
  const cached=await caches.open(k)
  if(await cached.match(url('__complete__')))throw Error('Newer garden already installed')
 }
 await prepare()
 await self.skipWaiting()
})()))
async function announce(){
 await tell({kind:'ready',historyNotes})
}
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.put(url('__complete__'),new Response(edition)).catch(()=>{})
 await self.clients.claim()
 await announce()
 // Retain the preceding release for other open windows until the following update.
 const obsolete=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name)
 for(const old of obsolete.slice(0,-1))await caches.delete(old)
})()))
let repairJob
self.addEventListener('message',event=>{
 if(event.data!=='winter:status')return
 event.waitUntil((async()=>{
  const cache=await caches.open(name)
  if(!await complete(cache)){
   if(!repairJob)repairJob=prepare(true).finally(()=>{repairJob=null})
   await repairJob
  }
  if(event.source)event.source.postMessage({winter:true,edition,kind:'ready',historyNotes})
 })())
})
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET')return
 const u=new URL(r.url)
 u.search='';u.hash=''
 const file=key(u.href)
 if(!file)return
 event.respondWith((async()=>{
  const cache=await caches.open(name)
  const hit=await cache.match(url(file))
  if(hit)return hit
  const res=await load(file)
  await cache.put(url(file),res.clone()).catch(()=>{})
  return res
 })())
})
