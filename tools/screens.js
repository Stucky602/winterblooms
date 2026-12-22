const fs=require('fs')
const base=fs.readFileSync('index.html','utf8')
const examples={
  landing:"d=G.empty();intro();enter()", peas:"d=G.empty();groupView('w0')", classic:"d=G.empty();groupView('p0')", shoot:"play('p0-1');tap(3);tap(6)",
  whatsnew:'WinterUpdates.history()',
  update:"play('p0-1',true);WinterUpdates.gate('1.3.0',winterChanges,'1.1.0')",
  catchup:"WinterUpdates.gate('1.3.0',winterChanges,'1.0.0')",
  warning:"play('p0-1',true);fail=true;WinterUpdates.gate('1.3.0',winterChanges,'1.1.0')",
  greeting:"WinterUpdates.gate('1.3.0',winterChanges,'1.1.0',true)",
  ios:'showInstallLink=()=>true;intro()',guide:'installGuide()',guide2:'installGuide();guidePage(1)',guide3:'installGuide();guidePage(2)',guide4:'installGuide();guidePage(3)',title:'intro()',garden:'hub(0)',projects:'hub(1)',journal:'hub(2)',project:"groupView('p10')",room:"roomView('w5',0)",tray:"play('w6-25',true)",tools:"play('w6-25',true);settings()",lessons:"play('p0-1',true);practiceMenu()",demo:"startPractice(0,'p0-1')",help:"play('p0-1',true);help()",album:'hub(2);moments()',win:"play('w5-5',true);st.a=board.answer.slice();showWin(true,true)",gift:"play('p0-1',true);packetMenu()",reward:"groupView('p11');reward()",dinner:'table()',menu:'table();meal(2)',letter:'table();letter()',course:'paused=true;plate(2)',fresh:'d=G.empty();intro()',early:"d.wins=['p0-1'];hub(0)",extra:"groupView('s1')"
}
for(const [name,code] of Object.entries(examples)){
 const full=['tray','tools','dinner','menu','letter','course','extra','reward'].includes(name)
 const fixtures=full?"d.wins=G.all.flatMap(t=>BOARDS[t].map(b=>b.id));d.seen=['s0','s1','s2','s3','s4'];":`for(const [t,n] of Object.entries({p0:5,p1:4,p2:3,p3:5,p5:4,p6:5,p7:4,p10:7,p11:8,w0:25,w1:18,w2:9,w3:21,w4:6,w5:4}))d.wins.push(...BOARDS[t].slice(0,n).map(b=>b.id));if('${name}'==='win')d.wins.push('w5-5');`
 fs.writeFileSync('_ui-'+name+'.html',base.replace('</body>','<style>body::-webkit-scrollbar{display:none}</style><script>save=()=>{};d=G.empty();d.quiet=d.noLessons=true;'+fixtures+code+'</script></body>'))
}
