'use strict'
// The seven shelves store packet indices. The star uses the first packet on
// each solved shelf as the name of that room's ornament.
const Lights=(()=>{
 const range=n=>Array.from({length:n},(_,i)=>i)
 const designs=['Pea pod','Tomato','Carrot','Strawberry','Pumpkin','Rosemary','Lemon','Christmas star']
 const picks=[[0,1,2,4],[0,1,2,3],[0,1,3,4],[0,1,3,4],[0,1,2,4],[0,1,2,4],[0,1,2,3]]
 const rules=[
  [[1,3,1],[1,2,3],[0,0,3]],
  [[0,3,0],[1,0,2],[1,2,1]],
  [[2,0,3],[1,1,3],[0,0,2]],
  [[0,1,0],[3,2,3],[1,2,1]],
  [[1,2,0],[4,1,3],[4,0,1]],
  [[4,2,3],[1,1,2],[3,0,2]],
  [[0,3,2],[4,0,1],[3,0,3]],
  [[3,0,2],[0,4,2],[4,2,5],[2,1,6],[5,3,4],[0,6,5],[3,3,6]]
 ]
 function fits([type,i,j],order){
  const k=order.indexOf(j)-order.indexOf(i),gap=Math.abs(k)
  return [k>0,k===1,gap===1,gap===2,gap>1,gap===3][type]
 }
 const language=[
  (a,b)=>'Place '+a+' before '+b+'.',
  (a,b)=>'Place '+a+' immediately before '+b+'.',
  (a,b)=>a+' and '+b+' sit side by side.',
  (a,b)=>'Leave one place between '+a+' and '+b+'.',
  (a,b)=>'Keep '+a+' and '+b+' apart. They can’t touch.',
  (a,b)=>'Leave two places between '+a+' and '+b+'.'
 ]
 const n=i=>i===7?7:4
 const solves=(i,o)=>rules[i].every(c=>fits(c,o))
 const empty=()=>({trays:[],done:[],orders:{},drafts:{},last:-1})
 const morning=s=>s.trays.includes(21)
 const values=[3,4,5,4,5,2,3]
 function starBoard(s){
  const b=GLASS[21],order=s.orders[7]
  let cursor=0
  const c=b.c.map((v,j)=>!v||b.sun.seeds.includes(j)?v:values[order[cursor++]])
  if(c.some((v,j)=>v!==b.c[j]))throw Error('Check ornament order')
  return {...b,c}
 }
 const lit=(s,i)=>s.done.includes(i)
 const ready=(s,i)=>i===7?range(7).every(j=>lit(s,j)):range(3).every(k=>s.trays.includes(3*i+k))
 const open=(data,i)=>i===7?Garden.total(data)===250&&!data.pending&&ready(data.lights,i):
  i>=0&&i<7&&range(5).some(k=>BOARDS['w'+i].slice(k*5,k*5+5).every(b=>data.wins.includes(b.id)))
 function checked(data,x){
  if(x===undefined)return empty()
  const s=empty()
  data.lights=s
  function check(ok){if(!ok)throw Error('Damaged ornament shelf')}
  check(x&&Array.isArray(x.trays)&&Array.isArray(x.done)&&x.orders&&x.drafts)
  for(const id of x.trays){
   check(Number.isInteger(id)&&id>=0&&id<=21&&!s.trays.includes(id)&&(id===21||open(data,Math.floor(id/3))))
   s.trays.push(id)
  }
  for(const [key,a] of Object.entries(x.orders)){
   const i=Number(key)
   check(String(i)===key&&Number.isInteger(i)&&open(data,i)&&ready(s,i)&&Array.isArray(a)&&a.length===n(i)&&range(n(i)).every(v=>a.includes(v)))
   s.orders[i]=a.slice()
   if(x.done.includes(i)){check(solves(i,a));s.done.push(i)}
  }
  check(x.done.length===s.done.length&&x.done.every(i=>s.done.includes(i)))
  s.done=x.done.slice()
  if(morning(s)||x.drafts[21])check(lit(s,7))
  for(const [key,h] of Object.entries(x.drafts)){
   const id=Number(key),b=GLASS[id]
   check(Number.isInteger(id)&&String(id)===key&&b&&open(data,Math.floor(id/3))&&h&&Array.isArray(h.past)&&Array.isArray(h.future)&&h.past.length+h.future.length<=250)
   const test=Bloom.setup(b)
   function copy(t){
    check(t&&test.valid(t.a)&&(t.r===-1||test.roots.includes(t.r))&&(s.trays.includes(id)||!test.valid(t.a,true)))
    return {a:t.a.slice(),r:t.r}
   }
   s.drafts[key]={...copy(h),past:h.past.map(copy),future:h.future.map(copy)}
  }
  if(Number.isInteger(x.last)&&open(data,x.last))s.last=x.last
  return s
 }
 const art=(i,part=3)=>'<span aria-hidden="true" class="bauble"><i style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%"></i>'+(part<3?'<i style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%;clip-path:inset('+(3-part)*33.333+'% 0 0)"></i>':'')+'</span>'
 const amount=(s,i)=>s.trays.filter(x=>Math.floor(x/3)===i).length
 function entry(i=-1){
  const s=d.lights
  if(i>=0&&!open(d,i))return ''
  const available=range(7).filter(j=>open(d,j))
  if(!available.length)return ''
  const j=i>=0?i:open(d,7)?7:(available.find(k=>!lit(s,k))||0)
  const title=i<0?'Seven lights':designs[i]+' ornament'
  const copy=i<0?(morning(s)?'Christmas morning':lit(s,7)?'Light the last star':open(d,7)?'Hang the seven ornaments':s.done.length+' / 7 ornaments · Optional'):lit(s,i)?'View the shelf':ready(s,i)?'Sort the packets':amount(s,i)+' / 3 clues'
  return btn(art(j,i>=0?amount(s,j):3)+'<span><b>'+title+'</b><small>'+copy+'</small></span><strong>›</strong>',i<0?'Lights.home()':'Lights.room('+i+')','lightLink')
 }
 function shell(title,sub,back,html){
  lesson=null
  page('<div class="wrap lights">'+toolbar(title+'<small>'+sub+'</small>',back?'Lights':'Garden',back?'Lights.home()':'hub(0)')+html+'</div>')
 }
 function home(){
  const s=d.lights
  const rows=range(7).map(i=>{
   if(open(d,i))return entry(i)
   return btn(art(i)+'<span><b>'+G.names[i]+'</b><small>'+(available('w'+i)?'Gather one crop':'Open this room first')+'</small></span>',available('w'+i)?'roomView(\'w'+i+'\')':'hub(0)','lightLink unlit')
  })
  const end=open(d,7)?btn(art(7)+'<span><b>'+(morning(s)?'Christmas morning':'The last star')+'</b><small>'+(morning(s)?'Breakfast for two':lit(s,7)?'Light the paths':'Hang the ornaments')+'</small></span>',morning(s)?'Lights.dawn()':lit(s,7)?'Lights.playTray(21)':'Lights.order(7)','lightLink'):
   '<p class="sub">A star waits for all seven ornaments and a visit to the dinner table.</p>'
  shell('Seven lights',s.done.filter(i=>i<7).length+' of 7 ornaments',false,
   '<div class="glassHome"><div><h2>The gazebo</h2>'+Pavilion.render(s)+'<p>'+(morning(s)?'The Christmas star shines above the table.':s.done.length?Pavilion.items[Math.min(6,s.done.length-1)][0]:'A bare floor and a roof of almond tiles.')+'</p>'+end+'</div><section><p>Gather one crop in a room to find its ornament. Solve three Bloom trays, then sort the seed packets. Each shelf adds something to the gazebo.</p>'+rows.join('')+'</section></div>')
 }
 const name=(i,v)=>i===7?name(v,d.lights.orders[v][0]):G.crops[i][picks[i][v]]
 const clue=(i,k)=>{const [r,a,b]=rules[i][k];return language[r](name(i,a),name(i,b))}
 function room(i){
  if(!open(d,i))return home()
  const s=d.lights
  s.last=i;save()
  if(lit(s,i))return order(i)
  const steps=range(3).map(k=>{
   const id=i*3+k,earned=s.trays.includes(id)
   return btn('<b>'+(earned?'✓':k+1)+'</b><span>'+(earned?clue(i,k):s.drafts[id]?'Resume tray '+(k+1):'Grow a '+(k+4)+' × '+(k+4)+' tray')+'</span>','Lights.playTray('+id+')','lightStep')
  })
  shell(designs[i],G.rules[i],true,'<section class="shelfPuzzle"><div class="glassPrize">'+art(i,amount(s,i))+'</div><h2>'+G.names[i]+'</h2><p>Each Bloom tray colors the glass and reveals one clue.</p>'+steps.join('')+'<div class="actions">'+(ready(s,i)?btn('Sort the packets','Lights.order('+i+')','primary'):'')+btn('Garden','hub(0)')+'</div></section>')
 }
 function playTray(id){
  const i=Math.floor(id/3)
  if(!open(d,i)||id===21&&!lit(d.lights,7))return home()
  d.lights.last=i
  play('w'+Math.min(i,6)+'-1',true,-1,{guest:true,light:id})
 }
 function wonTray(id){
  const s=d.lights,i=Math.floor(id/3),first=!s.trays.includes(id)
  if(first)s.trays.push(id)
  save();paint();chime()
  if(document.querySelector&&!still()){
   const tray=$('tray')
   tray.classList.add('flowering')
   for(const j of g.ids)tray.children[j].style.setProperty('--wait',((j%g.n+Math.floor(j/g.n))*.03)+'s')
   $('status').innerHTML='<strong>Tray complete</strong>'
   $('controls').dataset.key=''
   $('controls').innerHTML=btn('Skip animation','Lights.revealGlass('+id+','+first+')')
   winTimer=setTimeout(()=>{if($('tray')===tray)revealGlass(id,first)},780)
   return
  }
  revealGlass(id,first)
 }
 function revealGlass(id,first){
  stopReveal()
  if(!lesson||lesson.light!==id||!g.valid(st.a,true))return
  const s=d.lights,i=Math.floor(id/3)
  paint()
  if(id===21)return modal('The star is lit','<div class="glassWin"><div class="glassPrize">'+art(7)+'</div><p>All seven ornaments glow. Through the glass, the sky is turning pink.</p><div class="actions">'+btn('See tray','hide()')+btn('Christmas morning','Lights.dawn()','primary')+'</div></div>')
  modal(first?'A clue in the glass':'Clue found','<section class="glassWin"><div class="glassPrize">'+art(i,amount(s,i))+'</div><h2>'+clue(i,id%3)+'</h2><p>'+amount(s,i)+' of 3 clues · '+designs[i]+'</p><div class="actions">'+btn('See tray','hide()')+btn(ready(s,i)&&!lit(s,i)?'Sort the packets':'See clues',ready(s,i)&&!lit(s,i)?'Lights.order('+i+')':'Lights.room('+i+')','primary')+'</div></section>')
 }
 let current=-1,selected=-1,undoStack=[],redoStack=[],tip=0
 function order(i){
  if(!open(d,i)||!ready(d.lights,i))return home()
  const s=d.lights
  current=s.last=i;selected=-1;undoStack=[];redoStack=[];tip=0
  if(!s.orders[i])s.orders[i]=range(n(i))
  save()
  const won=lit(s,i)
  shell(i===7?'The last star':'Seed shelf',i===7?'Seven ornaments':designs[i],true,
   '<section class="shelfPuzzle"><p>'+(won?'In place for the winter.':i===7?'Each ornament takes the name of the first packet on its shelf. Swap two ornaments at a time. Read places 1 to 7 in order.':'Tap two seed packets to swap them. Read the shelf from left to right.')+'</p><div class="packRow" id="packRow"></div><p id="clueInfo" role="status"></p><div class="actions">'+(won?btn(i===7?'Light the paths':'See the lights',i===7?'Lights.playTray(21)':'Lights.home()','primary'):btn('Undo','Lights.history(false)','','id="glassUndo"')+btn('Redo','Lights.history(true)','','id="glassRedo"')+btn('Reset','Lights.reset()')+btn('Hint','Lights.hint()')+btn(i===7?'Hang them':'Check shelf','Lights.check()','primary'))+'</div><ol class="clueList">'+rules[i].map((_,k)=>'<li>'+clue(i,k)+'</li>').join('')+'</ol>'+(i===7?btn('See the seven shelves','Lights.notes()','flat'):btn('Back to the lights','Lights.home()','flat'))+'</section>')
  draw()
 }
 function draw(message='',focus=-1){
  const i=current,s=d.lights,won=lit(s,i)
  $('packRow').innerHTML=s.orders[i].map((v,k)=>{
   const item='<b>'+(k+1)+'</b>'+(i===7?art(v):produce(5*i+picks[i][v]))+'<span>'+name(i,v)+(i===7?' · '+values[v]:'')+'</span>'
   return won?'<div class="packetTile">'+item+'</div>':btn(item,'Lights.swap('+k+')','packetTile','aria-pressed="'+(k===selected)+'" aria-label="Place '+(k+1)+', '+(i===7?designs[v]+' ornament, ':'')+name(i,v)+'"')
  }).join('')
  if(!won){$('glassUndo').disabled=!undoStack.length;$('glassRedo').disabled=!redoStack.length}
  $('clueInfo').textContent=message
  if(focus>=0)$('packRow').children[focus].focus({preventScroll:true})
 }
 function change(next){
  const s=d.lights
  undoStack.push(s.orders[current]);redoStack=[];selected=-1;tip=0
  s.orders[current]=next;save()
 }
 function swap(k){
  if(lit(d.lights,current))return
  const a=d.lights.orders[current].slice()
  if(selected===k){selected=-1;return draw('',k)}
  if(selected<0){selected=k;return draw('Choose a second place.',k)}
  const j=selected
  a[j]=a[k];a[k]=d.lights.orders[current][j];change(a);draw('',k)
 }
 function history(redo){
  const from=redo?redoStack:undoStack,to=redo?undoStack:redoStack
  if(!from.length||lit(d.lights,current))return
  to.push(d.lights.orders[current]);d.lights.orders[current]=from.pop()
  selected=-1;tip=0;save();draw()
 }
 function reset(){if(!lit(d.lights,current)){change(range(n(current)));draw('Back to the start. Undo restores your order.')}}
 function notes(){
  modal('The first packet','<p>Read the first packet of each shelf to find the name used in the clues.</p>'+range(7).map(i=>'<div class="keyShelf">'+art(i)+'<span><b>'+designs[i]+'</b><small>'+d.lights.orders[i].map(v=>name(i,v)).join(' · ')+'</small></span></div>').join('')+btn('Back to the star','hide()','primary'))
 }
 function solve(i,test=rules[i]){
  const out=[]
  function visit(p){
   if(p.length===n(i)){if(test.every(c=>fits(c,p)))out.push(p);return}
   for(let j=0;j<n(i);j++)if(!p.includes(j))visit([...p,j])
  }
  visit([]);return out
 }
 function hint(){
  const i=current,a=d.lights.orders[i]
  if(solves(i,a))return draw('All the clues fit. You can finish now.')
  if(!tip++){
   const j=rules[i].findIndex(c=>!fits(c,a))
   return draw('Look at clue '+(j+1)+'. '+clue(i,j))
  }
  const answer=solve(i)[0],k=a.findIndex((v,j)=>answer[j]!==v)
  draw('Try '+name(i,answer[k])+' in place '+(k+1)+'.')
 }
 function check(){
  const s=d.lights,i=current
  if(lit(s,i))return
  if(!solves(i,s.orders[i]))return draw('Some clues still need work. Hint can point to one.')
  s.done.push(i);save();order(i);chime()
  modal(i===7?'Seven lights in order':designs[i]+' in glass','<div class="glassWin"><div class="glassPrize">'+art(i)+'</div><p>'+(i===7?'Read the seven lights in order, skipping the two sun seeds. Each light carries its own number into the last Bloom tray.':'The '+designs[i].toLowerCase()+' ornament hangs in the gazebo. First packet · '+name(i,s.orders[i][0])+'</p><p>'+Pavilion.items[s.done.length-1][0])+'</p><div class="actions">'+btn(i===7?'Light the paths':'See the lights',i===7?'Lights.playTray(21)':'Lights.home()','primary')+'</div></div>')
 }
 function dawn(){
  if(!morning(d.lights))return home()
  shell('Christmas morning','Steve &amp; Shari',true,'<section class="dawnScene">'+Pavilion.morning(d.lights)+'<div class="actions">'+btn('Look closer','Lights.zoom()')+btn('See the star','Lights.playTray(21)')+btn('Garden','hub(0)','primary')+'</div></section>')
 }
 function zoom(){modal('From the gazebo','<div class="dawnZoom">'+Pavilion.morning(d.lights)+'</div>');$('panel').classList.add('wide');const box=document.querySelector('.dawnZoom');box.scrollLeft=(box.scrollWidth-box.clientWidth)/2}
 return {revealGlass,empty,checked,open,morning,starBoard,zoom,entry,home,room,playTray,wonTray,order,swap,check,hint,reset,history,dawn,notes,art,rules,solve,clue,lit}
})()
