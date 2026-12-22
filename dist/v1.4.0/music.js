'use strict'
// Both parts start at the same audio time. Keep the current tune decoded
// across screen changes, and release the previous one when the tune changes.
let scoreBus=null,nowPlaying=null,pendingSong=null,songToken=0
let musicFailure=false
const musicTitles=['Snowfall','Winter Waltz']
const layersFor=n=>n>=140?1:n>=30?.52:0
function decodePart(data){
 const raw=atob(data),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Promise((resolve,reject)=>ctx.decodeAudioData(bytes.buffer,resolve,reject))
}
function readSong(index){
 if(!pendingSong||pendingSong.index!==index){
  const sheet=WinterRecordings[index]
  pendingSong={index,ready:Promise.all([decodePart(sheet.main),decodePart(sheet.trim)])}
 }
 return pendingSong.ready
}
function stopMusic(fade=.16){
 ++songToken
 if(!scoreBus)return
 const {master,sources,at,index,period,offset}=scoreBus,t=ctx.currentTime
 nowPlaying={index,position:(offset+Math.max(0,t-at))%period}
 master.gain.cancelScheduledValues(t)
 master.gain.setTargetAtTime(0,t,fade/4)
 for(const source of sources)source.stop(t+fade+.1)
 setTimeout(()=>master.disconnect(),(fade+.15)*1000)
 scoreBus=null
}
function harvestSound(){
 if(scoreBus)scoreBus.trim.gain.setTargetAtTime(layersFor(total()),ctx.currentTime,1.4)
}
async function score(){
 if(!ctx||!d.music||document.hidden)return stopMusic()
 const index=+d.waltz
 if(scoreBus&&index===scoreBus.index){++songToken;harvestSound();return}
 const token=++songToken
 try{
  const buffers=await readSong(index)
  if(token!==songToken||!d.music||document.hidden||$('winterGate'))return
  const swapping=!!scoreBus
  if(swapping)stopMusic(.55)
  const master=ctx.createGain(),trim=ctx.createGain(),at=ctx.currentTime+.04
  const period=Math.min(...buffers.map(b=>b.duration))
  const offset=nowPlaying&&nowPlaying.index===index?nowPlaying.position:0
  master.connect(ctx.destination)
  trim.connect(master)
  trim.gain.value=layersFor(total())
  master.gain.setValueAtTime(0,at)
  master.gain.linearRampToValueAtTime(.19,at+(swapping?.42:offset?.20:.065))
  const sources=buffers.map((buffer,i)=>{
   const source=ctx.createBufferSource()
   source.buffer=buffer
   source.loop=true
   source.loopEnd=period
   source.connect(i?trim:master)
   source.start(at,offset)
   return source
  })
  scoreBus={index,master,trim,at,period,offset,sources}
  musicFailure=false;syncMusic()
 }catch(error){
  if(token!==songToken)return
  pendingSong=null;stopMusic();musicFailure=true
  d.music=false;save();syncMusic()
  if($('pref-music'))settings()
 }
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopMusic();clearInterval(ambientTimer)}
 else if(ctx&&!$('winterGate'))audio()
})
function musicKey(){
 return btn('<svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28"><path fill="currentColor" d="M10 6L27 3V22a5 4 0 1 1-3-3.7V10l-11 2v13a5 4 0 1 1-3-3.7Z"/><path class="slash" d="M4 3L29 29" stroke="#061b28" stroke-width="6"/><path class="slash" d="M4 3L29 29" stroke="currentColor" stroke-width="2.5"/></svg>','switchMusic()','musicKey','aria-label="Music" title="Music" aria-pressed="'+d.music+'"')
}
function syncMusic(){
 if(document.querySelectorAll)document.querySelectorAll('.musicKey').forEach(el=>{
  el.setAttribute('aria-pressed',String(d.music))
  el.title=musicFailure?'Music unavailable. Try again':d.music?musicTitles[+d.waltz]+' · Turn music off':'Turn music on'
 })
}
function switchMusic(){d.music=!d.music;musicFailure=false;audio();save()}
function soundCard(){
 const title=musicTitles[+d.waltz]
 return '<div class="nowPlaying">'+(full('p6')?'<span class="jukebox '+(d.music?'turning':'')+'">'+construction(6,5)+'</span>':'<span class="vinyl" aria-hidden="true"><i></i></span>')+
 '<span><b>'+title+'</b><small>'+(musicFailure?'Music could not load. Tap Music to retry.':d.waltz?'Pizzicato strings and sleigh bells':'Piano, nylon guitar and celesta')+'</small></span></div>'
}
