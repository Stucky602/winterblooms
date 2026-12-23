// The five brass rings are independent of the Bloom tally. A partly
// played three-ring lock from 1.6.3 keeps its exact positions and gearing.
const Hatch=(()=>{
 const names=['pot','twine','trowel']
 const start=()=>({lift:false,clear:0,swept:false,turns:[5,3,6,1,1],past:[]})
 const stops=b=>b.turns.length===3?4:8
 const aligned=b=>b.swept&&b.turns.every(v=>v===0)
 let memory=null
 function checked(b,test){
  test(Number.isInteger(b.clear)&&b.clear>=0&&b.clear<=7&&Array.isArray(b.turns)&&[3,5].includes(b.turns.length))
  test(b.turns.every(v=>Number.isInteger(v)&&v>=0&&v<stops(b)))
  const legacy=b.turns.length===3&&b.swept===undefined
  const out={lift:legacy?b.clear===7:!!b.lift,clear:b.clear,swept:legacy?b.clear===7:!!b.swept,turns:b.turns.slice(),past:[]}
  test((!out.lift||b.clear===7)&&(!out.swept||out.lift)&&!aligned(out))
  if(b.past!==undefined){
   test(Array.isArray(b.past)&&b.past.length<=160&&b.past.every(i=>Number.isInteger(i)&&i>=0&&i<b.turns.length))
   out.past=b.past.slice()
  }
  return out
 }
 function covering(data){
  const c=data.cellar,b=c&&c.box
  if(c&&(c.door||(b&&b.lift)))return '<span class="thresholdArt clearFloor">'+mounted(b)+'</span>'
  const gone=names.map((_,i)=>b&&(b.clear&(1<<i))?'<i class="stowed stow'+i+'"></i>':'').join('')
  return '<span class="thresholdArt">'+gone+'</span>'
 }
 function threshold(data){
  const show=Garden.total(data)>=125,clean=data.cellar&&data.cellar.door
  return '<div class="vestibule">'+covering(data)+
    (show?btn('','Cellar.visit()','floorLink','aria-label="'+(clean?'Visit the orchard cellar':'Investigate the dusty corner by the broom')+'"'):'')+'</div>'
 }
 const state=()=>Cellar.inside()?memory:d.cellar
 const commit=()=>{if(!Cellar.inside())save()}
 function replay(){
  if(!Cellar.inside())return
  memory={door:0,box:start()};memory.box.clear=7;memory.box.lift=memory.box.swept=true;open()
 }
 function tools(b){
  const done=b.clear===7
  return names.map((n,i)=>b.clear&(1<<i)?'':('<span class="onSack obj'+i+'"></span>'+btn('','Hatch.take('+i+')','liftItem item'+i,'aria-label="Put away the '+n+'"'))).join('')+
    (done?btn('','Hatch.lift()','liftItem liftSack','aria-label="Roll up the empty burlap"'):'')
 }
 // All views share the artwork, radii and live turn counts, even mid-solve.
 function mounted(b){
  return '<span class="mounted'+(b&&!b.swept?' dustyLock':'')+'" aria-hidden="true">'+ringsOf(b||{turns:[0,0,0,0,0]},false)+'</span>'
 }
 function lock(b){return ringsOf(b,true)}
 function ringsOf(b,interactive){
  let rings='',buttons=''
  b.turns.forEach((step,i)=>{
   const pad=i*(b.turns.length===3?15:9.5),size=100-pad*2,off=-100*pad/size
   const label='Turn ring '+(i+1)+(i===0?', outermost':i===b.turns.length-1?', center':'')
   const bounds='left:'+pad+'%;top:'+pad+'%;width:'+size+'%;height:'+size+'%'
   const slice='<i style="left:'+off+'%;top:'+off+'%;right:'+off+'%;bottom:'+off+'%;transform:rotate('+360*step/stops(b)+'deg)"></i>'
   if(!interactive){
    rings+='<span class="dial" style="'+bounds+'">'+slice+'</span>'
    return
   }
   rings+='<button class="dial ring'+i+'" style="'+bounds+'" onclick="Hatch.turn('+i+')" aria-label="'+label+'">'+slice+'</button>'
   buttons+=btn(i+1,'Hatch.turn('+i+')','turnControl gear'+i+(step?'':' lit'),'aria-label="'+label+'"')
  })
  if(!interactive)return rings
  return '<div class="insetTree"><div class="dialFace">'+rings+'<span class="treeLight"></span></div></div><div class="gearRow">'+buttons+'</div>'
 }
 function open(){
  if(!Cellar.eligible())return
  const x=state()
  if(!x)return
  const door=x.door
  if(!door&&!x.box){x.box=start();commit()}
  const b=x.box,box=!door&&b.swept,covered=!door&&!b.lift
  let title,text,art='',cls='',action=''
  if(door===2){
   title='Under the greenhouse';text='Warm air drifts up the stairs. It smells like apples.'
   cls='descend';action=btn('Go downstairs',Cellar.inside()?'Cellar.home()':'Cellar.visit(3)','primary')
  }else if(door===1){
   title='The tree is whole';text='A latch clicks beneath the roots. Try the iron ring.'
   cls='cleanDoor';art=mounted()+'<span class="ringLight"></span>'+btn('','Hatch.raise()','liftItem liftRing','aria-label="Lift the iron ring"')
   action=btn('Lift the ring','Hatch.raise()','primary')
  }else if(box){
   title='The apple tree';cls='sorting';art=lock(b)
   text='Turn the rings to mend the tree. Each turns the next ring inward, too. Start with the outer ring (1).'
   action=btn('Undo','Hatch.undo()','flat','id="ringUndo" '+(b.past.length?'':'disabled'))+btn('Hint','Hatch.hint()','flat')
  }else if(covered){
   title='A hollow sound';cls='covered';art=tools(b)
   text=b.clear===7?'The cloth is clear. Roll it up and see what’s underneath.':'Put away the pot, the twine and the trowel before lifting the cloth.'
   if(b.clear===7)action=btn('Roll up the cloth','Hatch.lift()','primary')
  }else{
   title='Under the dust';text='There’s a carving in the wood. Brush away the dust.'
   cls='grimy';art=mounted(b)+btn('','Hatch.sweep()','liftItem brush','aria-label="Sweep the boards"')
   action=btn('Sweep','Hatch.sweep()','primary')
  }
  if(!box&&door!==2&&cls!=="sorting")art='<i class="bedFront"></i>'+art
  modal(title,'<div class="hatchScene '+cls+'">'+art+'</div><p class="boxNote" aria-live="polite">'+text+'</p><div class="actions hatchActions">'+action+btn(Cellar.inside()?'Close':'Later','hide()','flat')+'</div>')
  if($('panel').classList)$('panel').classList.add('wide')
  const corner=document.querySelector('.thresholdArt')
  if(corner&&!Cellar.inside())corner.outerHTML=covering(d)
  if(door===2&&document.querySelector('.descend'))Stairs.show(document.querySelector('.descend'))
 }
 function raise(){
  if(state()?.door!==1)return
  if(!Cellar.inside())return Cellar.visit(2)
  memory.door=2;open()
 }
 function hint(){
  const b=state()?.box
  if(!b||!b.swept)return
  const i=b.turns.findIndex(v=>v!==0),n=stops(b)-b.turns[i]
  const note=document.querySelector('.boxNote')
  if(note)note.textContent='Work from the outside in. Turn ring '+(i+1)+' '+(n===1?'once':n===2?'twice':n+' times')+'.'
 }
 function take(i){
  const b=state()?.box
  if(!b||!Cellar.eligible()||b.lift||!names[i]||(b.clear&(1<<i)))return
  b.clear|=1<<i;commit()
  if(d.sound)tone(52+i*3,.16)
  open()
 }
 function lift(){
  const b=state()?.box
  if(!b||!Cellar.eligible()||b.clear!==7||b.lift)return
  b.lift=true;commit();open()
  const scene=document.querySelector('.grimy')
  if(scene&&!still()){
   scene.classList.add('unroll')
   const roll=document.createElement('i')
   roll.className='rolledEdge';scene.appendChild(roll)
   const controls=[scene.querySelector('.brush'),document.querySelector('.hatchActions .primary')]
   controls.forEach(q=>q.disabled=true)
   setTimeout(()=>{if(scene.isConnected)controls.forEach(q=>q.disabled=false)},960)
  }
 }
 function after(el,wait){
  if(!el||still())return open()
  const x=state()
  setTimeout(()=>{if(el.isConnected&&!$('overlay').hidden&&state()===x)open()},wait)
 }
 function sweep(){
  const b=state()?.box
  if(!b||!Cellar.eligible()||!b.lift||b.swept)return
  b.swept=true;commit()
  const scene=document.querySelector('.grimy')
  if(scene){scene.classList.remove('unroll');scene.classList.add('sweeping')}
  after(scene,1480)
 }
 function undo(){
  const b=state()?.box
  if(b&&b.past.length)turn(b.past[b.past.length-1],true)
 }
 function turn(i,reverse=false){
  const x=state(),b=x?.box
  if(!b||!b.swept||!Number.isInteger(i)||i<0||i>=b.turns.length||!Cellar.eligible())return
  if(reverse===true){if(b.past[b.past.length-1]!==i)return;b.past.pop()}
  else {b.past.push(i);if(b.past.length>160)b.past.shift()}
  for(let k=i;k<=Math.min(i+1,b.turns.length-1);k++){
   const step=(reverse===true?-1:1)*(k!==i&&i%2===1&&stops(b)===8?-1:1)
   const el=document.querySelector('.ring'+k+' i')
   if(el){
    const angle=Number(el.dataset.angle||b.turns[k]*360/stops(b))+step*360/stops(b)
    el.dataset.angle=angle;el.style.transform='rotate('+angle+'deg)'
   }
   b.turns[k]=(b.turns[k]+step+stops(b))%stops(b)
   const key=document.querySelector('.gear'+k)
   if(key)key.classList.toggle('lit',!b.turns[k])
  }
  const note=document.querySelector('.boxNote'),undoKey=document.querySelector('#ringUndo')
  if(undoKey)undoKey.disabled=!b.past.length
  if(d.sound)tone(b.turns[i]?52+i*3:67+i*2,.22)
  if(!Cellar.inside()){
   const corner=document.querySelector('.thresholdArt')
   if(corner)corner.outerHTML=covering(d)
  }
  if(!aligned(b)){
   if(note)note.textContent='Lit numbers mark matching rings. '+(i===b.turns.length-1?'The center turns on its own.':'Rings '+(i+1)+' and '+(i+2)+' turn '+(i%2&&stops(b)===8?'in opposite directions.':'together.'))
   commit();return
  }
  x.door=1;delete x.box;commit()
  const scene=document.querySelector('.sorting')
  if(d.sound)[55,62,67,71,74,79].forEach((n,k)=>tone(n,1.2,still()?k*.07:.26+k*.26,.035))
  if(scene&&!still()){
   scene.classList.add('whole')
   scene.querySelectorAll('button').forEach(q=>q.disabled=true)
   note.textContent='The branches meet. A little warmth spreads through the wood.'
   document.querySelector('.hatchActions').innerHTML=btn('Skip animation','Hatch.open()','flat')
   const face=scene.querySelector('.dialFace')
   ;[[26,48],[51,27],[74,52]].forEach(([a,b],i)=>{
    const gem=document.createElement('span')
    gem.className='gemGlow';gem.style.cssText='left:'+a+'%;top:'+b+'%;animation-delay:'+(.64+.39*i)+'s'
    face.appendChild(gem)
   })
  }
  after(scene,3650)
 }
 return {mounted,open,lift,turn,take,sweep,undo,hint,replay,raise,threshold,aligned,checked}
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
  // Recessed frame and a solid leaf. In units of the clear opening the
  // outer corner sweeps a radius hypot(.996,.066) < 1. The battens are
  // inset both to clear the jamb and to miss the upper rail as the lid shuts.
  const width=.996,thick=.066
  plane('lining',[0,depth,0],[1,0,0],[0,0,-.119])
  for(const i of [0,1])plane('lining sideLiner',[i,depth,0],[0,-depth,0],[0,0,-.119])
  const surround=plane('liftRoom'),floor=plane('floorMask'),lid=plane('lidPanel')
  surround.innerHTML=Greenhouse.landing(d)
  floor.innerHTML='<i class="bedFront"></i>'
  lid.innerHTML=Hatch.mounted()
  function timber(cls,x,y,t,u,v,show){
   plane(cls,[x,y,t],u,v)
   Object.assign(planes[planes.length-1],{show})
  }
  timber('lidEdge',width,depth,0,[0,0,thick],[0,-depth,0],u=>u>width)
  timber('endGrain',0,0,0,[width,0,0],[0,0,thick],()=>true)
  timber('oakBack',0,depth,thick,[width,0,0],[0,-depth,0],(_,t)=>t>thick)
  for(const j of [.81,.12]){
   const y=depth*j,w=.84,b=.081,d=.052
   timber('ribCap',.07+w,y+b,thick,[0,0,d],[0,-b,0],(u,t)=>t>thick&&u>.07+w)
   timber('ribSide',.07,y,thick,[w,0,0],[0,0,d],(_,t)=>t>thick)
   timber('ribFace',.07,y+b,thick+d,[w,0,0],[0,-b,0],(_,t)=>t>thick+d)
  }
  // The near sill is in front of the recessed part of the rotating leaf.
  const sill=plane('frontSill')
  const cx=366
  const a0=Math.atan(858/1550),D=1550/w
  const H=D*(sin(a0)+(381-219.5)/1550*cos(a0))
  const X=(cx-146)/w,Y=D*(cos(a0)-(381-219.5)/1550*sin(a0))
  function render(t){
   const mix=(a,b)=>a+(b-a)*s,ease=v=>v<0?0:v>=1?1:v*v*(3-2*v)
   const angle=ease(t/1650)*1.53,s=ease((t-1830)/2500)
   // Fit the entire moving board between the near sill and the far
   // raised tip, pause on the open door, then lean into the stairwell.
   const near=Math.atan2(H,Y),tip=Math.atan2(H-width*sin(angle),Y+depth)
   const pull=ease(t/1650),lip=161.5+10*pull
   const lens=Math.min(1550-665*Math.sin(angle),184/Math.tan((near-tip)/2))
   const a=mix(near-Math.atan(lip/lens),1.217),c=cos(a),k=sin(a)
   const f=mix(lens,820),x=mix(X,.50),h=mix(H,1.22)
   const y=h/Math.tan(a+Math.atan(mix(lip,278)/f))
   // Homogeneous coordinates give the same vanishing points to every plane.
   function project([i,j,z,m=1]){
    const dy=j+y*m,dz=h*m-z,dist=c*dy+k*dz
    return [cx*dist+f*(i-x*m),219.5*dist+f*(c*dz-k*dy),dist]
   }
   function inv(i,j){
    const b=(439*j-219.5)/1550,l=sin(a0)+b*cos(a0)
    return [X*l+H*(780*i-cx)/1550,H*(cos(a0)-b*sin(a0))-Y*l,0,l]
   }
   const minus=(A,B)=>A.map((n,i)=>n-B[i])
   const R=cos(angle),Z=sin(angle),along=x*R+h*Z,under=x*Z-h*R
   const rotate=([i,j,t])=>[R*i+Z*t,j,Z*i-R*t]
   lid.hidden=under>0
   for(const p of planes){
    const {el}=p
    let O,U,V
    if(el===lid){
     // Reproject the exterior photograph onto the moving plane. Only its
     // four original lid corners are visible, including the ring and straps.
     const face=(i,j)=>{
      const [u,v,,m]=inv(i,j)
      return project([u*width*R,v,u*width*Z,m])
     }
     O=face(0,0);U=minus(face(1,0),O);V=minus(face(0,1),O)
    }else if(el===surround){
     O=project(inv(-364/780,-323/439))
     U=minus(project(inv(1196/780,-323/439)),O)
     V=minus(project(inv(-364/780,715/439)),O)
    }else if(el===floor||el===sill){
     O=project(inv(0,0));U=minus(project(inv(1,0)),O);V=minus(project(inv(0,1)),O)
    }else{
     let {origin,u,v}=p
     if(p.show){
      el.hidden=!p.show(along,under)
      if(el.hidden)continue
      origin=rotate(origin);u=rotate(u);v=rotate(v)
     }
     O=project(origin);U=project([...u,0]);V=project([...v,0])
    }
    const col=([A,B,C],q)=>[A/q,B/q,0,C/q]
    el.style.transform='matrix3d('+[...col(U,780),...col(V,439),0,0,1,0,...col(O,1)]+')'
   }
   lid.style.filter='brightness('+(1-.32*sin(angle))+')'
  }
  const begin=performance.now()
  function tick(now){
   const t=still()?4400:now-begin
   view.style.transform='scale('+host.clientWidth/780+')'
   render(t)
   if(t<4330&&host.isConnected&&!$('overlay').hidden)requestAnimationFrame(tick)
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
