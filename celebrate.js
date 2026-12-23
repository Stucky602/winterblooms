// Saving happens in tap() before this presentation. No timer grants a reward.
let winTimer=null
function stopReveal(){
 if(winTimer!==null){clearTimeout(winTimer);winTimer=null}
 const tray=$('tray')
 if(tray&&tray.classList)tray.classList.remove('flowering')
}
function still(){
 return d.quiet||!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}
function reveal(first){
 if(!document.querySelector||lesson)return
 const tray=$('tray')
 if(!tray)return
 if(still()){showWin(first);return}
 tray.classList.add('flowering')
 for(let i of g.ids){
  const x=i%g.n,y=Math.floor(i/g.n)
  tray.children[i].style.setProperty('--wait',((x+y)*.035)+'s')
 }
 $('status').innerHTML='<strong>Tray complete</strong>'
 $('controls').dataset.key=''
 $('controls').innerHTML=btn('Skip animation','showWin('+first+',true)')
 if(d.sound)tone(72,.52)
 winTimer=setTimeout(()=>{winTimer=null;if($('tray')===tray&&g.valid(st.a,true))showWin(first)},720)
}
function showWin(first=true,skip=false){
 stopReveal()
 if(!board||lesson||!g.valid(st.a,true))return
 const fast=skip||still(),t=group,i=+t.slice(1),slot=+board.id.split('-')[1]
 const place=d.wins.indexOf(board.id),preview={...d,wins:d.wins.slice(0,place)},after={...d,wins:d.wins.slice(0,place+1)}
 const n=G.count(after,t),m=BOARDS[t].length,finished=full(t)
 let art,old,part,caption,progress=n,size=m
 if(t[0]==='w'){
  const j=Math.floor((slot-1)/5),crop=G.crops[i][j]
  const before=Rooms.counts(preview,i),now=Rooms.counts(after,i)
  old=Rooms.render(i,before);art=Rooms.render(i,now)
  progress=now[j];size=5
  part=progress===5?crop+' gathered':crop+' · '+progress+' of 5 trays'
  caption=progress===5?gatherings[i*5+j]:G.name(t)+' · '+['','First shoots','Young plants','Filling out','Almost ready to pick'][progress]
 }else if(t[0]==='p'){
  old='<div class="relic">'+construction(i,n-1)+'</div>';art='<div class="relic">'+construction(i,n)+'</div>'
  part=buildNames[i].split('|')[n-1]+' added'
  caption=G.name(t)+' · '+n+' of '+m+' pieces'
  if(i===10&&n===9)caption='A splash of water at the top primes the pump.'
  if(i===1&&n===4)caption='There’s a sheltered spot under the eaves for a robin’s nest.'
 }else{
  old='<div class="relic">'+discovery(i,n-1)+'</div>'
  art='<div class="relic">'+discovery(i,n)+'</div>'
  part=finds[i][n-1][0];caption=n===m?'Discovery complete':n+' of '+m+' hidden trays'
 }
 const bump=first&&total()===125&&t[0]!=='s'&&!d.cellar.door
 const dest=d.pending?'Follow the footprints':finished?'See reward':t[0]==='w'&&progress===5?'View map':'Next tray'
 const back=t[0]==='w'?'Map':t[0]==='p'?'Projects':'Journal'
 const heading=!first?'Tray replayed':d.pending?'The garden is complete':n===m?'Set complete':progress===size?'Harvest ready':'Tray complete'
 const dots=Bloom.range(size).map(j=>'<i class="'+(j<progress?'lit ':'')+(j===progress-1?'earned':'')+'"></i>').join('')
 // Repaint the solved controls behind the dialog. Closing it stays on the tray.
 paint()
 modal(heading,'<div class="winBox '+(fast?'fast':'')+'"><div class="gain">'+old+'<div class="arrive">'+art+'</div></div><div class="stamp">'+dots+'</div><div class="result"><h2>'+part+'</h2><p>'+caption+'</p>'+(first?'':'<small>You’ve already earned this reward.</small>')+'</div><div class="actions">'+(bump?'<div class="looseBoard"><p>Something rattles under your boot. The floor by the broom sounds hollow.</p>'+btn('Investigate','Cellar.visit(0)','primary')+'</div>':'')+(dest==='View map'?'':btn(back,t[0]==='w'?'groupView(group)':t[0]==='p'?'hub(1)':'hub(2)'))+btn(dest,'hide();advance()','primary')+'</div>'+(t[0]==='w'&&progress===5&&!d.pending&&!d.lights.done.includes(i)?Lights.entry(i):'')+btn('See solved tray','hide()','flat')+btn('Pass tray','packetMenu()','flat')+'</div>')
 if(!fast&&d.sound)[60,64,67,72].forEach((note,k)=>tone(note,.9,.04+k*.19,.04))
 else if(d.sound)chime()
}
