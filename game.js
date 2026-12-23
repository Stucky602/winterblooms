'use strict'
const G=Garden,$=id=>document.getElementById(id),app=$('app'),KEY='steve-shari-winter-1'
let d=G&&G.empty(),fail=false,tab=0,board,g,group,st,hintStep=0,focusBack=null
let disk=null
if(G)try{disk=localStorage.getItem(KEY);if(disk)d=G.checked(JSON.parse(disk))}catch(e){fail=true;$('warning').hidden=false}
const useCheckpoint=typeof GardenCheckpoint!=='undefined'&&/^https?:$/.test(location.protocol)&&!location.pathname.split('/').pop().startsWith('_')
function storeGarden(next){
 if(useCheckpoint)return GardenCheckpoint.write(next)
 const value=JSON.stringify(next)
 if(value!==disk){localStorage.setItem(KEY,value);disk=value}
}
function save(force=false){
 if(fail&&!force)return
 try{
  if(localStorage.getItem(KEY)!==disk)throw Error('Changed in another window')
  storeGarden(d)
  fail=false;$('warning').hidden=true}catch(e){fail=true;$('warning').hidden=false}
}
const total=()=>G.total(d),won=id=>d.wins.includes(id),count=t=>G.count(d,t),full=t=>G.full(d,t),available=t=>G.open(d,t)
const btn=(text,action,cls='',attrs='')=>'<button class="'+cls+'" onclick="'+action+'" '+attrs+'>'+text+'</button>'
const link=(label,fn,arg,c='',attrs='')=>btn(label,fn+"('"+arg+"')",c,attrs)
const meter=(a,b)=>'<span class="meter" aria-hidden="true">'+Bloom.range(b).map(k=>'<i class="'+(k<a?'grown':'')+'"></i>').join('')+'</span>'
function objectArt(i,source,style=''){
 return '<span class="pic" style="background-image:var(--'+source+');background-position:'+i%4*100/3+'% '+Math.floor((i%12)/4)*50+'%;'+style+'"></span>'
}
function picture(t,css='icon'){
 const n=count(t),i=+t.slice(1),shell='<span class="'+css+' artbox">'
 if(t[0]==='w')return shell+Rooms.render(i,Rooms.counts(d,i))+'</span>'
 if(t[0]==='p')return shell+construction(i,n)+'</span>'
 return shell+discovery(i,n)+'</span>'
}
let ctx
function tone(note,len=.18,delay=0,vol=.035,type='sine',fixed=false){
 if(!ctx||document.hidden||$('winterGate'))return
 // The first tap can arrive while iOS is still opening the effects context.
 if(ctx.state!=='running'){
  const engine=ctx,deadline=Date.now()+900
  try{engine.resume().then(()=>{
   if(ctx===engine&&engine.state==='running'&&Date.now()<deadline&&(d.sound||d.ambient))tone(note,len,delay,vol,type,fixed)
  }).catch(()=>{})}catch{}
  return
 }
 if(d.music&&!fixed)note+=tune()===2?7:d.waltz?5:3
 let o=ctx.createOscillator(),a=ctx.createGain(),at=ctx.currentTime+delay
 o.type=type;o.frequency.value=440*2**((note-69)/12);a.gain.setValueAtTime(.00001,at);a.gain.exponentialRampToValueAtTime(vol,at+.025)
 a.gain.exponentialRampToValueAtTime(.00001,at+len)
 o.connect(a);a.connect(ctx.destination);o.start(at);o.stop(at+len+.03)
}
function audio(){
 if(document.hidden||$('winterGate'))return
 musicSession(d.music||d.sound||d.ambient)
 const media=d.music&&useMedia()
 if(ctx&&ctx.state==='closed'){stopWeb(0);ctx=null;pendingSong=null}
 if(!ctx&&(d.sound||d.ambient||(d.music&&!media))){
  const Engine=window.AudioContext||window.webkitAudioContext
  if(Engine)try{ctx=new Engine()}catch{}
 }
 // Request playback in the tap itself, before any asynchronous loading.
 let wake
 if(ctx&&(ctx.state==='suspended'||ctx.state==='interrupted')){
  try{wake=Promise.resolve(ctx.resume()).catch(()=>false)}catch{wake=Promise.resolve(false)}
 }
 if(!d.music)stopMusic(.16,true)
 else if(media)playMedia()
 else if(ctx)score(wake)
 else if(typeof Audio==='function'){mediaOverride=true;playMedia()}
 else musicBlocked()
 air();syncMusic()
}
function chime(){if(d.sound)[60,64,67,72].forEach((v,i)=>tone(v,.9,i*.1,.06))}
function page(html){
 stopKitchen()
 stopReveal()
 hide();app.innerHTML=html;document.body.className=d.quiet?'quiet':'';window.scrollTo(0,0)
}
function modal(title,content){
 stopDial()
 if(winTimer!==null){stopReveal();paint()}
 if($('panel').classList)$('panel').classList.remove('wide')
 if($('overlay').hidden)focusBack=document.activeElement
 $('panel').innerHTML='<div class="row cap"><h2 id="dialogtitle">'+title+'</h2>'+btn('×','hide()','flat','aria-label="Close"')+'</div>'+content
 $('overlay').hidden=false;app.setAttribute('inert','');app.setAttribute('aria-hidden','true');$('panel').scrollTop=0;$('panel').querySelector('button').focus()
}
function hide(){
 stopDial()
 if($('overlay').hidden)return
 $('overlay').hidden=true;app.removeAttribute('inert');app.removeAttribute('aria-hidden')
 if(focusBack&&focusBack.isConnected)focusBack.focus()
}
$('overlay').onclick=e=>{if(e.target===$('overlay'))hide()}
document.addEventListener('keydown',e=>{
 if(!$('overlay').hidden){
  if(e.key==='Escape')hide()
  if(e.key==='Tab'){let a=Array.from($('panel').querySelectorAll('button:not(:disabled),input,select,textarea'));if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a[a.length-1].focus()}else if(!e.shiftKey&&document.activeElement===a[a.length-1]){e.preventDefault();a[0].focus()}}
 }else if($('tray')&&e.key==='Escape'){if(lesson&&lesson.wall&&g.valid(st.a,true))return Wall.finish();if(winTimer!==null)return lesson&&Number.isInteger(lesson.cell)?Cellar.show(lesson.cell,!!lesson.fresh):lesson&&Number.isInteger(lesson.light)?Lights.revealGlass(lesson.light,!!lesson.fresh):showWin(true,true);st.r=-1;paint()}
})
function snow(){return '<div class="sky" aria-hidden="true">'+Bloom.range(32).map(i=>'<i style="left:'+i*47%100+'%;animation-duration:'+(7+i%9)+'s;animation-delay:-'+i*.81+'s"></i>').join('')+'</div>'}
function cover(){return facade(d)}
function intro(){
 lesson=null
 const n=total(),resume=n||d.drafts[d.last],go=d.pending?(d.course?'Back to the kitchen':'Follow the footprints'):'Continue'
 const guide=showInstallLink(),badge=typeof WinterUpdates==='undefined'?'':WinterUpdates.badge()
 const action=btn('Step inside','audio();hub(0)')+(resume?btn(go,'enter()'):'')
 page('<section class="theater exterior'+(guide?' withGuide':'')+(badge?' hasOffline':'')+'"><div class="portrait" role="region" aria-label="Steve and Shari’s Winter of Blooms"><div class="coverArt">'+cover()+snow()+Cellar.cover()+'</div>'+musicKey()+'<div class="go">'+action+'</div><div class="under">'+(d.pending||n===250?'250 of 250 trays':resume?returnPlace().label+' · '+n+'/250':'Plant the first seeds of winter')+'</div></div>'+(guide?installButton():'')+badge+'</section>')
}
function enter(){
 audio()
 if(!total()&&!d.drafts[d.last])return hub(0)
 if(d.pending)return dinner()
 if(total()===250&&!d.last.startsWith('s')&&(!d.drafts[d.last]||!d.drafts[d.last].a.includes(-1)))return hub(2)
 if(total()===250&&won(d.last)&&full(d.last.split('-')[0])&&(!d.drafts[d.last]||!d.drafts[d.last].a.includes(-1)))return hub(2)
 const destination=returnPlace()
 if(destination.room)return roomView(destination.room,destination.k)
 play(destination.target)
}
function toolbar(title,back,act){return '<header class="top">'+btn(back,act,'flat')+'<div class="label">'+title+'</div>'+musicKey()+btn('Settings','settings()','flat')+'</header>'}
function lock(t){
 if(t[0]==='p')return 'Solve one tray at the potting bench.'
 let i=+t.slice(1)
 if(i<4)return ''
 if(i===6)return 'Solve five trays in the west wing and five in the kitchen garden.'
 return i===4?'Solve five trays at the climbing wall and five in the sunroom.':'Solve five trays in the root beds and five in the strawberry house.'
}
function entry(t){
 let a=BOARDS[t],n=count(t),i=+t.slice(1)
 let hint=t[0]==='w'?G.rules[i]:t[0]==='s'?'A hidden garden':(i<4?'Gentle':i<7?'Medium':i<10?'Tricky':'Hard')+' · Classic Bloom'
 let txt=available(t)?hint+' · '+n+'/'+a.length:lock(t)
 return link(picture(t)+'<span class="txt">'+G.name(t)+'<small>'+txt+'</small>'+meter(n,a.length)+'</span><span class="arrow">'+(full(t)?'✓':available(t)?'›':'')+'</span>','groupView',t,'entry '+(full(t)?'complete ':'')+(t[0]==='w'?'destination':'object'),available(t)?'':'disabled')
}
function greenhouse(){return Greenhouse.render(d)}
const roomTips=['Go around the fence','Reach the sunlight','Grow straight','Join the diamonds']
function paths(){
 const stops=roomTips.map((tip,i)=>{
  const t='w'+i,n=count(t)
  return link(picture(t,'landscape')+'<span class="sign">'+produce(i*5)+'<b>'+G.names[i].replace('The ','').replace(/^./,c=>c.toUpperCase())+'</b><span>'+tip+'</span></span>'+(n?'<span class="yield">'+n+'/25</span>':''),'groupView',t,'path path'+i)
 }).join('')
 return '<div class="routeTitle">'+(total()?'Growing rooms':'Choose a place to start')+'</div><div class="paths">'+stops+'</div>'+
 link('<span class="plantName"><span class="benchSign" aria-hidden="true">'+construction(0,5)+'</span>Classic Bloom</span><span>Potting bench · '+count('p0')+'/5 ›</span>','groupView','p0','classic')+
 '<div class="routeTitle">Beyond the first rooms</div><div class="grid">'+[4,5,6].map(i=>entry('w'+i)).join('')+'</div>'
}
function lessonLink(id){
 return btn('Try a demo',"startPractice("+tutorialFor(id)+",'"+id+"')",'flat')
}
function hub(i=tab){
 lesson=null
 tab=i
 let n=total(),body='',next=d.pending?(d.course?'Back to the kitchen':'Follow the footprints'):n===250?'Visit the house':n||d.drafts[d.last]?'Continue':''
 if(i===0)body=Cellar.entry()+paths()
 if(i===1)body='<p class="sub">Solve a Classic Bloom tray to add a piece. Take a closer look when you finish a project.</p><div class="grid">'+G.projects.map((_,j)=>entry('p'+j)).join('')+'</div>'
 if(i===2){
  const parked=parkedTrays()
  body=(n===250?btn(d.pending?'Back to the kitchen':'Return to the table','dinner()','primary'):'')+
   Lights.entry()+Cellar.entry()+journalIndex()+
   '<div class="note actions">'+(parked.length?btn('In progress · '+parked.length,'openParked()'):'')+btn('Share a tray','packetMenu()')+
   (n>0&&n<250?btn('Still to grow','winterList()'):'')+(n?btn('Look back','rewind()')+btn('Our winter','moments()'):'')+
   (available('s4')&&!d.seen.includes('s4')?btn('Look under the snow','discover(4)','primary'):'')+'</div>'+giftShelf()
  body+='<div class="note"><h2>From the path</h2>'+btn('See the greenhouse','outside()')+'</div>'
 }
 page('<div class="wrap greenhouse tab'+i+'">'+toolbar('Greenhouse<small>'+n+' / 250 trays</small>','Title','intro()')+'<div class="gardenBody"><div class="arrival"><div class="hero" role="region" aria-label="The greenhouse interior">'+greenhouse()+(next?btn(next,n===250?'dinner()':'enter()','resume'):'')+'</div><nav>'+['Grow','Projects','Journal'].map((l,j)=>btn(l,'hub('+j+')',i===j?'on':'','aria-pressed="'+(i===j)+'"')).join('')+'</nav>'+(i===0?Lights.entry():'')+(!n&&!i?'<p class="welcome">Welcome, Steve &amp; Shari! Pick a room to start growing, or try Classic Bloom at the potting bench.</p>':'')+'</div><div class="show">'+body+'</div></div></div>')
}
function discover(i){let t='s'+i;if(!available(t))return;if(!d.seen.includes(t))d.seen.push(t);save();groupView(t)}
function hiddenLink(t){
 let i=G.secrets.findIndex(s=>s[1]===t)
 return i<0||!full(t)?'':btn(d.seen.includes('s'+i)?G.secrets[i][0]:G.secrets[i][2],'discover('+i+')','flat')
}
let bed=0
function chooseBed(j){
 const focused=document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('pin')
 roomView(group,j)
 if(focused){let p=document.querySelector('.pin.picked');if(p)p.focus({preventScroll:true})}
}
function roomView(t,j){
 if(!available(t))return hub(0)
 group=t
 const i=+t.slice(1),q=Rooms.counts(d,i),last=d.last.split('-')
 if(j===undefined)j=last[0]===t?Math.floor((+last[1]-1)/5):q.findIndex(x=>x<5)
 bed=Math.max(0,j)
 const active=G.crops[i][bed],n=q[bed],arr=BOARDS[t].slice(5*bed,5*bed+5)
 const next=arr.find(b=>!won(b.id)&&G.allowed(d,b))
 const slots=arr.map((b,k)=>link(5*bed+k+1+(won(b.id)?' ✓':d.drafts[b.id]?' ·':''),'play',b.id,won(b.id)?'done':d.drafts[b.id]?'draft':'',G.allowed(d,b)?'':'disabled')).join('')
 const choose=G.crops[i].map((name,k)=>btn('<span class="plantName">'+produce(5*i+k)+(k+1)+' · '+name+'</span><span>'+q[k]+'/5</span>','chooseBed('+k+')',k===bed?'current':'','aria-pressed="'+(k===bed)+'"')).join('')
 const footer=n===5?'<span class="accent">Gathered</span>':next?link('Play tray '+next.id.split('-')[1],'play',next.id,'primary'):'<span class="accent">'+(249-total())+' more '+(total()===248?'tray':'trays')+' to open tray 25.</span>'
 page('<div class="wrap room">'+toolbar(G.name(t)+'<small>'+G.rules[i]+' · '+count(t)+' / 25</small>','Garden','hub(0)')+
 '<div class="roomBody"><div><div class="roomFrame">'+Rooms.render(i,q,bed,true)+'</div><div class="row mapnote"><span>Choose a bed.</span>'+lessonLink((next||arr[0]).id)+btn('View room','lookRoom()','flat')+'</div></div>'+
 '<section><div class="row"><h2>'+active+'<small>Bed '+(bed+1)+' · '+n+' / 5</small></h2>'+footer+'</div><div class="levels">'+slots+'</div>'+(t==='w6'&&bed===4&&total()<249?btn('Still to grow','winterList()','flat'):'')+'<div class="plots">'+choose+'</div>'+Lights.entry(i)+(n===5?harvestNote(i,bed):'')+(full(t)?btn('View harvest','reward()'):'')+'</section></div></div>')
}
function lookRoom(){
 const i=+group.slice(1),q=Rooms.counts(d,i)
 modal(G.name(group),'<div class="roomFrame">'+Rooms.render(i,q)+'</div><p>'+G.crops[i].map((name,k)=>name+' '+q[k]+'/5').join(' · ')+'</p>'+btn('Back','hide()'))
 $('panel').classList.add('wide')
}
function groupView(t){
 if(t[0]==='w')return roomView(t)
 if(!available(t))return hub()
 group=t
 let i=+t.slice(1),arr=BOARDS[t],n=count(t),next=arr.find(b=>!won(b.id)&&G.allowed(d,b)),info=t[0]==='w'?G.rules[i]:t[0]==='p'?'Classic Bloom':'Hidden trays'
 let detail=t[0]==='p'?(full(t)?G.projects[i][2]:'Next piece · '+buildNames[i].split('|')[n]):t[0]==='s'?(full(t)?G.secrets[i][3]:G.secrets[i][2]):'Each row grows one crop.'
 let grids=''
 for(let start=0;start<arr.length;start+=5){
  let row=arr.slice(start,start+5)
  if(t[0]==='w')grids+='<b>'+G.crops[i][start/5]+(row.every(b=>won(b.id))?' · Gathered':'')+'</b>'
  grids+='<div class="levels">'+row.map((b,j)=>link(start+j+1+(won(b.id)?' ✓':d.drafts[b.id]?' ·':''),'play',b.id,won(b.id)?'done':d.drafts[b.id]?'draft':'',G.allowed(d,b)?'':'disabled')).join('')+'</div>'
 }
 page('<div class="wrap narrow">'+toolbar(info,'Garden','hub('+(t[0]==='w'?0:t[0]==='p'?1:2)+')')+'<div class="lead">'+picture(t,'artbox')+'<div><h1>'+G.name(t)+'</h1><p class="accent">'+n+' / '+arr.length+'</p><p>'+detail+'</p>'+(next?link('Play tray '+next.id.split('-')[1],'play',next.id,'primary'):full(t)?btn('View reward','reward()'):'')+lessonLink((next||arr[0]).id)+'</div></div>'+hiddenLink(t)+grids+(t==='w6'&&total()<249?'<p>Finish all the other trays and projects to open tray 25.</p>':'')+(n?'':'<p class="startNote">'+(t[0]==='p'?'Pick any tray. Each one adds a piece to the '+G.name(t).toLowerCase()+'.':'Pick a tray to see what’s hiding here.')+'</p>')+'<p class="sub">A dot marks a tray in progress. You can replay any tray with a check mark.</p></div>')
}
function reward(){
 if(group==='s4')return snowdrop()
 if(group[0]==='w')return lookRoom()
 const t=group,i=+t.slice(1)
 modal(G.name(t),'<span id="work" class="workpiece '+(d.music?'turning':'')+'">'+picture(t,'icon big')+'</span>'+'<p>'+(t[0]==='p'?G.projects[i][2]:t[0]==='s'?G.secrets[i][3]:'Gathered '+G.crops[i].join(', ')+'.')+'</p>'+hiddenLink(t)+workAction(t)+(t==='p3'?btn('See the suncatcher','outside()'):'')+(t==='p6'?btn('Choose music','settings()'):'')+(t==='s4'?'<p>Happy holidays, Steve and Shari. There’s already a little green showing through.</p>':''))
}
function snowdrop(){
 if(!full('s4'))return
 modal('First snowdrop',Rooms.render(7,[5,5,5,5,5])+'<p>While you were inside, the first snowdrop opened. And look who came for the crumbs.</p>'+btn('Return to the table','dinner()','primary'))
 $('panel').classList.add('wide')
}
function outside(){
 page('<div class="theater exterior"><div class="portrait"><div class="coverArt">'+cover()+snow()+Cellar.cover()+'</div>'+musicKey()+'<div class="go">'+btn('Garden','hub(2)')+'</div></div></div>')
}
function letter(){
 d.letter=true
 save()
 modal('What up Big Dawg and <span class="salutation">Mrs Big Dawg!</span>', '<div class="letter"><p>I heard you liked my games but specifically were enjoying bloom, so I decided to make you a whole game around it as a treat.</p><p>Happy holidays to you both,<br><span class="signature">Kevin</span></p></div>')
}
function settings(){
 const option=(key,name,on=d[key])=>btn('<span>'+name+' </span><b>'+(on?'on':'off')+'</b>',"toggle('"+key+"')",'setting','id="pref-'+key+'" aria-pressed="'+on+'"')
 const music=full('p6')||Cellar.earned(4)?btn('<span>Tune </span><b>'+(d.cellar.duet?'First Thaw':d.waltz?'Waltz':'Snowfall')+'</b>',"toggle('waltz')",'setting melody','id="pref-waltz"'):''
 modal('Settings',soundCard()+'<div class="preferences">'+option('sound','Effects')+option('ambient','Garden sounds')+option('music','Music')+music+option('quiet','Motion',!d.quiet)+'</div>'+ '<div class="note"><p>Your garden saves on this device. To move it, choose Save a copy here, then Load a copy on the other device.</p><div class="actions">'+btn('Save a copy','backup()')+(hasPrevious()?btn('Save previous garden','backup(true)'):'')+'<label class="btn">Load a copy<input type="file" accept=".json" onchange="restore(this)" style="width:1px;opacity:0"></label></div></div>'+installButton()+'<div class="note"><small>Steve &amp; Shari’s Winter of Blooms · v'+(typeof winterChanges==='undefined'?'1.4.1':winterChanges[0].version)+'</small></div>'+(typeof WinterUpdates==='undefined'?'':btn('Game updates','WinterUpdates.history()','patchLink'))+btn('Return to title','intro()','flat'))
}
function toggle(key){
 if(key==='waltz'&&Cellar.earned(4)){
  if(d.cellar.duet){d.cellar.duet=false;d.waltz=false}
  else if(full('p6')&&!d.waltz)d.waltz=true
  else d.cellar.duet=true
 }else d[key]=!d[key];document.body.className=d.quiet?'quiet':'';audio();save();const y=$('panel').scrollTop;settings();$('panel').scrollTop=y;$('pref-'+key).focus({preventScroll:true});if(key==='sound'&&d.sound)tone(72)}
