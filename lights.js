'use strict'
// Tray IDs are permanent. 0–20 color the seven ornaments and 21 lights the
// Christmas star. The eight finishing trays use 22–29 and retain old rewards.
const Lights=(()=>{
 const range=n=>Array.from({length:n},(_,i)=>i)
 const designs=['Pea pod','Tomato','Carrot','Strawberry','Pumpkin','Rosemary','Lemon','Christmas star']
 const additions=[
  'A lantern now lights the steps up to the gazebo.',
  'We tied a sprig of rosemary to the north post with a red bow.',
  'We tied another sprig to the opposite post. You can smell the rosemary from the steps.',
  'The little round table is just big enough for two.',
  'We tucked a blanket and a basket onto the bench.',
  'The kitten found the basket before we even sat down.',
  'A garland of orange slices catches the light of all seven ornaments.'
 ]
 const empty=()=>({trays:[],done:[],drafts:{},last:-1})
 const morning=s=>s.trays.includes(21)
 const lit=(s,i)=>s.done.includes(i)
 const ready=(s,i)=>i===7?range(7).every(j=>lit(s,j)):range(3).every(k=>s.trays.includes(3*i+k))
 // The seven lamps in the original star tray always match the hanging glass.
 const positions=[6,1,3,5,0,4,2]
 const index=id=>!Number.isInteger(id)||id<0||id>29?-1:id<22?Math.floor(id/3):id-22
 const boardFor=id=>index(id)<0?undefined:id<22?GLASS[id]:LANTERNS[id-22]
 const has=(s,id)=>id<22?s.trays.includes(id):lit(s,index(id))
 const completed=id=>has(d.lights,id)
 const afterDinner=data=>!data.pending&&Garden.total(data)===250
 const open=(data,i)=>Number.isInteger(i)&&i>=0&&i<=7&&afterDinner(data)&&(i<7||ready(data.lights,7))
 const unlocked=(s,id)=>id===21?lit(s,7):id<22||ready(s,index(id))
 const canPlay=id=>open(d,index(id))&&unlocked(d.lights,id)
 // Earlier editions allowed the first three trays after a single bed. Keep
 // earned glass and draft histories while the door stays hidden until dinner.
 const validRoom=(data,i)=>i===7?open(data,7):
  Number.isInteger(i)&&i>=0&&i<7&&range(5).some(k=>BOARDS['w'+i].slice(k*5,k*5+5).every(b=>data.wins.includes(b.id)))
 function checked(data,x){
  if(x===undefined)return empty()
  const s=empty()
  data.lights=s
  function check(ok){if(!ok)throw Error('Damaged ornament tray')}
  const dict=v=>v&&typeof v==='object'&&!Array.isArray(v)
  check(x&&Array.isArray(x.trays)&&Array.isArray(x.done)&&dict(x.drafts))
  for(const id of x.trays){
   check(Number.isInteger(id)&&id>=0&&id<=21&&!s.trays.includes(id)&&(id===21||validRoom(data,index(id))))
   s.trays.push(id)
  }
  // A finished shelf had one possible solution. Verify its old proof once
  // and keep the earned ornament. Unfinished swaps have no Bloom equivalent.
  const legacy=[[0,2,3,1],[3,0,2,1],[1,3,0,2],[2,1,3,0],[1,2,0,3],[3,0,1,2],[1,3,2,0],positions]
  if(x.orders!==undefined)check(dict(x.orders))
  for(const i of x.done){
   check(validRoom(data,i)&&ready(s,i)&&!lit(s,i))
   if(x.orders){
    const a=x.orders[i]
    check(Array.isArray(a)&&a.length===legacy[i].length&&a.every((v,j)=>v===legacy[i][j]))
   }
   s.done.push(i)
  }
  if(morning(s))check(lit(s,7))
  for(const [key,h] of Object.entries(x.drafts)){
   const id=Number(key),b=boardFor(id)
   check(String(id)===key&&b&&validRoom(data,index(id))&&unlocked(s,id)&&(id<22||afterDinner(data))&&
    h&&Array.isArray(h.past)&&Array.isArray(h.future)&&h.past.length+h.future.length<=250)
   const test=Bloom.setup(b)
   function copy(t){
    check(t&&test.valid(t.a)&&(t.r===-1||test.roots.includes(t.r))&&(has(s,id)||!test.valid(t.a,true)))
    return {a:t.a.slice(),r:t.r}
   }
   s.drafts[key]={...copy(h),past:h.past.map(copy),future:h.future.map(copy)}
  }
  if(validRoom(data,x.last))s.last=x.last
  return s
 }
 const art=(i,part=3)=>'<span aria-hidden="true" class="bauble"><i style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%"></i>'+(part<3?'<i style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%;clip-path:inset('+(3-part)*33.333+'% 0 0)"></i>':'')+'</span>'
 const amount=(s,i)=>i===7?morning(s)?3:lit(s,7)?1:0:range(3).filter(k=>s.trays.includes(i*3+k)).length
 function entry(i=-1){
  const s=d.lights
  if(!afterDinner(d)||i>=0&&!open(d,i))return ''
  const j=i>=0?i:open(d,7)?7:range(7).find(k=>!lit(s,k))
  const first=i<0&&!s.trays.length&&!Object.keys(s.drafts).length
  const title=first?'A glint in the glass':i<0?'Seven lights':designs[i]+' ornament'
  const copy=first?'There’s a glass ornament in each room of the greenhouse.':i<0?(morning(s)?'Christmas morning':lit(s,7)?'Light the last star':open(d,7)?'Make the star frame':s.done.length+' of 7 ornaments hung'):lit(s,i)?'Hung in the gazebo':ready(s,i)?'3 of 4 trays · Ready to hang':amount(s,i)+' of 4 trays'
  return btn(art(j,i>=0?amount(s,j):3)+'<span><b>'+title+'</b><small>'+copy+'</small></span><strong>›</strong>',i<0?'Lights.home()':'Lights.room('+i+')','lightLink')
 }
 function shell(title,sub,back,html){
  lesson=null
  page('<div class="wrap lights">'+toolbar(title+'<small>'+sub+'</small>',back?'Lights':'Garden',back?'Lights.home()':'hub(0)')+html+'</div>')
 }
 function home(){
  const s=d.lights
  if(!afterDinner(d))return
  const rows=range(7).map(i=>entry(i))
  const end=open(d,7)?btn(art(7,amount(s,7))+'<span><b>'+(morning(s)?'Christmas morning':'The last star')+'</b><small>'+(morning(s)?'Breakfast for two':lit(s,7)?'Light the paths':'Make the star frame')+'</small></span>',morning(s)?'Lights.dawn()':'Lights.room(7)','lightLink'):
   ''
  const guide=open(d,7)?'Choose an ornament to play its puzzles again.':s.done.length?'Choose another ornament. You can also replay any you’ve hung.':'Pick an ornament. Solve three Bloom puzzles to color the glass, then a fourth to hang it in the gazebo.'
  shell('Seven lights',s.done.filter(i=>i<7).length+' of 7 ornaments',false,
   '<div class="glassHome"><div><h2>The gazebo</h2>'+Pavilion.render(s)+(s.done.length?'<p>'+(morning(s)?'The Christmas star shines above the table.':lit(s,7)?'The star frame is ready for its lights.':additions[s.done.length-1])+'</p>':'')+end+'</div><section><p>'+guide+'</p>'+rows.join('')+(open(d,7)?'':'<p class="sub">Hang all seven ornaments to unlock the Christmas star.</p>')+'</section></div>')
 }
 function room(i){
  if(!open(d,i))return home()
  const s=d.lights,star=i===7
  s.last=i;save()
  const ids=star?[29,21]:[3*i,3*i+1,3*i+2,22+i]
  const steps=ids.map((id,k)=>{
   const earned=completed(id),size=Math.sqrt(boardFor(id).c.length)
   const title=id===21?'Light the paths':id===29?'Star frame':id>=22?'Hang the ornament':'Glass tray '+(k+1)
   if(!canPlay(id))return '<p class="sub">'+(star?'Finish the frame to light the star.':'The fourth puzzle opens when the glass is fully colored.')+'</p>'
   return btn('<b>'+(earned?'✓':k+1)+'</b><span>'+(earned?'Replay · ':s.drafts[id]?'Resume · ':'')+title+' · '+size+' × '+size+'</span>','Lights.playTray('+id+')','lightStep')
  })
  const line=star?(morning(s)?'The star shines over your table.':lit(s,7)?'On the last tray, each ornament lights one square.':'Solve the first tray to make the frame for the Christmas star.'):lit(s,i)?'Your ornament hangs in the gazebo.':ready(s,i)?'The glass is ready. Solve the fourth tray to hang your ornament.':'Start with any of the three trays. Each one adds a little color to your ornament.'
  shell(designs[i],star?'All four rules':G.rules[i],true,'<section class="shelfPuzzle"><div class="glassPrize">'+art(i,amount(s,i))+'</div><h2>'+(star?'The last star':G.names[i])+'</h2><p>'+line+'</p>'+steps.join('')+'<div class="actions">'+(star&&morning(s)?btn('Christmas morning','Lights.dawn()','primary'):'')+btn('See the gazebo','Lights.home()')+'</div></section>')
 }
 function playTray(id){
  if(!canPlay(id))return home()
  const i=index(id)
  d.lights.last=i
  const h=d.lights.drafts[id]
  if(h&&completed(id)&&Bloom.setup(boardFor(id)).valid(h.a,true))delete d.lights.drafts[id]
  play('w'+Math.min(i,6)+'-1',true,-1,{guest:true,light:id})
 }
 function wonTray(id){
  if(!canPlay(id)||!lesson||lesson.light!==id||!g.valid(st.a,true))return
  const s=d.lights,i=index(id),first=!completed(id)
  if(first){
   if(id>=22)s.done.push(i)
   else s.trays.push(id)
  }
  lesson.fresh=first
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
  if(!canPlay(id))return
  stopReveal()
  if(!lesson||lesson.light!==id||!g.valid(st.a,true))return
  const s=d.lights,i=index(id)
  paint()
  const result=id>=22?Pavilion.render(s):'<div class="glassPrize">'+art(i,amount(s,i))+'</div>'
  const reveal=(title,copy,action,fn)=>modal(title,'<section class="glassWin">'+result+'<p>'+copy+'</p><div class="actions">'+btn('See tray','hide()')+btn(action,fn,'primary')+'</div></section>')
  if(id===21)return reveal('The star is lit','All seven ornaments glow. Beyond the greenhouse, the sky is turning pink.','Christmas morning','Lights.dawn()')
  if(id===29)return reveal('A frame for the star','The frame is in place. Solve one last Bloom puzzle to light the star.','Light the paths','Lights.playTray(21)')
  if(id>=22){
   return reveal(designs[i]+' in glass',additions[s.done.indexOf(i)],'Seven lights','Lights.home()')
  }
  const next=range(3).map(k=>3*i+k).find(k=>!completed(k))
  const more=first&&!lit(s,i)
  reveal(!first?'Tray replayed':next===undefined?'Ready to hang':'A little more color',designs[i]+' · '+(lit(s,i)?4:amount(s,i))+' of 4 trays',more?(next===undefined?'Hang the ornament':'Next glass tray'):'See the ornament',more?'Lights.playTray('+(next===undefined?22+i:next)+')':'Lights.room('+i+')')
 }
 function dawn(){
  if(!afterDinner(d)||!morning(d.lights))return home()
  shell('Christmas morning','Steve &amp; Shari',true,'<section class="dawnScene">'+Pavilion.morning(d.lights)+'<div class="actions">'+btn('Look closer','Lights.zoom()')+btn('Star trays','Lights.room(7)')+btn('Garden','hub(0)','primary')+'</div></section>')
 }
 function zoom(){if(!afterDinner(d)||!morning(d.lights))return;modal('From the gazebo','<div class="dawnZoom">'+Pavilion.morning(d.lights)+'</div>');$('panel').classList.add('wide');const box=document.querySelector('.dawnZoom');box.scrollLeft=(box.scrollWidth-box.clientWidth)/2}
 return {afterDinner,revealGlass,empty,checked,open,morning,index,boardFor,canPlay,completed,positions,zoom,entry,home,room,playTray,wonTray,dawn,art,lit}
})()
