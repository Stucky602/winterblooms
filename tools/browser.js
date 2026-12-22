// Generate an isolated test page for a local browser. No player save is accessed.
const fs=require('fs')
const s=fs.readFileSync('index.html','utf8').replace('<script src="game.js"></script>',()=>'<script>'+fs.readFileSync('game.js','utf8').replace('steve-shari-winter-1','winter-only-regression-test')+'</script>')
function test(){
const check=(c,msg)=>{if(!c)throw Error('Broken: '+msg)}
const find=text=>Array.from(($('overlay').hidden?document:$('panel')).querySelectorAll('button')).find(b=>b.textContent===text&&b.getBoundingClientRect().width>0)
const click=text=>{check(find(text),'missing button '+text);find(text).click()}
const previous=localStorage.getItem(KEY)
try{
 d=G.empty();const freshGuide=JSON.stringify(d),nativeGuide=showInstallLink
 check(showInstallLink({userAgent:'iPhone'})&&showInstallLink({userAgent:'Macintosh',platform:'MacIntel',maxTouchPoints:5})&&!showInstallLink({userAgent:'iPhone',standalone:true}),'iOS hint')
 showInstallLink=()=>true;intro();showInstallLink=nativeGuide
 document.querySelector('.guideLink').click();check(guideAt===0&&$('iosBack').disabled,'start')
 click('Next');click('Back');click('Next');click('Next');click('Next');check(guideAt===3,'step count');click('Done')
 check(freshGuide===JSON.stringify(d)&&$('overlay').hidden,'guide changed save')
 console.error('PASS iPhone and iPad guide, Back, Next, Done, hidden after install')
 d=G.empty();intro()
 const soundKey=()=>document.querySelector('button.musicKey')
 soundKey().click();check(d.music&&soundKey().getAttribute('aria-pressed')==='true','title music')
 click('Step inside')
 check(!lesson&&document.querySelectorAll('.path').length===4&&!document.querySelector('#tray'),'arrival')
 soundKey().click();check(!d.music&&!d.sound&&!d.ambient,'music independence')
 for(let i=0;i<4;i++){
  document.querySelectorAll('.path')[i].click()
  click('Grow tray 1');check(!lesson&&board.id==='w'+i+'-1','choice '+i);click('Garden')
  document.querySelectorAll('.path')[i].click();click('Try a demo');check(lesson.i===i+1,'opt-in');click('Garden')
 }
 d=G.empty();hub(0);document.querySelector('.classic').click();click('Try a demo')
 check(lesson.i===0,'first practice missing')
 for(let l=0;l<8;l++){
  if(l>0){click('Demos');click(tutorialName(l))}
  let tries=0
  while(!g.valid(st.a,true)&&tries++<35)document.querySelector('#tray .suggest').click()
  check(g.valid(st.a,true)&&d.wins.length===0&&Object.keys(d.drafts).length===0,'practice '+l)
 }
 click('Go to my tray')
 click('Settings');click('Music off');check(d.music,'settings music');click('Music on');click('×')
 let cells=$('tray').children
 cells[3].focus();cells[3].dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));check(document.activeElement===cells[6],'focus')
 cells[3].click();cells[0].click()
 const draft=JSON.stringify(d)
 click('Pass tray');click('Pass this tray');check(lesson.guest&&st.a[0]===-1,'fresh sheet')
 ;[3,6,1,0,2,5,4,8].forEach(j=>$('tray').children[j].click())
 click('Hand back');check(draft===JSON.stringify(d),'packet changed saved tray')
 cells=$('tray').children
 click('Hint');check($('status').textContent.includes('Take back'),'hint')
 click('Undo');click('Redo');click('Undo')
 ;[3,6,1,0,2,5,4,8].forEach(j=>cells[j].click())
 check(G.checked(JSON.parse(localStorage.getItem(KEY))).wins.length===1,'disk')
 check(!winTimer||find('Skip animation'),'skip missing');if(winTimer)click('Skip animation');click('See solved tray');click('Inspect');click('Back to the tray');click('Next')
 check(d.last==='p0-2','advance')
 click('Garden');click('Projects');click('Journal')
 const earned=JSON.stringify(d);click('Still to grow');check($('panel').querySelector('.entry'),'list');click('×');click('Our winter');check($('memory').textContent.includes('Legs'),'album');click('Before');check($('memory').textContent.includes('Before this tray'),'previous');click('After');click('×');click('Look back');click('Before');check(+$('scrub').value===0,'timeline');click('Next');click('Now');click('×')
 click('Same seed packet');$('packetCode').value='B1-W5-23';click('Open a copy');check(lesson.guest&&board.id==='w5-23','remote packet');click('Back')
 check(earned===JSON.stringify(d),'copy or timeline changed wins')
 click('Settings');click('Motion on');click('Return to title');click('Continue')
 check(board.id==='p0-2','resume')
 save=()=>{}
 d=G.empty();d.wins=G.main.flatMap(k=>BOARDS[k].map(b=>b.id)).slice(0,-1)
 play('w6-25');check(!lesson,'finale should not force a lesson')
 const width=$('tray').children[0].getBoundingClientRect().width
 check(width>=43.99,'target '+width)
 while(st.a.includes(-1)){
  const i=g.ids.find(j=>st.a[j]<0&&!g.tryMove(st.a,board.answer[j],j))
  $('tray').children[board.answer[i]].click();$('tray').children[i].click()
 }
 check(d.pending,'pending')
 if(winTimer)click('Skip animation');click('Follow the footprints');check(d.pending,'kitchen interrupted');click('Pause');click('Next');check(document.querySelector('.dish3'),'baked tart');click('Next');click('Back');click('Skip to dinner');check(!d.pending,'dinner arrived');click('Replay')
 if(!paused)click('Pause')
 for(let step=0;step<plateOrder.length;step++){
  const id=[0,3,4,8,5,6,7][step]
  check(course===id&&document.querySelector('.dish'+id),'wrong dinner image '+step)
  check(document.querySelectorAll('.steps .here').length===step+1,'wrong dinner count '+step)
  if(step===4){click('Back');check(course===8,'pickles back');click('Next');check(course===5,'lemon next')}
  click(step===6?'Set the table':'Next')
 }
 click('Menu');click('Previous');check($('panel').textContent.includes('6 of 6'),'wrap back');click('Next')
 let visits=0
 for(let p=0;p<menuPages.length;p++){
  check($('panel').textContent.includes((p+1)+' of 6'),'dinner menu count')
  if(p===2){click("How we made it");check(document.querySelector(".dish1"),"ribbons");click("Wind the spiral");check(document.querySelector(".dish2"),"ricotta");click("See the ribbons");click("Back to the tart")}
  for(let id of menuPages[p][3]){
   const crop=G.crops[Math.floor(id/5)][id%5]
   click(crop);check($('panel').textContent.includes(gatherings[id]),'harvest '+crop);click('Back to the menu');visits++
  }
  click('Next')
 }
 check(visits===37,'dish count');console.log('PASS seven dinner scenes and two optional prep views, back and forward, six menu pages, 37 links to 35 harvests');click('×');click('Letter');click('×');click('Garden');click('Return to the table')
 check(document.documentElement.scrollWidth<=window.innerWidth,'overflow')
 groupView('p6');click('View reward');click('Play record');check(d.music&&d.waltz,'gramophone');click('Stop record');click('×');groupView('p11');click('View reward');click('Set to local time')
 check($('when').textContent.length>2&&$('work').querySelectorAll('.dial g').length===2,'live hands');click('×');check(clockLoop===null,'clock did not stop')
 groupView('p10');click('View reward');click('Work the pump');check($('work').classList.contains('pumping'),'pump action');click('×')
 const visible=el=>el.getBoundingClientRect()
 let touched=0,smallest=1e5
 for(let i=0;i<7;i++){
  groupView('w'+i)
  for(let j=0;j<5;j++){
   const pin=document.querySelectorAll('.pin')[j]
   const area=visible(pin.parentNode),rect=visible(pin)
   check(rect.top>=area.top&&rect.bottom<=area.bottom&&rect.left>=area.left&&rect.right<=area.right,'clipped pin '+i+','+j)
   smallest=Math.min(smallest,rect.width,rect.height)
   pin.click()
   check(document.querySelector('.room h2').textContent.startsWith(G.crops[i][j]),'bed name')
   check(document.documentElement.scrollWidth<=window.innerWidth,'room overflow')
   check(document.querySelector('.cropNote').textContent===gatherings[i*5+j],'harvest note')
   for(let k=0;k<5;k++){
    const key='w'+i+'-'+(5*j+k+1)
    const el=document.querySelectorAll('.levels button')[k]
    check(!el.disabled,'main gate')
    smallest=Math.min(smallest,visible(el).width,visible(el).height)
    el.click()
    check(board.id===key,'mismatch '+key)
    click('Map')
    check(bed===j,'lost bed')
    touched++
   }
  }
  click('View room');click('Back')
 }
 check(smallest>=44,'small marker '+smallest)
 d.wins=d.wins.filter(id=>!id.startsWith('w6-'))
 groupView('w6');chooseBed(4)
 check(document.querySelectorAll('.levels button')[4].disabled,'final lock');click('Still to grow');check($('panel').querySelector('.routes').innerHTML.includes('w6-1'),'remaining route');click('×')
 check(document.documentElement.scrollWidth<=window.innerWidth,'overflow')
 for(let j=0;j<4;j++){
  const t=G.secrets[j][1];groupView(t);click(G.secrets[j][2])
  for(let b of BOARDS['s'+j]){
   play(b.id)
   while(st.a.includes(-1)){
    const i=g.ids.find(u=>st.a[u]<0&&!g.tryMove(st.a,b.answer[u],u));tap(b.answer[i]);tap(i)
   }
  }
 }
 check(!available('s4'),'early fifth')
 d.wins.push(...BOARDS.w6.map(b=>b.id));hub(2);click('Look under the snow')
 for(let b of BOARDS.s4){
  play(b.id)
  while(st.a.includes(-1)){
   const i=g.ids.find(u=>st.a[u]<0&&!g.tryMove(st.a,b.answer[u],u));tap(b.answer[i]);tap(i)
  }
 }
 if(winTimer)click('Skip animation');click('See reward');check($('panel').innerHTML.includes('crumbs'),'epilogue');click('Return to the table')
 check(G.checked(JSON.parse(JSON.stringify(d))).wins.length===275,'full save')
 console.error('PASS · '+touched+' levels, 35 beds, smallest '+smallest+'px, 25 secret wins, epilogue at width '+window.innerWidth)
 console.error('PASS browser · complete route, target '+width+' · width '+window.innerWidth)
}finally{if(previous===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,previous)}
}
fs.writeFileSync('_test.html',s.replace('</body>','<script>('+test.toString()+')()</script></body>'))
