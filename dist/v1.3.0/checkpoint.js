'use strict'
// LocalStorage gives immediate same-tab reads and detects concurrent edits.
// A second, independently committed checkpoint protects the last few moves
// when the browser exits before its localStorage writes reach disk.
const GardenCheckpoint=(()=>{
 let db,revision=0,lastText
 function open(){
  return new Promise((resolve,reject)=>{
   const request=indexedDB.open('winter-blooms-checkpoint',1)
   request.onupgradeneeded=()=>request.result.createObjectStore('gardens')
   request.onblocked=request.onerror=()=>reject(Error('Storage unavailable'))
   request.onsuccess=()=>resolve(request.result)
  })
 }
 function read(database){
  return new Promise((resolve,reject)=>{
   const request=database.transaction('gardens').objectStore('gardens').get(KEY)
   request.onerror=()=>reject(request.error)
   request.onsuccess=()=>resolve(request.result)
  })
 }
 async function recover(){
  if(fail)return
  const previous=disk&&JSON.parse(disk)
  revision=previous&&Number.isSafeInteger(previous._rev)?previous._rev:0
  const database=await open()
  const copy=await read(database)
  if(cancelled||fail||localStorage.getItem(KEY)!==disk)return
  db=database
  db.onversionchange=()=>{db.close();db=null}
  if(copy&&Number.isSafeInteger(copy._rev)&&copy._rev>revision){
   const recovered=G.checked(copy)
   if(disk)localStorage.setItem(KEY+'-previous',disk)
   const value=JSON.stringify(copy)
   localStorage.setItem(KEY,value)
   disk=value;revision=copy._rev;d=recovered
  }
  lastText=JSON.stringify(d)
 }
 let cancelled=false
 async function start(){
  let timer
  try{await Promise.race([recover(),new Promise(resolve=>{timer=setTimeout(()=>{cancelled=true;resolve()},1800)})])}
  catch{/* The original local save remains available if the optional store is blocked. */}
  finally{clearTimeout(timer)}
 }
 function write(next){
  const text=JSON.stringify(next)
  if(text===lastText&&disk)return
  const updated=Math.max(revision+1,Date.now())
  const record={...next,_rev:updated}
  const value=JSON.stringify(record)
  localStorage.setItem(KEY,value)
  disk=value;revision=updated;lastText=text
  if(!db)return
  try{
   let tx
   try{tx=db.transaction('gardens','readwrite',{durability:'strict'})}
   catch{tx=db.transaction('gardens','readwrite')}
   tx.objectStore('gardens').put(record,KEY)
  }catch{/* A successful primary save is still valid. */}
 }
 return {start,write}
})()