function hasPrevious(){try{return !!localStorage.getItem(KEY+'-previous')}catch(e){return false}}
function backup(previous=false){
 const raw=previous?localStorage.getItem(KEY+'-previous'):JSON.stringify(d)
 const el=document.createElement('a');el.download=previous?'Winter-of-Blooms-previous.json':'Winter-of-Blooms-save.json';el.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
async function restore(input){
 if(!input.files.length)return
 try{
  let copy=G.checked(JSON.parse(await input.files[0].text()))
  if(!confirm('Replace your garden with this copy? You’ve finished '+total()+' of 250 trays here. The copy has '+G.total(copy)+'. You can save the previous garden from Settings.'))return
  try{
   if(localStorage.getItem(KEY)!==disk)throw Error('Changed in another tab')
   const recovery=disk||JSON.stringify(d)
   localStorage.setItem(KEY+'-previous',recovery)
   if(localStorage.getItem(KEY+'-previous')!==recovery)throw Error('Recovery failed')
   storeGarden(copy);d=copy;audio();fail=false;$('warning').hidden=true;intro()
  }catch(e){modal('Couldn’t replace the garden','<p>Your garden is unchanged. Close any other tabs running the game and check for free space before trying again.</p>')}
 }catch(e){modal('Couldn’t load that copy','<p>Choose the file you downloaded with Save a copy. Your garden is unchanged.</p>')}
}
function clueIcon(key){
 const path={
  tip:'<path d="M12 2v11m-5-7 5 5 5-5"/><circle cx="12" cy="17" r="4" fill="currentColor"/>',
  row:'<path d="M12 2V22 M2 12H22 M8 6L12 2 16 6 M8 18L12 22 16 18 M6 8L2 12 6 16 M18 8L22 12 18 16"/>',
  sun:'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5"/>',
  leaf:'<path d="M12 3L21 12 12 21 3 12Z" fill="currentColor"/>',
  wall:'<path d="M12 2V22" stroke-width="5"/>'
 }[key]
 return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
}
function instructions(b,all=false){
 let html=all||!b.mask||!total()?'<p>Tap a seed, then a square beside it. A 3 covers three squares, counting the seed. Fill the tray.</p>':''
 if(all)html+='<p>Grow from any part of a plant, up, down, left or right. Plants can turn, branch and touch. Even two plants with the same number stay separate.</p><p>Tap a sprout to remove it. The rest of the plant must stay connected to its seed.</p>'
 const rules=[
 ['wall','Grow around the red fence.','red'],
 ['sun','Each sun seed needs exactly one sun patch. Other plants stay in the shade.','sun'],
 ['row','Keep the plant marked with arrows in one row or column.',''],
 ['leaf','Cover both green diamonds with the same plant.','leaf'],
 ['tip','The blue root tip must touch exactly one square of its own plant.','tip']]
 rules.forEach(([icon,text,cls],i)=>{if(b.mask&(1<<i))html+='<p><span class="legend '+cls+'">'+clueIcon(icon)+'</span> '+text+'</p>'})
 if(all&&b.mask)html+='<p>If the tray looks full but the puzzle isn’t solved, check the marked squares. Tap Undo to try a different path.</p>'
 return html
}
function help(){
 const controls=$('controls').innerHTML
 const tip=controls.includes('onclick="hint()"')?' Tap Hint for a clue, then tap it again for a move.':controls.includes('Guide me')?' Tap Guide me to see the next move.':''
 modal('How to grow',instructions(board,true)+'<p>Dots show where you can grow next.'+tip+'</p>'+(lesson&&lesson.guest?'':btn('Playable demos','practiceMenu()'))+btn('Back to the tray','hide()','primary'))
}
function play(id,skip=false,practiceIndex=-1,guest=null){
 if(guest&&Number.isInteger(guest.light)&&!Lights.canPlay(guest.light))return
 const cellar=guest&&Number.isInteger(guest.cell),cid=cellar?guest.cell:-2
 if(cellar&&(!Cellar.inside()||cid!==-1&&!Cellar.canPlay(cid)))return
 const source=G.lookup[id]
 if(!source||!guest&&!G.allowed(d,source))return hub()
 lesson=guest||(practiceIndex<0?null:{id,i:practiceIndex,guide:true})
 const glass=guest&&Number.isInteger(guest.light),gid=glass?guest.light:-1
 const b=cellar?(cid<0?TIP_LESSON:Cellar.boardFor(cid)):glass?Lights.boardFor(gid):lesson&&!guest?lessons[practiceIndex]:source
 board=b;g=Bloom.setup(b);group=id.split('-')[0];hintStep=0;if(!lesson)d.last=id
 st=cellar?Cellar.state(cid,b):glass?(d.lights.drafts[gid]||(d.lights.drafts[gid]={a:Bloom.rootMap(b),r:-1,past:[],future:[]})):lesson?{a:Bloom.rootMap(b),r:-1,past:[],future:[]}:d.drafts[id]||(d.drafts[id]={a:Bloom.rootMap(b),r:-1,past:[],future:[]})
 if(!lesson&&full(group)&&!won(id))throw Error('Tray mismatch')
 const title=G.name(group),i=+group.slice(1),slot=+id.split('-')[1]
 const item=group[0]==='w'?G.crops[i][Math.floor((slot-1)/5)]:group[0]==='p'?buildNames[i].split('|')[won(id)?d.wins.slice(0,d.wins.indexOf(id)).filter(q=>q.split('-')[0]===group).length:Math.min(count(group),BOARDS[group].length-1)]:'A hidden garden'
 const glassRoom=Lights.index(gid),backGlass='Lights.room('+glassRoom+')'
 const glassTitle=gid===21?'The last star':gid===29?'Star frame':'Seven lights'
 const glassStep=glassRoom===7?'All four rules':gid>=22?'Tray 4 of 4':'Tray '+(gid%3+1)+' of 4'
 const bay=cellar?Cellar.station(cid):0,demo=cid===-1
 const practiceHeader=cellar?'<header class="top">'+btn('Back','Cellar.leave()','flat')+'<div class="label">'+(demo?'Root tip<small>Practice</small>':Cellar.machines[bay]+'<small>'+Cellar.slot(cid)+'</small>')+'</div>'+musicKey()+btn('Help','help()','flat')+'</header>':glass?'<header class="top">'+btn('Back',backGlass,'flat')+'<div class="label">'+glassTitle+'<small>'+glassStep+'</small></div>'+musicKey()+btn('Help','help()','flat')+'</header>':guest?'<header class="top">'+btn('Back','closePacket()','flat')+'<div class="label">Shared tray<small>'+packetCode(id)+'</small></div>'+musicKey()+btn('Help','help()','flat')+'</header>':lesson?'<header class="top">'+btn('Garden','hub(0)','flat')+'<div class="label">'+tutorialName(lesson.i)+'<small>Practice tray</small></div>'+musicKey()+btn('Demos','practiceMenu()','flat')+'</header>':''
 page('<div class="game">'+(practiceHeader||toolbar(title+'<small>Tray '+slot+' of '+BOARDS[group].length+(won(id)?' · Replay':'')+'</small>','Garden','hub(0)'))+'<div class="play"><div class="bench '+(gid===21?'starry':'')+'"><div class="art"></div><div id="tray" aria-label="Bloom planting tray" role="group"></div></div><div class="tools"><div id="tiny" class="icon med">'+(cellar?Cellar.face(demo?0:bay):glass?Lights.art(glassRoom):lesson?'':picture(group,'artbox'))+'</div><h2>'+(cellar?demo?'At the end of a branch':Cellar.title(cid):gid===21?'Light the paths':gid===29?'Grow the frame':glass?G.names[glassRoom]:lesson?'Try it here':item)+'</h2><div class="sub">'+(cellar?demo?'Practice here without changing your repairs.':Cellar.subtitle(cid):glass?G.rules[Math.min(6,glassRoom)]:lesson?'Your garden stays as you left it.':b.mask?G.rules[i]:'Classic Bloom')+'</div><div id="status" aria-live="polite"></div><div id="controls" class="actions"></div><div class="lesson">'+(gid===21?'<p>Count each numbered light as the first square in its path. Fill the tray.</p>'+instructions(b):guest?instructions(b):lesson?'<p>'+notes[lesson.i]+'</p>'+(lesson.i>0?instructions(b):''):instructions(b))+'</div><div class="actions">'+(cellar?demo?btn('Back','Cellar.leave()','flat'):btn('Practice root tips','Cellar.practice('+bay+','+cid+')','flat'):glass?btn('Seven lights','Lights.home()','flat'):guest?btn('Back to garden','closePacket()','flat'):lesson?btn('Go to my tray','leavePractice()','flat'):btn(group[0]==='w'?'Map':'Trays','groupView(group)','flat'))+btn('How to play','help()','flat')+(!lesson?btn('Practice','practiceMenu()','flat')+btn('Pass tray','packetMenu()','flat'):'')+'</div></div></div></div>')
 mountTray(b)
}
function mountTray(b){
 const tray=$('tray')
 tray.className=''
 if(tray.style.setProperty)tray.style.setProperty('--across',String(g.n))
 tray.style.gridTemplateColumns=tray.style.gridTemplateRows='repeat('+g.n+',1fr)'
 g.ids.forEach(i=>{
  const el=document.createElement('button');el.onclick=()=>tap(i)
  el.onkeydown=e=>{
   const j=i+({ArrowUp:-g.n,ArrowDown:g.n,ArrowLeft:-1,ArrowRight:1}[e.key]||0)
   if(j>=0&&j<b.c.length&&(Math.abs(i-j)===g.n||Math.abs(i-j)===1&&Math.floor(i/g.n)===Math.floor(j/g.n))){e.preventDefault();tray.children[j].focus()}
  }
  tray.appendChild(el)
 })
 paint()
}
function resize(){
 if(!$('tray'))return
 let cell=$('tray').clientWidth/g.n
 $('tray').style.fontSize=Math.round(cell*.38)+'px'
}
window.addEventListener('resize',resize)
function pos(i){return 'row '+(1+Math.floor(i/g.n))+', column '+(1+i%g.n)}
function remaining(r){return board.c[r]-g.group(st.a,r).length}
function plant(i,r,seed){
 const n=g.n,left=remaining(r)
 let paths=''
 for(let j of g.adj[i])if(st.a[j]===r){
  const x=j%n-i%n,y=Math.floor(j/n)-Math.floor(i/n)
  paths+='M50 50L'+(50+x*51)+' '+(50+y*51)
 }
 const stage=seed?(left?Math.min(2,seed-left-1):3):(left?0:1+g.roots.indexOf(r)%3)
 const position=(stage%2?'100%':'0%')+' '+(stage>=2?'100%':'0%')
 const star=board.id==='light-21'
 const slot=star?g.roots.filter(j=>!board.sun.seeds.includes(j)).indexOf(r):-1
 const lamp=slot>=0?Lights.art(Lights.positions[slot]):'<span class="sunOrb"></span>'
 const bloom=star?'<span aria-hidden="true" class="tile lamp '+(seed?'rootLamp':'bulb')+'">'+lamp+(seed?'<b>'+seed+'</b>':'')+'</span>':'<span aria-hidden="true" class="tile '+(seed?'bean':'sprout')+' stage'+stage+'" style="background-position:'+position+'">'+(seed||'')+'</span>'
 return bloom+'<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+paths+'" fill="none" stroke="#13230a" stroke-width="11"/><path d="'+paths+'" stroke="#afdc63" stroke-width="6"/></svg>'
}
function paint(msg='',suggest=-1,fresh=-1){
 stopReveal()
 let a=st.a,r=st.r,b=board,complete=g.valid(a,true),noSpace=!a.includes(-1)&&!complete
 let invalid=noSpace?g.roots.map(j=>g.constraint(j,g.group(a,j),true)).find(Boolean):''
 for(const i of g.ids){
  let cell=$('tray').children[i],owner=a[i],seed=b.c[i],mark='',desc='',flags=''
  if(b.tip===i){mark='<span class="mark tip">'+clueIcon('tip')+'</span>';desc+='. Root tip. It must touch exactly one square of its own plant.'}
  if(b.wall&&b.wall.includes(i)){
   const j=b.wall.find(x=>x!==i)
   desc+='. Fence '+(j===i+1?'right':j===i-1?'left':j>i?'below':'above')
   if(i<j)flags='<span class="fence '+(j===i+1?'right':'down')+'"></span>'
  }
  if(b.sun&&(b.sun.spots.includes(i)||b.sun.seeds.includes(i))){mark='<span class="mark sun">'+clueIcon('sun')+'</span>';desc+=seed?'. Sun seed':'. Sun patch'}
  if(i===b.row){mark='<span class="mark">'+clueIcon('row')+'</span>';desc+='. Arrows. Grow in one row or column.'}
  if(b.pair&&b.pair.includes(i)){mark='<span class="mark leaf">'+clueIcon('leaf')+'</span>';desc+='. Green diamond. Cover both diamonds with one plant.'}
  cell.className=(owner===r&&r>=0?'chosen ':'')+(owner<0&&r>=0&&!g.tryMove(a,r,i)?'target ':'')+(i===suggest?'suggest':'')
  cell.setAttribute('aria-pressed',String(owner>=0&&owner===r))
  cell.setAttribute('aria-label',pos(i)+'. '+(seed?'Seed '+seed+', '+remaining(i)+' left':owner<0?'Empty soil':'Sprout of '+pos(owner))+desc)
  const art=(owner<0?'':plant(i,owner,seed))+mark+flags
  if(cell.art!==art){
   cell.art=art
   cell.innerHTML=i===fresh?art.replace('class="tile ','class="tile new '):art
  }
 }
 let text=msg||invalid||(r<0?(b.id==='p0-1'&&!st.past.length?'Tap the 2 on the left. It needs one more square.':'Tap a numbered seed.'):remaining(r)?remaining(r)+' more '+(remaining(r)===1?'square':'squares')+' for this plant.':b.id==='p0-1'&&a[6]===-1&&remaining(3)===0?'The bottom left corner is cut off. Tap Undo.':'This plant is in bloom. Choose another seed.')
 let controls=btn('Undo','undo(false)','','id="undo" '+(st.past.length?'':'disabled'))+btn('Redo','undo(true)','','id="redo" '+(st.future.length?'':'disabled'))+btn('Restart','restart()')+btn('Hint','hint()')
 if(lesson&&Number.isInteger(lesson.cell)){
  ;[text,controls]=Cellar.tools(lesson.cell,complete,text,controls,msg)
 }else if(lesson&&Number.isInteger(lesson.light)){
  if(complete&&lesson.light===21){text='<strong>The star is lit</strong>';controls=btn('Replay','restart()')+btn('Christmas morning','Lights.dawn()','primary')}
  else if(complete){
   const id=lesson.light
   text='<strong>'+(id===29?'Star frame ready':id>=22?'Ornament hung':'Glass colored')+'</strong>'
   controls=btn('Replay','restart()')+(id===29?btn('Light the paths','Lights.playTray(21)','primary'):id>=22?btn('Seven lights','Lights.home()','primary'):btn('See ornament','Lights.room('+Lights.index(id)+')','primary'))
  }
 }else if(lesson&&lesson.wall){
  if(complete){text='Every seed is in bloom.';controls=''}
 }else if(lesson&&lesson.guest){
  if(complete){text='<strong>Tray complete</strong><small>Your garden is unchanged.</small>';controls=btn('Play again','restart()')+btn('Hand back','closePacket()','primary')}
 }else if(lesson){[text,controls]=practiceTools(complete,msg)}else if(complete){
  let q=count(group),size=BOARDS[group].length,finished=q===size
  text='<strong>'+(msg||'Tray complete')+'</strong><small>'+G.name(group)+' · '+q+' of '+size+'</small>'
  controls=btn('Undo','undo(false)','','id="undo" '+(st.past.length?'':'disabled'))+btn('Replay','restart()')+btn('See results','showWin(false,true)')+btn('Inspect','inspectWin()')+btn(d.pending?'Follow the footprints':finished?'Finish':group[0]==='w'&&Rooms.counts(d,+group.slice(1))[Math.floor((+board.id.split('-')[1]-1)/5)]===5?'Map':'Next','advance()','primary')
 }
 $('status').innerHTML=complete&&!lesson?'<span class="progressArt">'+picture(group,'icon')+'</span><span>'+text+'</span>':text
 let el=$('controls'),active=document.activeElement,which=active&&active.parentElement===el?active.textContent:null
 if(el.dataset.key!==controls){el.innerHTML=controls;el.dataset.key=controls;if(which){let f=Array.from(el.children).find(v=>v.textContent===which&&!v.disabled);if(f)f.focus({preventScroll:true})}}
 resize()
 save()
}
function snapshot(){return {a:st.a.slice(),r:st.r}}
function remember(){st.past.push(snapshot());if(st.past.length>250)st.past.shift();st.future=[];hintStep=0}
function undo(redo){
 let from=redo?'future':'past',to=redo?'past':'future'
 if(!st[from].length)return
 st[to].push(snapshot());Object.assign(st,st[from].pop());hintStep=0;if(d.sound)tone(redo?62:55,.2);paint()
}
function restart(){remember();st.a=Bloom.rootMap(board);st.r=-1;paint('Tray restarted. Tap Undo to bring your moves back.')}
function tap(i){
 if(g.valid(st.a,true))return
 let own=st.a[i]
 if(board.c[i]){st.r=i;hintStep=0;if(d.sound)tone(58+board.c[i]*2);return paint()}
 let error=g.tryMove(st.a,st.r,i)
 if(error){if(own>=0)st.r=own;return paint(error)}
 remember()
 if(own>=0){st.r=own;st.a[i]=-1}else st.a[i]=st.r
 let msg='',first=false
 if(g.valid(st.a,true)){
  if(lesson&&lesson.wall)return Wall.win(i)
  if(lesson&&Number.isInteger(lesson.cell))return Cellar.wonTray(lesson.cell)
  if(lesson&&Number.isInteger(lesson.light))return Lights.wonTray(lesson.light)
  if(lesson){chime();return paint('',-1,i)}
  first=!won(board.id)
  if(first){
   const before=Greenhouse.map(d)
   d.wins.push(board.id);harvestSound()
   let q=count(group),i=+group.slice(1)
   if(group[0]==='p')msg=buildNames[i].split('|')[q-1]+' added'
   if(group[0]==='w'){
    const j=Math.floor((+board.id.split('-')[1]-1)/5)
    msg=BOARDS[group].slice(j*5,j*5+5).every(b=>won(b.id))?G.crops[i][j]+' gathered':'Your garden has grown'
   }
   const after=Greenhouse.map(d)
   const planted=['peas','tomatoes','carrots','greens','berries','chard'].find(k=>!before[k]&&after[k])
   if(planted&&group[0]==='w')msg=({peas:'Peas are climbing the trellis',tomatoes:'Tomatoes planted behind the trellis',carrots:'Carrots planted on the right',greens:'Greens planted in the back bed',berries:'Strawberries hanging on the right',chard:'Ruby chard planted by the glass'})[planted]
   if(full(group))msg=G.name(group)+' complete'
   if(total()===250&&group[0]!=='s'){d.pending=true;msg='Two sets of footprints lead home.'}
   save()
   $('tiny').innerHTML=picture(group,'artbox')
  }else msg='Tray complete · Replay'
 }else if(d.sound)tone(own>=0?53:remaining(st.r)?65:72,.35)
 paint(msg,-1,i)
 if(g.valid(st.a,true))reveal(first)
}
function inspectWin(){
 if(full(group))return reward()
 if(group[0]==='w')return lookRoom()
 const piece=group[0]==='p'?buildNames[+group.slice(1)].split('|')[count(group)-1]:finds[+group.slice(1)][count(group)-1][0]
 modal(G.name(group),picture(group,'icon big')+'<p>'+piece+'</p>'+meter(count(group),BOARDS[group].length)+'<p>'+count(group)+' of '+BOARDS[group].length+' trays</p>'+btn('Back to the tray','hide()','primary'))
}
function advance(){
 if(d.pending)return dinner()
 if(full(group)){
  if(group==='s4'){hub(2);return reward()}
  hub(group[0]==='s'?2:group[0]==='p'&&group!=='p0'?1:0);return reward()
 }
 if(group[0]==='w'){const k=Math.floor((+board.id.split('-')[1]-1)/5);if(Rooms.counts(d,+group.slice(1))[k]===5)return roomView(group,k)}
 const local=group[0]==='w'?Math.floor((+board.id.split('-')[1]-1)/5):0
 let id=group[0]==='w'&&BOARDS[group].slice(local*5,local*5+5).find(b=>!won(b.id)&&G.allowed(d,b))
 id=id?id.id:G.next(d,group)
 if(id&&id.split('-')[0]===group)play(id);else hub()
}
function hintReason(i){
 const r=board.answer[i]
 if(board.tip===i)return 'A root tip ends a branch. Check that only one square of its plant touches it.'
 if(board.pair&&board.pair.includes(i))return 'Count the squares on the shortest path from one diamond to the other. Include both diamonds.'
 if(board.sun&&board.sun.spots.includes(i))return 'Which sun seed can reach the other patch? Leave that one free if you need it there.'
 if(board.row===r)return 'Look along the row and column of the seed with arrows. Which way has room?'
 let options=g.adj[i].filter(j=>st.a[j]===-1||remaining(st.a[j])>0)
 if(options.length===1)return 'Only one side of the marked square is still open.'
 if(remaining(r)===1)return 'A nearby plant has room for just one more square. Check where it could go.'
 return 'Look at '+pos(i)+'. Count how far the nearby seeds can reach.'
}
function hint(){
 const a=st.a,solution=board.answer,wrong=i=>a[i]>=0&&a[i]!==solution[i]
 if(g.ids.some(wrong)){
  let tip=g.ids.find(i=>wrong(i)&&!g.tryMove(a,st.r,i))
  if(tip===undefined)tip=g.ids.find(i=>!board.c[i]&&a[i]>=0&&g.ids.some(j=>wrong(j)&&a[j]===a[i])&&!g.tryMove(a,st.r,i))
  if(tip===undefined)return paint('Tap Undo to go back a step.')
  return paint('Take back the sprout at '+pos(tip)+'.',tip)
 }
 let can=i=>a[i]===-1&&!g.tryMove(a,solution[i],i)
 let i=board.id==='p0-1'&&can(6)?6:g.ids.find(j=>can(j)&&solution[j]===st.r)
 if(i===undefined)i=g.ids.find(can)
 if(i===undefined)return
 const r=solution[i],specific=hintStep++%2
 const msg=specific?'Choose the '+board.c[r]+' at '+pos(r)+'. Grow into '+pos(i)+'.':board.id==='p0-1'&&i===6?'The 1 is already in bloom. Only the 2 above can reach this corner.':hintReason(i)
 paint(msg,i)
}
function startGarden(){
 intro()
 if(useCheckpoint)WinterUpdates.start()
}
if(!G)app.innerHTML='<div class="notice">The puzzles didn’t load. Check your connection and try again. <button onclick="location.reload()">Try again</button></div>'
else if(useCheckpoint)GardenCheckpoint.start().then(startGarden)
else startGarden()
