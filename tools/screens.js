const fs=require('fs')
const base=fs.readFileSync('index.html','utf8')
const allGlass="d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));d.lights.trays=Bloom.range(21);for(let j=0;j<7;j++){d.lights.orders[j]=Lights.solve(j)[0];d.lights.done.push(j)};"
const examples={
  lpartial:"d=G.empty();d.wins=BOARDS.w2.slice(0,5).map(b=>b.id);hub(2);journalPage(0,2)",lsolved:allGlass+"d.lights.orders[7]=Lights.solve(7)[0];d.lights.done.push(7);Lights.playTray(21);st.a=board.answer.slice();d.lights.trays.push(21);paint()",lstar:allGlass+"d.lights.orders[7]=Lights.solve(7)[0];d.lights.done.push(7);Lights.playTray(21)",lmid:allGlass+"d.lights.done=[0,2,3,5];Lights.home()",lbook:"hub(2);journalPage(0)",lblank:"d=G.empty();hub(2)",lstart:"Lights.home()",ltray:"Lights.playTray(0)",lhalf:"d.lights.trays=[0,2];Lights.room(0)",lorder:"d.lights.trays=[0,1,2];Lights.order(0)",lmeta:allGlass+"Lights.order(7)",lkey:allGlass+"Lights.order(7);Lights.notes()",lend:allGlass+"Lights.order(7);d.lights.orders[7]=Lights.solve(7)[0];Lights.check();d.lights.trays.push(21);Lights.dawn()",lhome:allGlass+"Lights.home()",lwin:"Lights.playTray(0);st.a=board.answer.slice();Lights.wonTray(0)",lhub:allGlass+"hub(0)",

  short:"d=G.empty();WinterUpdates.badge=()=>'<button class=\"winterBadge\">Ready offline · v'+winterChanges[0].version+'</button>';intro()",short2:"showInstallLink=()=>true;WinterUpdates.badge=()=>'<button class=\"winterBadge\">Ready offline · v'+winterChanges[0].version+'</button>';intro()",tomatoes:"d=G.empty();d.wins=[BOARDS.w1[0].id];hub(0)",firstpea:"d=G.empty();d.wins=[BOARDS.w0[0].id];hub(0)",song:"d.music=true;settings()", pump:"d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));groupView('p10');reward();pumpAgain()", fullroom:"d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));roomView('w5',3)", blank:"d=G.empty();settings()", gram:"groupView('p6');reward()", fulljournal:"d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));hub(2)", 
  landing:"d=G.empty();intro();enter()", peas:"d=G.empty();groupView('w0')", classic:"d=G.empty();groupView('p0')", shoot:"play('p0-1');tap(3);tap(6)",
  whatsnew:'WinterUpdates.history()',
  update:"play('p0-1',true);WinterUpdates.gate(winterChanges[0].version,winterChanges,'1.3.0')",
  catchup:"WinterUpdates.gate(winterChanges[0].version,winterChanges,'1.0.0')",
  warning:"play('p0-1',true);fail=true;WinterUpdates.gate(winterChanges[0].version,winterChanges,'1.3.0')",
  greeting:"WinterUpdates.gate(winterChanges[0].version,winterChanges,'1.3.0',true)",
  ios:'showInstallLink=()=>true;intro()',guide:'installGuide()',guide2:'installGuide();guidePage(1)',guide3:'installGuide();guidePage(2)',guide4:'installGuide();guidePage(3)',title:'intro()',garden:'hub(0)',projects:'hub(1)',journal:'hub(2)',project:"groupView('p10')",room:"roomView('w5',0)",tray:"play('w6-25',true)",tools:"play('w6-25',true);settings()",lessons:"play('p0-1',true);practiceMenu()",demo:"startPractice(0,'p0-1')",help:"play('p0-1',true);help()",album:'hub(2);moments()',win:"play('w5-5',true);st.a=board.answer.slice();showWin(true,true)",gift:"play('p0-1',true);packetMenu()",reward:"groupView('p11');reward()",dinner:'table()',menu:'table();meal(2)',letter:'table();letter()',course:'paused=true;plate(3)',fresh:'d=G.empty();intro()',early:"d.wins=['p0-1'];hub(0)",extra:"groupView('s1')"
}
for(const [name,code] of Object.entries(examples)){
 const full=['tray','tools','dinner','menu','letter','course','extra','reward'].includes(name)
 const fixtures=full?"d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));d.seen=['s0','s1','s2','s3','s4'];":`for(const [t,n] of Object.entries({p0:5,p1:4,p2:3,p3:5,p5:4,p6:5,p7:4,p10:7,p11:8,w0:25,w1:18,w2:9,w3:21,w4:6,w5:4}))d.wins.push(...BOARDS[t].slice(0,n).map(b=>b.id));if('${name}'==='win')d.wins.push('w5-5');`
 fs.writeFileSync('_ui-'+name+'.html',base.replace('</body>','<style>body::-webkit-scrollbar{display:none}</style><script>save=()=>{};d=G.empty();d.quiet=d.noLessons=true;'+fixtures+code+'</script></body>'))
}
