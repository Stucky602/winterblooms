// Exercise the generated release code with an in-memory CacheStorage and no external services.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..','dist'),scope='https://example.invalid/gift/'
const stores=new Map(),messages=[]
const caches={
 keys:async()=>Array.from(stores.keys()),
 delete:async k=>stores.delete(k),
 open:async k=>{
  if(!stores.has(k)){
   const data=new Map()
   stores.set(k,{
    data,put:async (url,r)=>data.set(url,r.clone()),keys:async()=>Array.from(data.keys(),url=>({url})),match:async url=>data.get(url)?.clone()
   })
  }
  return stores.get(k)
 }
}
let broken=false,network=true,requests=0
const fetched=[]
const site=async url=>{
 requests++
 assert(url.startsWith(scope))
 assert.notEqual(url,scope+'index.html','A host may redirect this URL')
 fetched.push(url)
 if(!network)throw Error('Disconnected')
 if(broken&&url.endsWith('boards.js'))return new Response('missing puzzle file')
 const bytes=fs.readFileSync(path.join(root,url.slice(scope.length)))
 return new Response(url.endsWith('.js')?bytes.toString().replace(/\n/g,'\r\n'):bytes)
}
const client={url:scope,postMessage:m=>messages.push(m)}
function worker(){
 const events={}
 const self={registration:{scope},clients:{matchAll:async()=>[client],claim:async()=>{}},addEventListener:(name,fn)=>events[name]=fn,skipWaiting:async()=>{}}
 const context={self,caches,URL,crypto:require('node:crypto').webcrypto,TextDecoder,TextEncoder,AbortController,setTimeout,clearTimeout,Response,fetch:site}
 vm.createContext(context)
 vm.runInContext(fs.readFileSync(path.join(root,'sw.js'),'utf8'),context)
 function deliver(name,extra={}){
  let response
  const receive=p=>{response=p}
  events[name]({...extra,waitUntil:receive,respondWith:receive})
  return response
 }
 const get=file=>deliver('fetch',{request:{url:scope+file,method:'GET'}})
 return {deliver,get,files:vm.runInContext('Object.keys(files)',context),name:vm.runInContext('name',context)}
}
async function test(){
 const w=worker()
 await caches.open('unrelated')
 broken=true
 await assert.rejects(w.deliver('install'),/mismatch/)
 const partial=[...stores.get(w.name).data.keys()]
 assert(partial.length>0&&!partial.includes(scope+'__complete__'))
 assert(!messages.some(m=>m.kind==='ready'))
 assert(messages.at(-1).file.endsWith('boards.js'))
 broken=false;fetched.length=0
 await w.deliver('install');await w.deliver('activate')
 assert(!partial.some(url=>fetched.includes(url)),'Downloaded a verified file again')
 network=false;requests=0
 for(const file of ['', 'index.html?launch=1',...w.files]){
  const res=await w.get(file)
  assert(res?.ok,file)
  assert(fs.readFileSync(path.join(root,file.split('?')[0]||'index.html')).equals(Buffer.from(await res.arrayBuffer())))
 }
 assert.equal(requests,0)
 assert.equal(w.get('sw.js'),undefined);assert.equal(w.get('unrelated.html'),undefined)
 assert.equal(w.get('../other'),undefined)
 const removed=w.files.find(f=>f.endsWith('boards.js'))
 stores.get(w.name).data.delete(scope+removed)
 const check=()=>w.deliver('message',{data:'winter:status',source:client})
 await check()
 assert.equal(messages.at(-1).kind,'failed')
 assert.equal(messages.at(-1).file,removed)
 network=true
 await check()
 const other=w.files.find(f=>f.endsWith('slicer.webp'))
 stores.get(w.name).data.set(scope+other,new Response('wrong bytes'))
 fetched.length=0
 await check()
 assert.deepEqual(fetched,[scope+other])
 assert.equal(messages.at(-1).kind,'ready')
 stores.get(w.name).data.delete(scope+'index.html')
 network=false;requests=0
 await check()
 assert.equal(requests,0)
 assert.equal(messages.at(-1).kind,'ready')
 assert((await w.get('?offline=1')).ok)
 assert(stores.get(w.name).data.has(scope+removed))
 assert.equal(messages.at(-1).kind,'ready')
 assert(stores.has('unrelated'))
 console.log(w.files.length+'/'+w.files.length+' offline dependencies match. Missing file recovery, interrupted install, scope and launch paths passed.')
}
test().catch(e=>{console.error(e);process.exitCode=1})
