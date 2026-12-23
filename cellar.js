// Old saves identify each set of five by its delivery number. Keep that
// number for the sixth Bloom, including credit for every finished delivery.
const Cellar=(()=>{
 const machines=['Cider press','Cider jar','Copper still','Oak casks','Bottling bench']
 const gifts=[
  ['The little lantern','We hung a lantern from the red ribbon on the title screen. Tap it to come straight back here.'],
  ['Lamplight','We lit the lantern over the press. You can see the grain in the old oak again.'],
  ['Snowflakes','We stitched a row of gold snowflakes along the edge of the picnic blanket.'],
  ['Orchard lights','We wound a string of lights through the greenery on the title screen.'],
  ['The longest night','We saved a bottle for the two of you. Choose “A toast” to hear First Thaw.']
 ]
 const empty=()=>({door:0,n:[0,0,0,0,0],sent:[],drafts:{},last:0,duet:false,lesson:false})
 const five=[0,1,2,3,4],s=()=>d.cellar,eligible=()=>total()>=125,inside=()=>eligible()&&s().door===3
 const amount=x=>x.n.reduce((a,b)=>a+b,0)+x.sent.length
 const countAt=(x,i)=>x.n[i]+x.sent.filter(v=>v%5===i).length
 const earned=k=>!!(d.cellar&&five.every(i=>s().sent.includes(5*k+i)))
 const station=id=>id>=125?(id-125)%5:Math.floor(id/25)
 const row=id=>Math.floor((id>=125?id-125:id%25)/5)
 const boardFor=id=>id>=125?FREIGHT[id-125]:VAULT[id]
 const info=id=>OrchardLog[station(id)][row(id)]
 const title=id=>id>=125?info(id).name:info(id).parts[id%5]
 const subtitle=id=>id>=125?'Last tray in this row':info(id).name
 const slot=id=>'Tray '+(6*row(id)+(id>=125?6:id%5+1))+' / 30'
 const done=(x,id)=>id>=125?x.sent.includes(id-125):id%25<x.n[station(id)]
 function available(x,id){
  if(!Number.isInteger(id)||id<0||id>=150)return false
  if(done(x,id))return true
  const i=station(id),k=row(id)
  if(k&&!x.sent.includes((k-1)*5+i))return false
  if(id<125)return x.n[i]===id%25
  return x.n[i]===5*(k+1)&&(id<146||x.sent.includes(id-126))&&(id!==149||x.sent.length===24)
 }
 const canPlay=id=>inside()&&available(s(),id)
 function checked(data,raw){
  const x=empty()
  if(raw===undefined)return x
  const test=ok=>{if(!ok)throw Error('Incomplete orchard save')}
  const num=(i,max)=>Number.isInteger(i)&&i>=0&&i<=max
  test(raw&&num(raw.door,3)&&Array.isArray(raw.n)&&raw.n.length===5&&raw.n.every(n=>num(n,25))&&Array.isArray(raw.sent)&&num(raw.last,4))
  x.door=raw.door;x.n=raw.n.slice();x.last=raw.last
  test(!x.door||Garden.total(data)>=125)
  for(const id of raw.sent){
   const i=id%5,k=Math.floor(id/5)
   test(num(id,24)&&!x.sent.includes(id)&&x.n[i]>=5*(k+1)&&(!k||x.sent.includes(id-5))&&(id!==24||x.sent.length===24))
   x.sent.push(id)
  }
  for(const i of five)for(let k=1;k*5<x.n[i];k++)test(x.sent.includes(5*(k-1)+i))
  test(raw.drafts&&typeof raw.drafts==='object'&&!Array.isArray(raw.drafts))
  for(const [key,h] of Object.entries(raw.drafts)){
   const id=+key
   test(String(id)===key&&available(x,id))
   const g=Bloom.setup(boardFor(id))
   test(h&&Array.isArray(h.past)&&Array.isArray(h.future)&&h.past.length+h.future.length<=250)
   function snap(t){
    test(t&&g.valid(t.a)&&(t.r===-1||g.roots.includes(t.r))&&(done(x,id)||!g.valid(t.a,true)))
    return {a:t.a.slice(),r:t.r}
   }
   x.drafts[key]={...snap(h),past:h.past.map(snap),future:h.future.map(snap)}
  }
  x.duet=raw.duet===true;x.lesson=raw.lesson===true
  test(!x.duet||x.sent.length===25)
  test(x.door===3||(!amount(x)&&!Object.keys(x.drafts).length&&!x.lesson&&!x.last))
  if(raw.box!=null){test(x.door===0&&Garden.total(data)>=125);x.box=Hatch.checked(raw.box,test)}
  if(raw.secret!=null){test(x.door===3&&amount(x)===150);x.secret=Wall.checked(raw.secret,test)}
  return x
 }
 const face=i=>'<span class="mFace mFace'+i+'" aria-hidden="true"></span>'
 const key=(t,a,c='',extra='')=>btn(t,'Cellar.'+a,c,extra)
 const actions=html=>'<div class="actions">'+html+'</div>'
 const plate=(pic,desc)=>'<div class="cellarPic c'+pic+'" role="img" aria-label="'+desc+'"></div>'
 const sequence=i=>five.flatMap(k=>five.map(j=>i*25+k*5+j).concat(125+5*k+i))
 const next=i=>sequence(i).find(id=>!done(s(),id))
 const need=i=>i===4?five.find(j=>j!==4&&next(j)!==undefined):i-1
 function parked(){
  if(!inside())return []
  return five.map(next).filter(id=>canPlay(id)&&s().drafts[id]).map(id=>key(machines[station(id)]+' · '+title(id),'playTray('+id+')'))
 }
 function entry(){
  if(!eligible())return ''
  return key((inside()?face(s().last):'<span class="ringSeal"></span>')+'<span><b>'+(inside()?'Orchard cellar':'A hollow sound')+'</b><small>'+(inside()?amount(s())+' / 150 trays':'By the broom in the greenhouse')+'</small></span><strong>›</strong>','visit()','cellarLink')
 }
 function visit(stage=-1){
  if(!eligible())return
  if(inside())return home()
  if(stage===1&&s().door===0&&s().box&&Hatch.aligned(s().box)){
   delete s().box;s().door=1;save()
  }
  if((stage===2||stage===3)&&s().door===stage-1){s().door=stage;save()}
  if(inside())return home()
  return Hatch.open()
 }
 function home(){
  if(!inside())return
  const x=s(),n=amount(x)
  const cards=five.map(i=>{
   const id=next(i),label=!n&&i===4?'Advanced · Steady the bench':id===undefined?'Restored':!canPlay(id)?machines[need(i)]+' first':info(id).name
   return key(face(i)+'<span><b>'+machines[i]+'</b><small>'+label+'</small></span><strong>'+countAt(x,i)+'/30</strong>','room('+i+')','stationCard'+(id===undefined?' loaded':''))
  }).join('')
  const rowIndex=five.find(k=>!earned(k))
  const line=!n?'We’ve found the old orchard distillery. The press needs new slats and the still is missing a pipe. Where should we start?':n===150?Wall.clue():earned(3)?'For the last tray at each station, follow the apples from the press to the bottle.':'Finish row '+(rowIndex+1)+' at all five stations to earn a gift. Check the cellar book to see how close you are.'
  page('<section class="underground">'+toolbar('Orchard cellar<small>'+n+' / 150 trays</small>','Garden','hub(0)')+'<div class="orchardGrid"><div>'+Works.scene(x)+'<p>'+line+'</p>'+actions(key('Cellar book','book()')+(n===150?key('A toast','toast()','primary')+Wall.link():key('Practice root tips','practice(-1)','flat')))+'</div><div>'+cards+'</div></div></section>')
 }
 function room(i){
  if(!inside()||!five.includes(i))return
  const x=s(),id=next(i),n=countAt(x,i)
  x.last=i;save()
  const prime=id===undefined?key('Cellar book','book()'):canPlay(id)?key((x.drafts[id]?'Resume · ':'')+title(id),'playTray('+id+')','primary'):key('Go to the '+machines[need(i)].toLowerCase(),'room('+need(i)+')','primary')
  const rows=OrchardLog[i].map(({name},k)=>'<div class="buildRow"><span>'+name+'</span><div class="bolts">'+sequence(i).slice(6*k,6*k+6).map((v,p)=>{
   const yes=done(x,v)
   return canPlay(v)?key(yes?'✓':p===5?'✦':p+1,'playTray('+v+')',yes?'donePart':'nextPart','aria-label="'+(yes?'Replay ':'Play ')+title(v)+'"'):'<i aria-hidden="true">'+(p===5?'✦':'')+'</i>'
  }).join('')+'</div></div>').join('')
  page('<section class="underground">'+toolbar(machines[i]+'<small>'+n+' / 30 trays</small>','Cellar','Cellar.home()')+'<div class="orchardGrid"><div>'+Works.scene(x,i)+Works.branch(n)+actions(prime)+
   '<p>'+(id===undefined?'All done. Tap any check mark to play that tray again.':!canPlay(id)?'Finish the '+machines[need(i)].toLowerCase()+' before solving this last tray.':id>=125?'Solve the starred tray to finish this repair.':'Each row is one repair. Solve five trays to unlock the starred tray at the end.')+'</p>'+actions(key('Practice root tips','practice('+i+')','flat'))+'</div><div class="oakBoard">'+rows+'</div></div></section>')
 }
 function book(){
  if(!inside())return
  modal('Cellar book',five.map(k=>{
   const tally=five.filter(i=>s().sent.includes(5*k+i)).length
   return '<div class="cLine"><b>'+(earned(k)?gifts[k][0]:'Row '+(k+1)+' · '+tally+'/5')+'</b><p>'+(earned(k)?gifts[k][1]:'Complete this row at all five stations.')+'</p>'+five.map(i=>s().sent.includes(5*k+i)?'<details><summary>'+machines[i]+' · '+OrchardLog[i][k].name+'</summary>'+OrchardLog[i][k].note+'</details>':'').join('')+'</div>'
  }).join('')+actions(btn('Replay the carving','Hatch.replay()','flat')+(earned(4)?key('A toast','toast()','primary'):btn('Back','hide()'))))
 }
 function playTray(id){
  if(!canPlay(id))return
  s().last=station(id)
  play('p0-1',true,-1,{guest:true,cell:id})
 }
 function practice(i,back=-1){
  if(!inside())return
  play('p0-1',true,-1,{guest:true,cell:-1,shop:i,back})
 }
 function state(id,b){
  const fresh={a:Bloom.rootMap(b),r:-1,past:[],future:[]}
  if(id===-1)return fresh
  const x=s(),h=x.drafts[id]
  if(!h||Bloom.setup(b).valid(h.a,true))x.drafts[id]=fresh
  return x.drafts[id]
 }
 function leave(){
  const {cell,shop:i,back}=lesson
  if(cell!==-1)return room(station(cell))
  if(back>=0)return playTray(back)
  if(i>=0)return room(i)
  home()
 }
 function tools(id,complete,text,controls,msg){
  if(id===-1){
   if(complete)return ['<strong>Each tip touches just one square of its own plant.</strong>',btn('Again','restart()')+key('Done','leave()','primary')]
   const a=st.a
   if(!msg){
    if(a[1]===0)text='Tap the sprout in the top middle square to remove it. The 2 needs to grow down.'
    else if(a[3]===4)text='The 3 can’t reach the corner that way. Tap the sprout on the blue tip to remove it.'
    else if(a[3]===-1)text='Tap the 2, then the blue root tip just below it.'
    else if(a[3]===0&&a[7]===-1)text='Good. Grow the 3 down one square.'
    else if(a[6]===-1)text='Grow the 3 into the bottom left corner. It can touch the blue tip because it’s a different plant.'
    else text='Fill the remaining squares with the 4.'
   }
  }else if(complete)return ['<strong>Tray complete</strong>',key('Replay','playTray('+id+')')+key('See repair','show('+id+','+!!lesson.fresh+')','primary')]
  return [text,controls]
 }
 function wonTray(id){
  if(!lesson||lesson.cell!==id||!g.valid(st.a,true))return
  const x=s()
  if(id===-1){x.lesson=true;chime();return paint()}
  if(!canPlay(id))return
  const fresh=!done(x,id)
  lesson.fresh=fresh
  if(fresh){
   if(id<125)x.n[station(id)]++
   else x.sent.push(id-125)
  }
  delete x.drafts[id]
  save()
  paint();chime()
  if(still()||!document.querySelector)return show(id,fresh)
  const t=$('tray')
  t.classList.add('flowering')
  $('controls').dataset.key=''
  $('controls').innerHTML=key('Skip animation','show('+id+','+fresh+')')
  winTimer=setTimeout(()=>{winTimer=null;if(t===$('tray'))show(id,fresh)},620)
 }
 function look(id,fresh){
  const i=station(id),x=s(),v=id===149?-1:i
  const before={n:x.n.slice(),sent:x.sent.slice()}
  // Replay a particular repair without rewriting progress or moving
  // any other station back in time.
  const prior=row(id)*6+(id>=125?5:id%5)
  const at=q=>{
   before.n[i]=q-Math.floor(q/6)
   before.sent=x.sent.filter(a=>a%5!==i||Math.floor(a/5)<Math.floor(q/6))
   return Works.scene(before,v,false,prior+1)
  }
  const current=fresh?Works.scene(x,v,!still(),prior+1):at(prior+1)
  return '<div class="recap">'+current+'<div class="earlier" hidden>'+at(prior)+'</div>'+btn('See before','Cellar.compare(this)','flat rewind','aria-pressed="false"')+'</div>'
 }
 function compare(button){
  const box=button.parentNode,prev=box.querySelector('.earlier'),on=prev.hidden
  prev.hidden=!on
  box.firstElementChild.hidden=on
  button.textContent=on?'See after':'See before'
  button.setAttribute('aria-pressed',String(on))
 }
 function show(id,fresh){
  stopReveal()
  if(!inside()||!lesson||lesson.cell!==id||!g.valid(st.a,true))return
  const i=station(id),k=row(id),n=countAt(s(),i),v=next(i)
  const gift=fresh&&id>=125&&earned(k)
  const more=id===149?key('A toast','toast()','primary'):fresh&&canPlay(v)?key(v>=125?'Finish row':'Next tray','playTray('+v+')','primary'):key('Cellar','home()','primary')
  modal(!fresh?'Tray replayed':gift?gifts[k][0]:id>=125?'Repair complete':'Tray complete',
   look(id,fresh)+Works.branch(n,fresh&&!still())+'<div class="repairNote"><h2>'+title(id)+'</h2><p>'+(id>=125?info(id).note:subtitle(id)+' · '+slot(id))+'</p>'+
   (gift?'<p class="orchardGift">'+gifts[k][1]+'</p>':'')+(id===149?'<p class="secretClue">'+Wall.clue()+'</p>':'')+actions(key(machines[i],'room('+i+')')+more+(id===149?Wall.link():''))+'</div>')
 }
 function toast(){
  if(!inside()||!earned(4))return
  modal('The longest night',plate('Toast','Two small glasses of apple brandy beside the old orchard bottle.')+'<p>To Steve &amp; Shari. Who knew sweeping the greenhouse would be worth a toast?</p><p id="encore">A little music for the occasion?</p>'+actions(key('Cellar','home()')+key('Play First Thaw','listen()','primary')+Wall.link()))
 }
 function listen(){
  if(!earned(4))return
  s().duet=true;d.music=true;stopMusic(0);mediaKey='';nowPlaying=null
  audio();save()
  if($('encore')){
   $('encore').textContent='First Thaw is selected. Change the tune anytime in Settings.'
  }
 }
 // Keep the changing panes, harvested supper and paths intact. Only
 // expose the earned detail from each registered photographic insert.
 function insert(cls,w,h,d,soft=6){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><filter id="feather" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="'+soft+'"/></filter><path d="'+d+'" filter="url(#feather)"/></svg>'
  const url='url(data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+')'
  return '<span aria-hidden="true" class="inlay '+cls+'" style="-webkit-mask-image:'+url+';mask-image:'+url+'"></span>'
 }
 function cover(){
  if(!earned(0))return ''
  return (earned(3)?insert('fairyWire',512,360,'M7 6H437L433 51L478 90L504 88V210L472 217L412 130L374 54L329 31L183 23L93 59L75 126L15 151Z',6):'')+
   insert('orchardLamp',512,360,'M16 165L55 161L77 176L70 197L78 232L107 246L100 325L22 335L7 263L44 223L16 225Z',4)+
   key('','ride()','express','aria-label="Follow the lantern to the orchard cellar"')
 }
 function ride(){audio();home()}
 function stitching(){
  if(!earned(2))return ''
  return insert('winterWeave',576,352,'M-16 263L36 266L81 279L119 316L107 370H-16Z',5)+
    (earned(4)?insert('twoGlasses',576,352,'M168 165L192 82L280 77L343 132L375 180L445 159L471 77L550 70L570 175L568 211L602 248L593 348L242 347L155 290L147 233L164 198Z',6):'')
 }
 function bottle(){
  return earned(4)?insert('oldReserve',320,448,'M71 18L160 18L164 149Q203 184 193 249L241 247L252 361L222 409L30 425L18 367L5 308L-5 262L39 235L62 154Z',4):''
 }
 return {empty,checked,eligible,inside,parked,entry,visit,home,face,room,book,playTray,practice,state,leave,tools,wonTray,show,compare,listen,cover,ride,stitching,bottle,earned,machines,station,slot,title,subtitle,boardFor,canPlay,toast}
})()
