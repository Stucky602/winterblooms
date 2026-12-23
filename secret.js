// The carving is cut from the very same oak as the hatch. A quarter-turn
// drives the ring inside it one notch too. Nothing here counts as a tray.
const Hatch=(()=>{
 const names=['pot','twine','trowel']
 const start=()=>({lift:false,clear:0,turns:[2,1,1]})
 const aligned=b=>b.clear===7&&b.turns.every(v=>v%4===0)
 function checked(b,test){
  test(Number.isInteger(b.clear)&&b.clear>=0&&b.clear<=7&&Array.isArray(b.turns)&&b.turns.length===3&&b.turns.every(q=>Number.isInteger(q)&&q>=0&&q<=3))
  test(!aligned(b))
  return {lift:!!b.lift||!!b.clear,clear:b.clear,turns:b.turns.slice()}
 }
 function threshold(data){
  const show=Garden.total(data)>=125,clean=data.cellar&&data.cellar.door
  return '<div class="vestibule"><span class="thresholdArt'+(clean?' clearFloor':'')+'"></span>'+
    (show?btn('','Cellar.visit()','floorLink','aria-label="'+(clean?'Visit the orchard cellar':'Investigate the dusty corner by the broom')+'"'):'')+'</div>'
 }
 function tools(b){
  return names.map((n,i)=>'<span class="swept sweep'+i+(b.clear&(1<<i)?' moved':'')+'"></span>'+
   (b.clear&(1<<i)?'':btn('','Hatch.take('+i+')','liftItem item'+i,'aria-label="Put away the '+n+'"'))).join('')
 }
 const ringNames=['Outer','Middle','Center']
 function lock(b){
  return '<div class="insetTree"><div class="dialFace">'+ringNames.map((r,i)=>'<button class="dial ring'+i+'" onclick="Hatch.turn('+i+')" aria-label="Turn '+r.toLowerCase()+' ring"><i style="transform:rotate('+90*b.turns[i]+'deg)"></i></button>').join('')+'</div></div>'
 }
 function open(hint=false){
  if(!Cellar.eligible()||Cellar.inside())return
  const x=d.cellar,door=x.door
  if(!door&&!x.box){x.box=start();save()}
  const b=x.box,covered=!door&&!b.lift,box=door===0&&b.clear===7
  const title=door===2?'Under the greenhouse':door===1?'A little click':box?'The apple tree':'A hollow sound'
  const text=door===2?'Warm air drifts up the stairs. It smells like apples.':door===1?'The carving settles flush with the wood. The iron ring lifts freely now.':box?'Turn the rings to put the tree back together. Each ring also turns the one just inside it.':covered?'The floor sounds hollow by the broom. Pull back the burlap to see what’s underneath.':'Put away the pot, the twine and the trowel.'
  const action=door?btn(door===1?'Lift the ring':'Go downstairs','Cellar.visit('+(door+1)+')','primary'):box?ringNames.map((n,i)=>btn(n,'Hatch.turn('+i+')','turnControl')).join('')+btn('Hint','Hatch.open(true)','flat'):''
  modal(title,'<div class="hatchScene '+(door===2?'descend':door===1?'cleanDoor':covered?'covered':box?'sorting':'grimy')+'">'+(covered?btn('','Hatch.lift()','liftItem liftSack','aria-label="Pull back the burlap"'):box?lock(b):door===0?tools(b):door===1?btn('','Cellar.visit(2)','liftItem liftRing','aria-label="Lift the iron ring"'):'')+'</div>'+
    '<p class="boxNote" aria-live="polite">'+text+'</p>'+(hint&&box?'<p class="boxHint">'+guide(b)+'</p>':'')+'<div class="actions hatchActions">'+action+btn('Later','hide()','flat')+'</div>')
  if($('panel').classList)$('panel').classList.add('wide')
  if(door){
   const corner=document.querySelector('.thresholdArt')
   if(corner)corner.classList.add('clearFloor')
  }
  if(door===2&&document.querySelector('.descend'))Stairs.show(document.querySelector('.descend'))
 }
 function guide(b){
  const i=b.turns.findIndex(v=>v!==0)
  if(i<0)return 'The branches line up.'
  const n=4-b.turns[i]
  return 'Start at the roots and work inward. Turn the '+ringNames[i].toLowerCase()+' ring '+(n===1?'once':n===2?'twice':'three times')+'.'
 }
 function lift(){
  const b=d.cellar.box
  if(!b||!Cellar.eligible()||b.lift)return
  b.lift=true;save();open()
 }
 function take(i){
  const b=d.cellar.box
  if(!b||!b.lift||!Cellar.eligible()||!names[i]||b.clear&(1<<i))return
  b.clear|=1<<i;save()
  if(d.sound)tone(52+i*3,.16)
  open()
 }
 function turn(i){
  const b=d.cellar.box
  if(!b||b.clear!==7||!ringNames[i]||!Cellar.eligible()||aligned(b))return
  for(let k=i;k<=Math.min(i+1,2);k++){
   const el=document.querySelector('.ring'+k+' i')
   if(el){
    const angle=Number(el.dataset.angle||b.turns[k]*90)+90
    el.dataset.angle=angle;el.style.transform='rotate('+angle+'deg)'
   }
   b.turns[k]=(b.turns[k]+1)%4
  }
  if(d.sound)tone(57+i*4,.22)
  const help=document.querySelector('.boxHint')
  if(help)help.textContent=guide(b)
  if(aligned(b)){
   d.cellar.door=1;delete d.cellar.box;save();chime()
   const panel=document.querySelector('.insetTree')
   if(!panel||still())return open()
   // Grant the unlock immediately; a dismissed dialog stays dismissed.
   setTimeout(()=>{if(panel.isConnected&&!$('overlay').hidden&&d.cellar.door===1)open()},540)
  }else save()
 }
 return {open,lift,turn,take,threshold,aligned,checked}
})()
const WALL_BOARD={"c":[0,0,0,0,5,0,0,0,0,3,0,2,0,5,3,4,0,0,0,0,2,3,2,0,0,0,2,0,2,0,0,0,4,0,0,2,0,2,0,2,0,0,0,2,3,0,3,0,0,0,5,2,0,0,0,0,0,0,2,0,0,0,0,0,0,4,0,0,0,0,0,0,2,2,0,5,0,4,2,4,3,0,0,0,2,0,2,0,0,0,0,2,0,2,0,2,0,2,2,0],"mask":31,"row":44,"tip":52,"pair":[36,45],"wall":[57,67],"sun":{"spots":[55,62],"seeds":[65,75]},"answer":[13,13,13,13,4,4,4,4,4,9,11,11,22,13,14,15,15,15,15,9,20,21,22,14,14,35,26,26,28,9,20,21,32,32,44,35,46,37,28,39,50,21,32,43,44,46,46,37,58,39,50,51,32,43,44,65,65,65,58,79,50,51,75,75,75,65,77,77,77,79,50,50,72,73,75,75,86,77,78,79,80,80,72,73,84,84,86,97,78,79,80,91,91,93,93,95,95,97,98,98],"score":128,"rounds":32,"id":"wall-0"}

