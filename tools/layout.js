// Run as a local generated page in a disposable test profile. No real save writes.
const fs=require('fs')
function layout(){
 save=()=>{};d=G.empty();d.quiet=true;d.noLessons=true
 const problems=new Set(),stats={pages:0,targets:0,min:999}
 function inspect(name){
  stats.pages++
  const root=$('overlay').hidden?app:$('panel')
  if(document.documentElement.scrollWidth>innerWidth+1||root.scrollWidth>root.clientWidth+2)problems.add(name+' wide '+root.scrollWidth+'/'+root.clientWidth)
  for(const button of root.querySelectorAll('button:not(:disabled),.btn,select,input[type=range]')){
   const b=button.getBoundingClientRect()
   if(!b.width||!b.height)continue
   stats.targets++
   stats.min=Math.min(stats.min,b.width,b.height)
   if(b.width<43.98||b.height<43.98||b.left<-.5||b.right>innerWidth+.5)problems.add(name+' '+(button.textContent||button.className).slice(0,23)+' '+Math.round(b.width)+'x'+Math.round(b.height))
  }
 }
 const detect=showInstallLink;showInstallLink=()=>true;intro();inspect('iOS');showInstallLink=detect;installGuide();for(let n=0;n<4;n++){guidePage(n);inspect('install '+n)}hide()
 intro();inspect('title');enter();inspect('first');settings();inspect('settings');hide()
 for(let j=0;j<8;j++){startPractice(j,'p0-1');inspect('demo'+j)}
 leavePractice();help();inspect('help');hide();practiceMenu();inspect('demos');hide()
 d.wins=[...G.main,'s0','s1','s2','s3','s4'].flatMap(t=>BOARDS[t].map(b=>b.id))
 d.seen=['s0','s1','s2','s3','s4'];d.gifts=['p0-1','w6-25']
 for(let j=0;j<3;j++){hub(j);inspect('hub'+j)}
 d.wins=d.wins.filter(x=>x[0]!=='s');const all=d.wins.slice();d.wins=d.wins.slice(0,249);winterList();inspect('remaining');d.wins=all;rewind();inspect('history');moments();inspect('album');hide()
 for(const t of G.all){
  groupView(t);inspect(t);reward();inspect(t+' reward');hide()
  play(BOARDS[t][BOARDS[t].length-1].id,true);inspect(t+' play')
 }
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  roomView('w'+i,j);inspect('room '+i+'/'+j)
 }
 for(let i=0;i<8;i++){paused=true;plate(i);inspect('plate'+i)}
 table();inspect('table')
 for(let j=0;j<5;j++){meal(j);inspect('dinner '+j)}
 for(let j=0;j<35;j++){sourceBed(j,0);inspect('ingredient '+j)}
 letter();inspect('letter');hide()
 console.error('LAYOUT '+innerWidth+' '+JSON.stringify(stats)+' problems '+problems.size+' '+JSON.stringify([...problems].slice(0,10)))
}
const html=fs.readFileSync('index.html','utf8').replace('<script src="game.js"></script>',()=>'<script>'+fs.readFileSync('game.js','utf8').replace('steve-shari-winter-1','winter-qa-layout')+'</script>')
fs.writeFileSync('_layout.html',html.replace('</body>','<script>('+layout.toString()+')()</script></body>'))
