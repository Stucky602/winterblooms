'use strict'
// No network dependencies in the single-file edition.
const WinterUpdates=(()=>{
 const version=winterChanges[0].version
 const local=location.protocol==='file:'
 const worker=navigator.serviceWorker
 const installedKey='winter-blooms:opened:'+new URL('./',location.href).pathname
 let registration,ready=false,locked=false,busy=false,setup=false,queued=false
 let status=local?'Offline file':worker?'Preparing offline play…':'Offline play needs HTTPS and website storage.'
 const later=(a,b)=>a.localeCompare(b,'en',{numeric:true})>0
 const escape=s=>s.replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]))
 function list(entries){
  return entries.map(e=>'<section class="patch"><h3>Version '+escape(e.version)+'</h3><ul>'+e.items.map(line=>'<li>'+escape(line)+'</li>').join('')+'</ul></section>').join('')
 }
 function updateStatus(s){
  status=s
  for(const el of document.querySelectorAll('[data-winter-state]'))el.textContent=status
 }
 function badge(){
  return local?'':'<button class="winterBadge" onclick="WinterUpdates.history()" aria-label="Offline status and updates"><span data-winter-state aria-live="polite">'+status+'</span></button>'
 }
 function history(){
  modal('Game updates','<div class="patchBook"><p>Installed version '+version+'</p><strong data-winter-state role="status">'+status+'</strong>'+
   (local?'<p>This copy works offline. Open the website for automatic updates.</p>':'<p>Open the Home Screen app while connected and wait for “Ready offline” before your first offline visit.</p><div class="actions">'+btn('Check for updates','WinterUpdates.check(true)','primary')+'</div>')+
   list(winterChanges)+'</div>')
 }
 function mark(v){
  try{localStorage.setItem(installedKey,v)}catch{}
 }
 function gate(next,entries,current=version,already=false){
  if(locked)return
  locked=true
  stopKitchen();stopReveal();stopDial();clearInterval(ambientTimer);stopMusic()
  if(!already&&!fail)save()
  const old=document.activeElement
  if(old)old.blur()
  const shield=document.createElement('div')
  shield.id='winterGate'
  shield.innerHTML='<section role="alertdialog" aria-modal="true" aria-labelledby="newTitle" class="winterPaper">'+
   '<header><i class="miniIcon" aria-hidden="true"></i><div><h2 id="newTitle">'+(already?'Your game is up to date':'An update is ready')+'</h2><small>Version '+escape(current)+' → '+escape(next)+'</small></div></header>'+
   '<div class="patchScroll" tabindex="0" aria-label="What changed">'+list(entries.filter(n=>later(n.version,current)&&!later(n.version,next)))+'</div>'+
   '<footer><p>'+(fail?'Your latest moves may be unsaved. Save a copy before continuing.':(lesson?'Practice and shared trays start over. Your garden is saved.':already?'Your garden is ready.':'Your garden is saved. Restart to keep playing.'))+'</p>'+
   '<div class="actions">'+(fail?btn('Save a copy','backup()'):'')+'<button id="winterRestart" class="primary">'+(already?'Continue':'Restart')+'</button></div></footer></section>'
  document.body.appendChild(shield)
  const behind=[app,$('overlay')]
  const prior=behind.map(el=>[el.hasAttribute('inert'),el.getAttribute('aria-hidden')])
  behind.forEach(el=>{el.setAttribute('inert','');el.setAttribute('aria-hidden','true')})
  document.body.classList.add('waitingUpdate')
  const restart=$('winterRestart')
  function trap(e){
   if(!shield.contains(e.target)||e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();restart.focus();return}
   if(e.key==='Tab'){
    const all=Array.from(shield.querySelectorAll('button,[tabindex]'))
    const i=(all.indexOf(document.activeElement)+(e.shiftKey?-1:1)+all.length)%all.length
    e.preventDefault();all[i].focus()
   }
   e.stopPropagation()
  }
  window.addEventListener('keydown',trap,true)
  restart.onclick=()=>{
   mark(next)
   if(!already){location.replace(new URL('./',location.href).href);return}
   window.removeEventListener('keydown',trap,true)
   behind.forEach((el,i)=>{
    if(!prior[i][0])el.removeAttribute('inert')
    if(prior[i][1]===null)el.removeAttribute('aria-hidden')
    else el.setAttribute('aria-hidden',prior[i][1])
   })
   shield.remove();document.body.classList.remove('waitingUpdate');locked=false
   if(old&&old.isConnected)old.focus()
   check()
  }
  restart.focus()
 }
 function ask(){if(worker&&worker.controller)worker.controller.postMessage('winter:status')}
 function message(event){
  const m=event.data
  if(!m||!m.winter||locked||!event.source||event.source.scriptURL!==new URL('sw.js',location.href).href)return
  if(m.kind==='progress')updateStatus((later(m.edition,version)?'Updating':'Saving for offline play')+' · '+Math.floor(m.done*100/m.total)+'%')
  if(m.kind==='failed')updateStatus(ready?'Update interrupted · will retry':'Offline copy incomplete · tap to retry')
  if(m.kind!=='ready'||event.source!==worker.controller)return
  if(later(m.edition,version))return gate(m.edition,m.historyNotes)
  if(version!==m.edition)return
  ready=true
  updateStatus('Ready offline · v'+version)
  if(navigator.storage&&navigator.storage.persist&&window.matchMedia&&
     (navigator.standalone||matchMedia('(display-mode: standalone)').matches)&&!setup){
   setup=true
   navigator.storage.persist().catch(()=>{})
  }
 }
 async function check(manual=false){
  if(locked||local||!worker)return
  if(busy){queued=true;return}
  busy=true
  if(manual)updateStatus('Checking for updates…')
  try{
   if(!registration){
    registration=await worker.getRegistration(new URL('./',location.href).href)
    if(!registration||registration.scope!==new URL('./',location.href).href){
     registration=await worker.register('./sw.js',{scope:'./',updateViaCache:'none'})
    }
    registration.addEventListener('updatefound',watch)
    if(registration.installing)watch()
   }
   if(!registration.installing){
    await registration.update()
    if(registration&&!registration.installing)ask()
   }
  }catch{
   updateStatus(ready?'Ready offline · check again online':'Offline copy unavailable · tap for details')
  }finally{busy=false;if(queued){queued=false;setTimeout(()=>check(),250)}}
 }
 function watch(event){
  const owner=event?event.target:registration
  const item=owner&&owner.installing
  if(!item||item.state==='activated')return
  item.addEventListener('statechange',()=>{
   if(item.state==='redundant'&&!locked){if(!owner.active&&owner===registration)registration=null;updateStatus(ready?'Update interrupted · will retry':'Offline copy incomplete · tap for details')}
   if(item.state==='activated')ask()
  })
 }
 function start(){
  if(local)return
  let last
  try{last=localStorage.getItem(installedKey)}catch{}
  if(!last&&disk&&!fail&&!JSON.parse(disk)._rev)last='1.1.0'
  if(last&&/^\d+\.\d+\.\d+$/.test(last)&&later(version,last))gate(version,winterChanges,last,true)
  else if(!last)mark(version)
  if(!worker)return
  worker.addEventListener('message',message)
  worker.addEventListener('controllerchange',ask)
  const resume=()=>{if(!document.hidden){ask();check()}}
  window.addEventListener('online',resume)
  window.addEventListener('pageshow',e=>{if(e.persisted)resume()})
  document.addEventListener('visibilitychange',resume)
  setInterval(()=>{if(!document.hidden)check()},60000)
  resume()
 }
 return {badge,history,check,start,gate}
})()