// A separate save slot keeps the last room out of the 150/150 count.
const Wall=(()=>{
 const allowed=()=>Cellar.inside()&&Cellar.earned(4)
 const slot=()=>d.cellar.secret
 const clue=()=>!slot()?'Wait a minute. That brick beside the casks just moved.':slot().won?'There’s a familiar face behind the brickwork.':'There’s a room behind the casks.'
 const link=()=>allowed()?btn(!slot()?'Look closer':slot().won&&!slot().draft?'See the portrait':slot().draft?'Resume the wall':'Through the arch','Wall.open()','archLink'):''
 function checked(w,test){
  test(typeof w==='object'&&typeof w.won==='boolean')
  const out={won:w.won}
  if(w.draft){
   const a=w.draft,h=Bloom.setup(WALL_BOARD)
   test(Array.isArray(a.past)&&Array.isArray(a.future)&&a.past.length+a.future.length<=250)
   function snap(t){
    test(t&&Array.isArray(t.a)&&t.a.length===100&&h.valid(t.a)&&!h.valid(t.a,true)&&(t.r===-1||h.roots.includes(t.r)))
    return {a:t.a.slice(),r:t.r}
   }
   out.draft={...snap(a),past:a.past.map(snap),future:a.future.map(snap)}
  }
  return out
 }
 const header=t=>'<header class="top">'+btn('Cellar','Cellar.home()','flat')+'<div class="label">'+t+'</div>'+musicKey()+'</header>'
 function open(){
  if(!allowed())return
  if(slot())return slot().won&&!slot().draft?portrait():playWall()
  lesson=null
  page('<section class="secretRoom">'+header('Behind the casks')+'<div class="archPortrait"><div class="passage"><div class="farWall"></div><div class="brickPanel"></div></div>'+btn('','Wall.slide()','looseBrick','aria-label="Press the loose brick with the apple on it"')+'</div><div id="passLine" aria-live="polite"><p>One brick sticks out a little. Give it a push.</p></div></section>')
 }
 function slide(){
  if(!allowed()||slot()||!document.querySelector('.looseBrick'))return
  d.cellar.secret={won:false};save()
  if(d.sound){tone(43,.4);tone(38,.68,.18);tone(55,.4,.6)}
  document.querySelector('.looseBrick').disabled=true
  document.querySelector('.archPortrait').classList.add('opening')
  $('passLine').innerHTML='<p>A catch clicks. The wall slides aside.</p><div class="actions">'+btn('Step through','Wall.open()','walkIn primary')+'</div>'
 }
 function frame(content){
  return '<div class="wallStage"><div class="mosaic">'+content+'</div></div>'
 }
 const gift=()=>'<div class="keepsake" role="img" aria-label="Santa Steve by the Christmas tree"><div class="dedication">Ho Ho Ho <span>from Santa Steve</span></div></div>'
 function playWall(){
  if(!allowed()||!slot())return
  lesson={guest:true,wall:true}
  board=WALL_BOARD;g=Bloom.setup(board);group='p0';hintStep=0
  st=slot().draft||(slot().draft={a:Bloom.rootMap(board),r:-1,past:[],future:[]})
  page('<section class="secretRoom puzzleRoom">'+header('The hidden room')+'<div class="wallLayout"><div class="wallScroll">'+frame('<div id="tray" role="group" aria-label="Bloom on the wall, ten rows and ten columns"></div>')+'</div><div class="wallTools"><h2>One last Bloom</h2><p id="status" aria-live="polite"></p><div class="actions" id="controls"></div><div class="actions wallExtras">'+btn('How to play','help()','flat')+btn('Enlarge','Wall.zoom(this)','flat zoomWall')+'</div><div class="ruleCard">'+instructions(board)+'</div></div></div></section>')
  mountTray(board)
 }
 function zoom(b){
  const wrap=document.querySelector('.wallScroll'),big=wrap.classList.toggle('magnified')
  b.textContent=big?'Fit to screen':'Enlarge'
  resize()
  if(big){
   wrap.scrollLeft=(wrap.scrollWidth-wrap.clientWidth)/2
   wrap.scrollTop=(wrap.scrollHeight-wrap.clientHeight)/2
  }else wrap.scrollTop=wrap.scrollLeft=0
 }
 function win(i){
  if(!allowed()||!slot()||!lesson||!lesson.wall||!g.valid(st.a,true))return
  slot().won=true;delete slot().draft
  st.r=-1;paint('',-1,i);save()
  chime()
  if(still())return portrait()
  document.querySelector('.wallScroll').classList.remove('magnified')
  resize()
  const tray=$('tray'),box=tray.parentNode
  box.insertAdjacentHTML('afterbegin',gift())
  tray.setAttribute('inert','');tray.setAttribute('aria-hidden','true')
  ;[...tray.children].forEach((el,j)=>el.style.setProperty('--wave',(.65+(Math.floor(j/10)+j%10)*.115)+'s'))
  box.classList.add('unveiling')
  $('status').textContent='The last flower opens. Something glimmers behind it.'
  document.querySelector('.wallExtras').hidden=true
  $('controls').innerHTML=btn('Skip animation','Wall.finish()','flat')
  if(d.sound)[67,71,74,79,83,86].forEach((n,k)=>tone(n,1.6,1.15+k*.32,.035))
  winTimer=setTimeout(()=>{if(tray===$('tray'))finish()},6100)
 }
 function finish(){
  if(!allowed()||!slot()?.won||!lesson?.wall)return
  const panel=document.querySelector('.wallTools')
  if(!panel)return portrait()
  stopReveal();lesson=null
  document.querySelector('.mosaic').classList.remove('unveiling')
  $('tray').remove()
  panel.innerHTML='<div class="actions">'+btn('Back to the cellar','Cellar.home()','primary')+btn('Play again','Wall.again()','flat')+'</div>'
 }
 function portrait(){
  if(!allowed()||!slot()?.won)return
  lesson=null
  page('<section class="secretRoom greetingRoom">'+header('The hidden room')+frame(gift())+'<div class="actions">'+btn('Back to the cellar','Cellar.home()','primary')+btn('Play again','Wall.again()','flat')+'</div></section>')
 }
 function again(){if(allowed()&&slot()?.won)playWall()}
 return {open,slide,link,clue,checked,win,finish,zoom,again,portrait}
})()

