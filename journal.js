'use strict'
function returnPlace(){
 let target=d.last
 const needsWork=id=>d.drafts[id]&&d.drafts[id].a.includes(-1)
 const touched=id=>needsWork(id)&&(d.drafts[id].past.length||d.drafts[id].future.length||d.drafts[id].r>=0)
 if(!touched(target)&&!won(target)){
  const other=Object.keys(d.drafts).reverse().find(id=>!won(id)&&touched(id))
  if(other)target=other
 }
 if(won(target)&&!needsWork(target)){
  const [t,index]=target.split('-'),k=Math.floor((+index-1)/5)
  if(t[0]==='w'&&!full(t)){
   const local=BOARDS[t].slice(5*k,5*k+5).find(b=>!won(b.id)&&G.allowed(d,b))
   if(!local)return {room:t,k,label:G.name(t)+' · Map'}
   target=local.id
  }else target=G.next(d,t)||target
 }
 const [t,n]=target.split('-')
 return {target,label:G.name(t)+' · Tray '+n}
}
function timeView(t,k){
 const ids=t==='house'?d.wins.filter(x=>x[0]!=='s'):d.wins.filter(x=>x.split('-')[0]===t)
 const wins=ids.slice(0,k)
 let art,label
 if(t==='house'){
  art='<div class="portrait">'+facade({...d,wins})+'</div>'
  label=k?G.name(ids[k-1].split('-')[0])+' · Tray '+ids[k-1].split('-')[1]:'The first snowfall'
 }else if(t[0]==='w'){
  const i=+t.slice(1)
  art=Rooms.render(i,Rooms.counts({wins},i))
  label=k?G.crops[i][Math.floor((+ids[k-1].split('-')[1]-1)/5)]+' · Tray '+ids[k-1].split('-')[1]:'Before planting'
 }else if(t[0]==='s'){
  const j=+t.slice(1);art='<div class="relic">'+discovery(j,k)+'</div>';label=k?finds[j][k-1][0]:'Before the discovery'
 }else{
  const i=+t.slice(1)
  art='<div class="relic">'+construction(i,k)+'</div>'
  label=k?buildNames[i].split('|')[k-1]:'The plan'
 }
 return '<div class="rewindArt">'+art+'</div><p>'+label+'<small>'+k+' of '+ids.length+' trays</small></p>'
}
function rewind(t='house'){
 const choices=['house',...G.all.filter(k=>count(k))]
 const size=t==='house'?total():count(t)
 const select='<select aria-label="Picture" id="collection" onchange="rewind(this.value)">'+choices.map(k=>'<option value="'+k+'" '+(k===t?'selected':'')+'>'+(k==='house'?'From the path':G.name(k))+'</option>').join('')+'</select>'
 modal('Look back','<div class="history">'+select+'<div id="past">'+timeView(t,size)+'</div><input id="scrub" type="range" aria-label="Trays completed" min="0" max="'+size+'" value="'+size+'" oninput="scrubTo(+this.value)"><div class="actions">'+btn('Before','scrubTo(0)')+btn('Previous','scrubTo(+$(&quot;scrub&quot;).value-1)')+btn('Next','scrubTo(+$(&quot;scrub&quot;).value+1)')+btn('Now','scrubTo('+size+')')+'</div><small>Move the slider to see how your garden grew. Your progress is safe.</small></div>')
 $('panel').classList.add('wide')
}
function scrubTo(n){
 const range=$('scrub')
 range.value=Math.min(Math.max(0,n),+range.max)
 $('past').innerHTML=timeView($('collection').value,+range.value)
}
function packetCode(id){return 'B1-'+id.toUpperCase()}
function readPacket(code){
 const id=code.trim().toLowerCase().replace(/^b1-/,'')
 return /^b1-/i.test(code.trim())&&Object.prototype.hasOwnProperty.call(G.lookup,id)?id:null
}
function packetMenu(){
 const here=$('tray')&&!lesson&&board?board.id:null
 modal('Share a tray',(here?'<p>Pass the device to the other gardener for a fresh start on this tray. Your own moves stay saved.</p><h2>'+packetCode(here)+'</h2>'+btn('Pass this tray','passTray()','primary')+(won(here)?giftTags():''):'')+'<div class="note"><p>Playing on separate devices? Enter the code from the other screen to open a fresh copy of the puzzle.</p><input id="packetCode" autocomplete="off" maxlength="16" aria-label="Packet code" placeholder="B1-P0-1"><p id="packetMsg" role="status"></p>'+btn('Open a copy','passTray(true)')+'</div>')
}
function passTray(input=false){
 const id=input?readPacket($('packetCode').value):board.id
 if(!id){$('packetMsg').textContent='Check the code, including both dashes.';return}
 const back=$('tray')&&!lesson&&board?board.id:null
 play(id,true,-1,{id:back,guest:true,i:-1})
}
function closePacket(){
 const target=lesson.id
 lesson=null
 if(target)play(target,true)
 else hub(2)
}
let ambientTimer=null
function air(){
 clearInterval(ambientTimer)
 if(!ctx||!d.ambient)return
 let step=0
 function drop(){
  if(document.hidden)return
  const note=[81,72,79,76,84,74][step%6]
  tone(note,.32,0,.011)
  tone(note-12,.6,.07,.006)
  if(full('p10'))tone(note+3,.33,.32,.007)
  if(full('p1')&&step%5===2)[91,95,93].forEach((n,j)=>tone(n,.15,.5+.1*j,.005))
  step++
 }
 drop();ambientTimer=setInterval(drop,3900)
}
// These two named packets stay in the local garden. Only the board ID is stored.
const players=['Steve','Shari']
function giftTags(){
 return '<div class="note"><h2>Leave a favorite</h2><p>Leave this puzzle in the journal for the other gardener to solve.</p><div class="actions">'+players.map((name,i)=>btn('For '+name,'leaveGift('+i+')')).join('')+'</div></div>'
}
function leaveGift(i,replace=false){
 if(!board||lesson||!won(board.id)||!players[i])return
 const other=d.gifts[i]
 if(other&&other!==board.id&&!replace)return modal('Change the tray for '+players[i]+'?','<p>You’ve already saved '+giftTitle(other)+'.</p>'+btn('Keep it','hide()')+btn('Change tray','leaveGift('+i+',true)','primary'))
 d.gifts[i]=board.id;save()
 modal('For '+players[i],'<p>'+giftTitle(board.id)+' is waiting in the journal.</p>'+btn('Back to the tray','hide()','primary'))
}
function giftTitle(id){
 const [t,k]=id.split('-')
 return G.name(t)+' · Tray '+k
}
function giftShelf(){
 if(!d.gifts.some(Boolean))return ''
 return '<div class="note"><h2>Saved for each other</h2>'+d.gifts.map((id,i)=>id?'<div class="row gift"><div><b>For '+players[i]+'</b><small>'+giftTitle(id)+'</small></div>'+btn('Open packet','openGift('+i+')')+'</div>':'').join('')+'</div>'
}
function openGift(i){
 const id=d.gifts[i]
 if(won(id))play(id,true,-1,{id:null,guest:true,i:-1})
}
// A chronological album for both gardeners. Only read prefixes of first wins.
function memoryAt(k,earlier=false){
 k=Math.min(d.wins.length,Math.max(1,k))
 const id=d.wins[k-1],t=id.split('-')[0],i=+t.slice(1)
 const n=d.wins.slice(0,k).filter(v=>v.split('-')[0]===t).length
 const state={wins:d.wins.slice(0,k-(earlier?1:0))}
 let title,art,copy
 if(t[0]==='w'){
  const j=Math.floor((+id.split('-')[1]-1)/5)
  const q=Rooms.counts(state,i)
  const stage=q[j]+Number(earlier)
  title=G.crops[i][j]
  art=Rooms.render(i,q)
  copy=stage===5?gatherings[i*5+j]:['','First shoots','Young plants','Filling out','Ready to pick'][stage]
 }else{
  const build=t[0]==='p'
  title=build?buildNames[i].split('|')[n-1]:finds[i][n-1][0]
  art='<div class="relic">'+(build?construction:discovery)(i,n-Number(earlier))+'</div>'
  copy=n===BOARDS[t].length?(build?G.projects[i][2]:G.secrets[i][3]):(build?'Piece ':'Discovery ')+n+' of '+BOARDS[t].length
 }
 return '<div class="albumArt">'+art+'</div><small>'+G.name(t)+' · Tray '+id.split('-')[1]+'</small><h2>'+title+'</h2><p>'+(earlier?'Before this tray':copy)+'</p>'
}
function moments(k=d.wins.length){
 if(!d.wins.length)return
 modal('Our winter','<div class="history"><div id="memory" aria-live="polite"></div><div class="actions"><button id="older" onclick="turnMemory(-1)">Previous</button><button id="compare" onclick="turnMemory(0)">Before</button><button id="newer" onclick="turnMemory(1)">Next</button></div><label for="albumRange" id="albumCount"></label><input type="range" id="albumRange" min="1" max="'+d.wins.length+'" value="'+k+'" oninput="turnMemory(null)"></div>')
 $('panel').classList.add('wide');turnMemory(null)
}
function turnMemory(delta){
 const bar=$('albumRange'),k=Math.max(1,Math.min(d.wins.length,+bar.value+(delta||0)))
 const earlier=delta===0&&$('compare').textContent==='Before'
 bar.value=k
 $('older').disabled=k===1
 $('newer').disabled=k===d.wins.length
 $('compare').textContent=earlier?'After':'Before'
 $('memory').innerHTML=memoryAt(k,earlier)
 $('albumCount').textContent='Memory '+k+' of '+d.wins.length
}
// List reachable unfinished sets in the same order as their maps. The locked
// final tray isn't counted as a route until every other main tray is complete.
function remainingPaths(){
 return G.main.map(t=>{
  const left=BOARDS[t].filter(b=>!won(b.id)&&G.allowed(d,b))
  if(!left.length)return ''
  return link(picture(t)+'<span class="txt">'+G.name(t)+'<small>'+left.length+' '+(left.length===1?'tray':'trays')+' ready</small></span><span class="arrow">›</span>','play',left[0].id,'entry '+(t[0]==='p'?'object':'destination'))
 }).join('')
}
function winterList(){
 if(total()===250)return
 modal('Still to grow','<p>Choose a room or project to play its first unfinished tray. Your other trays will be here when you get back.</p><div class="routes">'+remainingPaths()+'</div><p class="sub">Finish the other 249 garden and project trays to open the last tray in the conservatory. Hidden trays are optional.</p>')
}

