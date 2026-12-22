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
 return '<div class="rewindArt">'+art+'</div><p>'+label+'<small>'+k+' of '+ids.length+' earned so far</small></p>'
}
function rewind(t='house'){
 const choices=['house',...G.all.filter(k=>count(k))]
 const size=t==='house'?total():count(t)
 const select='<select aria-label="Picture" id="collection" onchange="rewind(this.value)">'+choices.map(k=>'<option value="'+k+'" '+(k===t?'selected':'')+'>'+(k==='house'?'From the path':G.name(k))+'</option>').join('')+'</select>'
 modal('Look back','<div class="history">'+select+'<div id="past">'+timeView(t,size)+'</div><input id="scrub" type="range" aria-label="Trays completed" min="0" max="'+size+'" value="'+size+'" oninput="scrubTo(+this.value)"><div class="actions">'+btn('Before','scrubTo(0)')+btn('Previous','scrubTo(+$(&quot;scrub&quot;).value-1)')+btn('Next','scrubTo(+$(&quot;scrub&quot;).value+1)')+btn('Now','scrubTo('+size+')')+'</div><small>Looking back keeps your garden as it is.</small></div>')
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
 modal('Same seed packet',(here?'<p>Hand over a clean copy of this tray. Your moves and harvest stay saved.</p><h2>'+packetCode(here)+'</h2>'+btn('Pass this tray','passTray()','primary')+(won(here)?giftTags():''):'')+'<div class="note"><p>On another device, enter the packet code here. Only the puzzle travels.</p><input id="packetCode" autocomplete="off" maxlength="16" aria-label="Packet code" placeholder="B1-P0-1"><p id="packetMsg" role="status"></p>'+btn('Open a copy','passTray(true)')+'</div>')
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
 return '<div class="note"><h2>Leave a favorite</h2><p>Save a clean tray in the journal for the other gardener.</p><div class="actions">'+players.map((name,i)=>btn('For '+name,'leaveGift('+i+')')).join('')+'</div></div>'
}
function leaveGift(i,replace=false){
 if(!board||lesson||!won(board.id)||!players[i])return
 const other=d.gifts[i]
 if(other&&other!==board.id&&!replace)return modal('Change the tray for '+players[i]+'?','<p>Their current packet holds '+giftTitle(other)+'.</p>'+btn('Keep it','hide()')+btn('Change tray','leaveGift('+i+',true)','primary'))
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
 modal('Still to grow','<p>Choose a set to open its first unfinished tray. Your other moves will stay saved.</p><div class="routes">'+remainingPaths()+'</div><p class="sub">The last conservatory tray opens after the other 249. Hidden trays are a bonus.</p>')
}