// All planes share one camera. Local units are hatch widths, y points
// away from the viewer and z is height above the flagstones.
const Stairs=(()=>{
 function show(host){
  const view=document.createElement('div')
  view.className='stairView'
  view.setAttribute('role','img');view.setAttribute('aria-label','The oak hatch swings up on its left hinges. Worn steps lead down between brick walls.')
  host.appendChild(view)
  const planes=[],sin=Math.sin,cos=Math.cos
  function plane(cls,origin,u,v,style=''){
   const el=document.createElement('div')
   el.className=cls;el.style.cssText=style
   view.appendChild(el);planes.push({el,origin,u,v});return el
  }
  // Fit the near and far edges and the floor vanishing point of the photograph.
  const w=515,depth=243/777*1550/Math.cos(Math.atan(858/1550))/w
  const run=.143,rise=.18,N=16,span=N*run
  plane('backStone',[0,depth,0],[1,0,0],[0,0,-1.42])
  for(const side of [0,1]){
   plane('masonry',[side,span,0],[0,-span,0],[0,0,-N*rise])
  }
  for(let i=N-1;i>=0;i--){
   plane('tread',[0,(i+1)*run,-rise*(i+1)],[1,0,0],[0,-run-.001,0],
    '--level:'+(Math.max(.045,1-i*.069))+';background-position:center,'+(30+7*i%35)+'% '+[11,36,64,89][i%4]+'%')
  }
  // A rail runs parallel to the stair pitch, fixed to the right stringer.
  const pitch=rise/run,top=.41,bottom=span-.035
  for(const y of [top+.012,1.09,1.72,bottom-.01])
   plane('mount',[.924,y,.411-y*pitch],[.076,0,0],[0,0,-.064])
  plane('railSide',[.908,bottom,.42-bottom*pitch],[0,0,-.051],[0,top-bottom,(bottom-top)*pitch])
  plane('banister',[.908,bottom,.42-bottom*pitch],[.043,0,0],[0,top-bottom,(bottom-top)*pitch])
  // The floor texture is mapped back through the inverse of the original
  // camera, so the lip and hinge stay registered while leaning forward.
  const floor=plane('floorMask'),lid=plane('lidPanel'),edge=plane('lidEdge')
  const a0=Math.atan(858/1550),D=1550/w
  const H=D*(sin(a0)+(381-219.5)/1550*cos(a0))
  const X=(390-146)/w,Y=D*(cos(a0)-(381-219.5)/1550*sin(a0))
  function render(t){
   const mix=(a,b)=>a+(b-a)*s,ease=v=>v<0?0:v>=1?1:v*v*(3-2*v)
   const angle=ease(t/1450)*1.53,s=ease((t-650)/2750)
   const a=mix(a0,1.217),c=cos(a),k=sin(a),f=mix(1550,820),x=mix(X,.50),h=mix(H,1.22)
   // Hold the near lip in frame while pitching the lens downward.
   const y=h/Math.tan(a+Math.atan(mix(161.5,278)/f))
   // Homogeneous coordinates give the same vanishing points to every plane.
   function project([i,j,z,m=1]){
    const dy=j+y*m,dz=h*m-z,dist=c*dy+k*dz
    return [390*dist+f*(i-x*m),219.5*dist+f*(c*dz-k*dy),dist]
   }
   function inv(i,j){
    const b=(439*j-219.5)/1550,l=sin(a0)+b*cos(a0)
    return [X*l+H*(780*i-390)/1550,H*(cos(a0)-b*sin(a0))-Y*l,0,l]
   }
   const minus=(A,B)=>A.map((n,i)=>n-B[i])
   for(const p of planes){
    const {el}=p
    let O,U,V
    if(el===lid&&angle<=Math.atan2(h,x)){
     // Reproject the exterior photograph onto the moving plane. Only its
     // four original lid corners are visible, including the ring and straps.
     const face=(i,j)=>{
      const [u,v,,m]=inv(i,j)
      return project([u*cos(angle),v,u*sin(angle),m])
     }
     O=face(0,0);U=minus(face(1,0),O);V=minus(face(0,1),O)
    }else if(el===floor){
     O=project(inv(0,0));U=minus(project(inv(1,0)),O);V=minus(project(inv(0,1)),O)
    }else{
     let {origin,u,v}=p
     if(el===lid||el===edge){
      const r=cos(angle),z=sin(angle)
      origin=el===lid?[0,depth,0]:[r,depth,z]
      u=el===lid?[r,0,z]:[.034*z,0,-.034*r];v=[0,-depth,0]
     }
     O=project(origin);U=project([...u,0]);V=project([...v,0])
    }
    const col=([A,B,C],q)=>[A/q,B/q,0,C/q]
    el.style.transform='matrix3d('+[...col(U,780),...col(V,439),0,0,1,0,...col(O,1)]+')'
   }
   lid.classList.toggle('underside',angle>Math.atan2(h,x))
   lid.style.filter='brightness('+(1-.32*sin(angle))+')'
  }
  const begin=performance.now()
  function tick(now){
   const t=still()?3500:now-begin
   view.style.transform='scale('+host.clientWidth/780+')'
   render(t)
   if(t<3400&&host.isConnected&&!$('overlay').hidden)requestAnimationFrame(tick)
  }
  tick(begin)
  if(window.ResizeObserver){
   const ro=new ResizeObserver(()=>{if(!host.isConnected||!host.offsetWidth)return ro.disconnect()
    view.style.transform='scale('+host.clientWidth/780+')'})
   ro.observe(host)
  }
 }
 return {show}
})()