// The index only renders the selected page. Unfound slots have no names,
// alt text, links, or art to spoil a discovery.
function journalIndex(){
 const counts=[0,G.projects.filter((_,i)=>full('p'+i)).length,d.seen.length,d.lights.done.filter(i=>i!==7||Lights.morning(d.lights)).length, total()===250&&!d.pending?menuPages.length:0]
 for(let i=0;i<7;i++)counts[0]+=Rooms.counts(d,i).filter(n=>n===5).length
 const names=['Harvests','Projects','Discoveries','Glass ornaments','Dinner dishes']
 
 const icons=[produce(30),construction(0,5),'<span class="folioSprig"></span>',Lights.art(0),'<span class="folioPlate"></span>']
 return '<div class="bookIndex"><h2>Field journal</h2>'+names.slice(0,Lights.afterDinner(d)?5:3).map((v,i)=>btn('<span class="folioArt" aria-hidden="true">'+icons[i]+'</span><span><b>'+v+'</b><small>'+counts[i]+' of '+[35,12,5,8,menuPages.length][i]+' found</small></span><strong>›</strong>','journalPage('+i+')','folioLine')).join('')+'</div>'
}
function journalPage(c,k=0){
 if(c>=3&&!Lights.afterDinner(d))return
 const found=(title,action,art='')=>btn(art+'<span>'+title+'</span>',action,'folioItem')
 const unknown=i=>'<div class="folioItem unseen" aria-label="Entry '+(i+1)+' not found"><span>?</span><small>Not found</small></div>'
 const row=(max,fn)=>'<div class="folioGrid">'+Bloom.range(max).map(i=>fn(i)||unknown(i)).join('')+'</div>'
 let body='',title=['Harvests','Projects','Discoveries','Glass ornaments','Dinner dishes'][c]
 if(c===0){
  const picked=Rooms.counts(d,k).map(v=>v===5)
  body='<p>'+G.names[k]+' · '+picked.filter(Boolean).length+' of 5 found</p>'+row(5,i=>picked[i]&&found(G.crops[k][i],'journalCrop('+k+','+i+')',produce(k*5+i)))+'<div class="actions">'+btn('Previous','journalPage(0,'+((k+6)%7)+')')+'<b>'+(k+1)+' / 7</b>'+btn('Next','journalPage(0,'+((k+1)%7)+')')+'</div><p>Finish all five trays in a bed to harvest that crop.</p>'
 }else if(c===1)body='<p>Your finished projects appear here.</p>'+row(12,i=>full('p'+i)&&found(G.name('p'+i),"groupView('p"+i+"')",picture('p'+i)))
 else if(c===2)body='<p>Four projects hide a surprise. Take a closer look once you’ve finished them.</p>'+row(5,i=>d.seen.includes('s'+i)&&found(G.name('s'+i),"groupView('s"+i+"')",picture('s'+i)))+(available('s4')&&!d.seen.includes('s4')?btn('Look under the snow','discover(4)','primary'):'')+(full('s4')?btn('Visit the snowdrops','snowdrop()'):'')
 else if(c===3)body='<p>Choose Seven lights to see the ornaments for all seven rooms.</p>'+row(8,i=>d.lights.done.includes(i)&&(i!==7||Lights.morning(d.lights))&&found(i===7?'Christmas star':G.names[i],i===7?'Lights.dawn()':'Lights.room('+i+')',Lights.art(i)))+(G.names.some((_,i)=>Lights.open(d,i))?btn('Seven lights','Lights.home()','primary'):'')
 else body='<p>Choose a dish to see which crops went into it.</p>'+row(menuPages.length,i=>total()===250&&!d.pending&&found(menuPages[i][1],'meal('+i+')',produce(menuPages[i][3][0])))
 modal(title,'<div class="folioPage">'+body+'<div class="actions">'+btn('Journal','hide()','primary')+'</div></div>')
}
function journalCrop(i,j){
 if(Rooms.counts(d,i)[j]!==5)return
 modal(G.crops[i][j],'<div class="routeArt">'+Rooms.render(i,Rooms.counts(d,i))+'</div>'+harvestNote(i,j)+'<div class="actions">'+btn('Harvests','journalPage(0,'+i+')')+btn('Visit bed',"roomView('w"+i+"',"+j+")",'primary')+'</div>')
}
function parkedTrays(){
 const ids=Object.keys(d.drafts).filter(id=>!won(id)&&d.drafts[id].past.length)
 const hidden=Object.keys(d.lights.drafts).map(Number).filter(id=>Lights.canPlay(id)&&!Lights.completed(id)&&d.lights.drafts[id].past.length)
 return [...Cellar.parked(),...ids.map(id=>link(G.name(id.split('-')[0])+' · Tray '+id.split('-')[1],'play',id)),...hidden.map(id=>btn(id===21?'The last star':id===29?'Star frame':id>=22?'Ornament · '+G.names[Lights.index(id)]:'Glass · '+G.names[Lights.index(id)]+' · '+(id%3+1),'Lights.playTray('+id+')'))]
}
function openParked(){modal('In progress','<div class="actions">'+parkedTrays().join('')+'</div>')}
