// Run as a local generated page in a disposable test profile. No real save writes.
const fs=require('fs')
function layout(){
 save=()=>{};d=G.empty();d.quiet=true;d.noLessons=true
 const record=[]
 const problems=new Set(),stats={pages:0,targets:0,min:999}
 function inspect(name){
  stats.pages++
  const root=$('winterGate')||($('overlay').hidden?app:$('panel'))
  const row={name,controls:[],inactive:0,heading:root.querySelector('h2,.label,h1')?.textContent.slice(0,100)||''}
  record.push(row)
  if(document.documentElement.scrollWidth>innerWidth+1||root.scrollWidth>root.clientWidth+2)problems.add(name+' wide '+root.scrollWidth+'/'+root.clientWidth)
  for(const button of root.querySelectorAll('button,.btn,select,input[type=range],input[type=text],#packetCode')){
   const b=button.getBoundingClientRect()
   if(!b.width||!b.height)continue
   const label=(button.getAttribute('aria-label')||button.textContent||button.id||button.className).trim().replace(/\s+/g,' ')
   if(!label)problems.add(name+' unnamed control')
   if(button.disabled)row.inactive++
   row.controls.push([label,Math.round(b.width*100)/100,Math.round(b.height*100)/100,button.disabled?0:1])
   if(button.disabled)continue
   stats.targets++
   stats.min=Math.min(stats.min,b.width,b.height)
   if(b.width<43.98||b.height<43.98||b.left<-.5||b.right>innerWidth+.5)problems.add(name+' '+(button.textContent||button.className).slice(0,23)+' '+Math.round(b.width)+'x'+Math.round(b.height))
  }
 }
 const sweep=typeof location!=='undefined'&&location.search.includes('components')
 const detect=showInstallLink;showInstallLink=()=>true;intro();inspect('iOS');showInstallLink=detect;installGuide();for(let n=0;n<4;n++){guidePage(n);inspect('install '+n)}hide()
 intro();inspect('title');enter();inspect('first');for(const t of ['w0','w1','w2','w3','p0']){groupView(t);inspect('choice '+t)}hub(0);settings();inspect('settings');hide()
 for(let j=0;j<8;j++){startPractice(j,'p0-1');inspect('demo'+j)}
 leavePractice();help();inspect('help');hide();practiceMenu();inspect('demos');hide()
 hub(0);inspect('locked rooms');hub(1);inspect('locked projects');hub(2);inspect('empty journal')
 WinterUpdates.history();inspect('patch history');hide()
 play('p0-1',true);packetMenu();inspect('pass');passTray(true);inspect('bad code');passTray();inspect('guest');closePacket()
 play('p0-1',true);tap(3);tap(0);hint();inspect('dead end');undo(false);hint();inspect('clue');hint();inspect('specific move')
 d=G.empty();d.noLessons=d.quiet=true
 d.wins=[...G.main,'s0','s1','s2','s3','s4'].flatMap(t=>BOARDS[t].map(b=>b.id))
 d.seen=['s0','s1','s2','s3','s4'];d.gifts=['p0-1','w6-25']
 for(let j=0;j<3;j++){hub(j);inspect('hub'+j)}
 outside();inspect('outside');intro();inspect('final title');settings();inspect('music settings');hide()
 play('p0-2',true);packetMenu();inspect('leave a favorite');leaveGift(0);inspect('replace');leaveGift(0,true);inspect('gift confirmation');hide()
 if(sweep){
  const completeSave=d
  d=G.empty();d.quiet=d.noLessons=true
  for(const t of [...G.main.filter(k=>k.startsWith('p')),...G.main.filter(k=>k.startsWith('w')),'s0','s1','s2','s3','s4']){
   for(const b of BOARDS[t]){
    if(!G.allowed(d,b))throw Error('Attempted a locked tray '+b.id)
    play(b.id,true);inspect(b.id+' tray')
    d.wins.push(b.id);d.pending=b.id==='w6-25';st.a=b.answer.slice();paint();inspect(b.id+' solved')
    showWin(true,true);inspect(b.id+' reveal');record[record.length-1].part=document.querySelector('.result h2').textContent;hide()
   }
  }
  d=completeSave
 }
 d.wins=d.wins.filter(x=>x[0]!=='s');const all=d.wins.slice();d.wins=d.wins.slice(0,249);winterList();inspect('remaining');d.wins=all;rewind();inspect('history');moments();inspect('album');hide()
 for(const t of G.all){
  groupView(t);inspect(t);reward();inspect(t+' reward');hide()
  play(BOARDS[t][BOARDS[t].length-1].id,true);inspect(t+' play')
 }
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  roomView('w'+i,j);inspect('room '+i+'/'+j)
 }
 for(const i of plateOrder){paused=true;plate(i);inspect('plate'+i)}
 table();inspect('table');tartPrep();inspect('slicer');tartPrep(1);inspect('spiral')
 for(let j=0;j<menuPages.length;j++){meal(j);inspect('dinner '+j)}
 for(let j=0;j<35;j++){sourceBed(j,0);inspect('ingredient '+j)}
 letter();inspect('letter');hide()
 Lights.home();inspect('lights')
 for(let i=0;i<7;i++){
  Lights.room(i);inspect('shelf '+i)
  for(let id=3*i;id<3*i+3;id++){
   Lights.playTray(id);inspect('ornament '+id)
   st.a=board.answer.slice();Lights.wonTray(id);inspect('light won '+id);hide()
  }
  Lights.order(i);inspect('order '+i);d.lights.orders[i]=Lights.solve(i)[0];Lights.check();inspect('glass '+i);hide()
 }
 Lights.home();inspect('all lights');Lights.order(7);inspect('star');Lights.notes();inspect('key');hide()
 d.lights.orders[7]=Lights.solve(7)[0];Lights.check();inspect('last star');hide();Lights.playTray(21);inspect('star tray');st.a=board.answer.slice();Lights.wonTray(21);inspect('star win');Lights.dawn();inspect('breakfast')
 hub(2);for(let j=0;j<5;j++){journalPage(j);inspect('journal '+j);hide()}
 for(let k=1;k<7;k++){journalPage(0,k);inspect('crops '+k);hide()}
 
 WinterUpdates.gate(winterChanges[0].version,winterChanges,'1.0.0')
 inspect('multiple updates')
 const restart=$('winterRestart').getBoundingClientRect()
 if(restart.top<0||restart.bottom>innerHeight)problems.add('restart outside view')
 window.winterAudit={stats,record,problems:[...problems]}
 console.error('LAYOUT '+innerWidth+' '+JSON.stringify(stats)+' problems '+problems.size+' '+JSON.stringify([...problems].slice(0,10)))
}
const html=fs.readFileSync('index.html','utf8').replace('<script src="game.js"></script>',()=>'<script>'+fs.readFileSync('game.js','utf8').replace('steve-shari-winter-1','winter-qa-layout')+'</script>')
fs.writeFileSync('_layout.html',html.replace('</body>','<script>('+layout.toString()+')()</script></body>'))
