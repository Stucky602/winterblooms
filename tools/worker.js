// Each generated worker includes the exact entry page and verified file inventory.
// Keep the archive in Settings. The updater can announce just this release,
// including on older clients that render the incoming notes verbatim.
const announcement=historyNotes[0].announceOnly?historyNotes.slice(0,1):historyNotes
const scope=self.registration.scope
const prefix='winter-blooms:'+scope+':'
const name=prefix+edition+'-'+fingerprint
const url=file=>new URL(file,scope).href
const routes=new Map(Object.keys(files).map(file=>[url(file),file]))
const key=href=>href===scope?'index.html':routes.get(href)
const marker=url('__complete__')
const windows=()=>self.clients.matchAll({type:'window',includeUncontrolled:true})
async function tell(data){
 try{
  for(const w of await windows())if(w.url.startsWith(scope))w.postMessage({winter:true,edition,...data})
 }catch{} // Closing a tab must not interrupt the download.
}
async function digest(bytes){
 const buf=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,'0')).join('')
}
function issue(reason,file,code){
 return Object.assign(Error(reason+' '+file),{reason,file,code})
}
async function failed(e){
 await tell({kind:'failed',reason:e.name==='QuotaExceededError'?'space':e.reason||'storage',file:e.file,code:e.code})
}
// Static files have one approved byte representation per release. Only normalize
// line endings if the resulting file matches the release digest exactly.
async function verified(res,file){
 if(!res||res.status!==200)return
 let data=await res.arrayBuffer()
 if(await digest(data)!==files[file]){
  if(!/\.(js|webmanifest|css)$/.test(file))return
  const text=new TextDecoder().decode(data)
  if(!text.includes('\r\n'))return
  data=new TextEncoder().encode(text.replace(/\r\n/g,'\n'))
  if(await digest(data)!==files[file])return
 }
 const type={js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',html:'text/html; charset=utf-8',webp:'image/webp',png:'image/png',ttf:'font/ttf'}
 return new Response(data,{headers:{'Content-Type':type[file.split('.').pop()]}})
}
async function download(file){
 // Some hosts redirect index.html to ./ or inject analytics. Use the known
 // page from the release so the offline navigation has no redirect or injection.
 if(file==='index.html'){
  const shell=await verified(new Response(entry),file)
  if(!shell)throw issue('mismatch',file)
  return shell
 }
 for(let attempt=0;attempt<3;attempt++){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),30000)
  try{
   const res=await fetch(url(file),{mode:'same-origin',cache:'no-store',signal:ctl.signal})
   if(res.status!==200)throw issue('http',file,res.status)
   const clean=await verified(res,file)
   if(!clean)throw issue('mismatch',file)
   return clean
  }catch(error){
   if(attempt===2||error.reason==='mismatch'||error.code===404||(self.navigator&&self.navigator.onLine===false))
    throw error.reason?error:issue('network',file)
  }finally{clearTimeout(timer)}
  await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)))
 }
}
const lookup=(cache,file)=>cache.match(url(file),{ignoreVary:true})
async function store(cache,file,res){
 try{await cache.put(url(file),res)}
 catch(e){throw issue(e.name==='QuotaExceededError'?'space':'storage',file)}
}
async function saved(cache,file){
 const hit=await lookup(cache,file)
 if(!hit)return
 try{return await verified(hit,file)}catch{return}
}
async function prepare(installing){
 const cache=await caches.open(name)
 let prior
 if(installing){
  // Only a previously completed edition may supply files. Keep it working
  // throughout the new download. Reuse verified pieces of this build too.
  for(const k of (await caches.keys()).reverse()){
   if(k===name||!k.startsWith(prefix))continue
   const old=await caches.open(k)
   if(!await old.match(marker))continue
   if(edition.localeCompare(k.slice(prefix.length).split('-')[0],'en',{numeric:true})<0)
    throw issue('older','sw.js')
   if(!prior)prior=old
  }
 }
 const todo=Object.keys(files),total=todo.length
 let done=0,failure,changed=false
 const fill=async()=>{
  while(todo.length&&!failure){
   const file=todo.shift()
   try{
    if(!await saved(cache,file)){
     if(!changed){changed=true;await tell({kind:'progress',done,total,repair:!installing})}
     const res=prior&&await saved(prior,file)||await download(file)
     await store(cache,file,res)
     if(!await saved(cache,file))throw issue('storage',file)
    }
    done++
    if((installing||changed)&&done%5===0)await tell({kind:'progress',done,total,repair:!installing})
   }catch(error){failure=failure||error}
  }
 }
 await Promise.all(Array.from({length:3},fill))
 if(failure)throw failure
 const keys=new Set((await cache.keys()).map(r=>r.url))
 for(const path of routes.keys())if(!keys.has(path))throw issue('storage',routes.get(path))
 if(installing||!await cache.match(marker))await cache.put(marker,new Response(edition))
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 try{await prepare(true);await self.skipWaiting()}
 catch(e){await failed(e);throw e}
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 await tell({kind:'ready',historyNotes:announcement})
 const obsolete=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name)
 for(const old of obsolete.slice(0,-1))await caches.delete(old)
})()))
let repairJob
self.addEventListener('message',event=>{
 if(event.data!=='winter:status')return
 event.waitUntil((async()=>{
  if(!repairJob)repairJob=prepare(false).catch(async e=>{await failed(e);return false}).finally(()=>{repairJob=null})
  if(await repairJob===false)return
  if(event.source)event.source.postMessage({winter:true,edition,kind:'ready',historyNotes:announcement})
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
  try{
   const cache=await caches.open(name)
   const hit=await saved(cache,file)
   if(hit)return hit
   const res=await download(file)
   try{await store(cache,file,res.clone())}catch(e){await failed(e)}
   return res
  }catch(e){
   await failed(e)
   // Allow a connected player to open the site even if storage is blocked.
   if(!e.reason||e.reason==='storage'||e.reason==='space')return fetch(r)
   throw e
  }
 })())
})
