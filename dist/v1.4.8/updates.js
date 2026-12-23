'use strict'
// No network dependencies in the single-file edition.
const WinterUpdates=(()=>{
 const version=winterChanges[0].version
 const local=location.protocol==='file:'
 const worker=navigator.serviceWorker
 const installedKey='winter-blooms:opened:'+new URL('./',location.href).pathname
 let registration,ready=false,locked=false,busy=false,setup=false,queued=false
 let problem='',pending='',verifying=false,retryTimer,retries=0,probeTimer
 const standalone=!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches))
 const guidance=standalone?'Keep this app open until the offline check finishes.':'After adding the game to your Home Screen, open the icon online and wait for its own offline check.'
 let status=local?'Offline file':worker?'Preparing offline play…':'Offline play needs HTTPS and website storage.'
 const later=(a,b)=>a.localeCompare(b,'en',{numeric:true})>0
 const escape=s=>s.replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]))
 function list(entries){
  return entries.map(e=>'<section class="patch"><h3>Version '+escape(e.version)+'</h3><ul>'+e.items.map(line=>'<li>'+escape(line)+'</li>').join('')+'</ul></section>').join('')
 }
 function detail(){
  if(problem)return problem
  if(ready)return 'All game files passed the offline check here. '+(standalone?'You can play without a connection.':guidance)
  return worker?guidance:'Open the secure website in Safari with website storage enabled.'
 }
 function action(){return problem?'Repair offline copy':'Check for updates'}
 function updateStatus(s,why=''){
  status=s;problem=why
  for(const el of document.querySelectorAll('[data-winter-state]'))el.textContent=status
  for(const el of document.querySelectorAll('[data-winter-detail]'))el.textContent=detail()
  for(const el of document.querySelectorAll('[data-winter-check]'))el.textContent=action()
 }
 function badge(){
  return local?'':'<button class="winterBadge" onclick="WinterUpdates.history()" aria-label="Offline status and updates"><span data-winter-state aria-live="polite">'+escape(status)+'</span></button>'
 }
 function history(){
  modal('Game updates','<div class="patchBook"><p>Game version '+version+'</p><strong data-winter-state role="status">'+escape(status)+'</strong>'+
   (local?'<p>This copy works offline. Open the website for automatic updates.</p>':'<p data-winter-detail style="overflow-wrap:anywhere">'+escape(detail())+'</p>'+(worker?'<div class="actions">'+btn(action(),'WinterUpdates.check(true)','primary','data-winter-check')+'</div>':''))+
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
 function ask(){
  if(!worker||!worker.controller||locked||verifying)return
  verifying=true
  clearTimeout(probeTimer)
  probeTimer=setTimeout(()=>{verifying=false;if(!ready&&!locked&&!problem)interrupted()},105000)
  try{worker.controller.postMessage('winter:status')}catch{verifying=false}
 }
 function retry(){
  clearTimeout(retryTimer)
  if(retries<2&&navigator.onLine!==false)retryTimer=setTimeout(()=>{
   if(!locked&&!document.hidden)check()
  },[5000,18000][retries++])
 }
 function interrupted(m={}){
  if(locked)return
  const file=m.file?' ('+m.file+')':''
  const messages={
   space:'There isn’t enough space'+file+'. Free some device space and try again. Keep the game and its website data.',
   storage:'The browser could not save a file'+file+'. Check available storage and allow website data, then try again.',
   network:'The connection stopped'+file+'. Reconnect and try again. Saved files will be reused.',
   http:'The website returned '+m.code+file+'. Try again online. If this repeats, send Kevin this screen.',
   mismatch:'A file doesn’t match this release'+file+'. Try again online. If this repeats, send Kevin this screen.',
   older:'The website is serving an earlier release. Your current game is still installed.'
  }
  updateStatus(ready?'Update paused · current game ready offline':'Offline setup paused',messages[m.reason]||'The download stopped. Stay online and try again. Your saved garden is separate from this download.')
  retry()
 }
 function message(event){
  const m=event.data
  if(!m||!m.winter||locked||!event.source||event.source.scriptURL!==new URL('sw.js',location.href).href)return
  const active=event.source===worker.controller
  if(m.kind==='progress'){
   if(m.repair&&active)ready=false
   if(!active)pending=m.edition
   updateStatus((m.repair?'Repairing offline copy':later(m.edition,version)?'Updating':'Saving for offline play')+' · '+Math.floor(m.done*100/m.total)+'%')
  }
  if(m.kind==='failed'){
   if(active){ready=false;verifying=false;clearTimeout(probeTimer)}
   else pending=''
   interrupted(m)
  }
  if(m.kind!=='ready'||!active)return
  verifying=false;clearTimeout(probeTimer)
  if(later(m.edition,version))return gate(m.edition,m.historyNotes)
  if(version!==m.edition)return
  ready=true
  if(!pending||pending===version){
   pending='';clearTimeout(retryTimer);retries=0
   updateStatus('Ready offline · v'+version)
  }
  if(navigator.storage&&navigator.storage.persist&&standalone&&!setup){
   setup=true
   navigator.storage.persist().catch(()=>{})
  }
 }
 const bound=async promise=>{
  let timer
  try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Update timed out')),20000)})])}
  finally{clearTimeout(timer)}
 }
 const watched=new WeakSet()
 async function check(manual=false){
  if(locked||local||!worker)return
  if(manual){
   retries=0
   if(!verifying)updateStatus('Checking offline files…')
   ask()
  }
  if(busy){queued=true;return}
  busy=true
  try{
   const scope=new URL('./',location.href).href
   const found=await bound(worker.getRegistration(scope))
   if(!found||found.scope!==scope||(!found.active&&!found.installing&&!found.waiting)){
    registration=await bound(worker.register('./sw.js',{scope:'./',updateViaCache:'none'}))
   }else registration=found
   if(!watched.has(registration)){
    watched.add(registration);registration.addEventListener('updatefound',watch)
   }
   if(registration.installing)watch()
   else if(!registration.waiting&&navigator.onLine!==false){
    await bound(registration.update())
   }
   if(!registration.installing&&!registration.waiting&&!ready&&!problem)ask()
  }catch{
   if(!problem&&!locked&&!verifying){
    if(ready)updateStatus('Ready offline · check again online')
    else interrupted({reason:'network',file:'sw.js'})
   }
  }finally{busy=false;if(queued){queued=false;setTimeout(()=>check(),250)}}
 }
 function watch(event){
  const owner=event?event.target:registration
  const item=owner&&owner.installing
  if(!item||item.state==='activated'||watched.has(item))return
  watched.add(item)
  item.addEventListener('statechange',()=>{
   if(item.state==='redundant'&&!locked){
    pending=''
    if(!problem)interrupted()
   }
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
  worker.addEventListener('controllerchange',()=>{verifying=false;ask()})
  const resume=()=>{if(!document.hidden){ask();check()}}
  window.addEventListener('online',resume)
  window.addEventListener('pageshow',e=>{if(e.persisted)resume()})
  document.addEventListener('visibilitychange',resume)
  setInterval(()=>{if(!document.hidden){if(!ready)ask();check()}},60000)
  resume()
 }
 return {badge,history,check,start,gate}
})()
