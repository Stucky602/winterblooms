'use strict'
// Both parts start at the same audio time. Keep the current tune decoded
// across screen changes, and release the previous one when the tune changes.
let scoreBus=null,nowPlaying=null,pendingSong=null,songToken=0
let musicFailure=false
const musicTitles=['Snowfall','Winter Waltz','First Thaw']
const tune=()=>d.cellar&&d.cellar.duet?2:Number(d.waltz)
const layersFor=n=>n>=140?1:n>=30?.52:0

// Use one native media element on Apple touch devices. This also works in the
// installed app, without network range requests or concurrent media elements.
const appleTouch=typeof navigator!=='undefined'&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))
let mediaOverride=null,player=null,mediaKey='',phase='off',watchdog=null,pausedByPage=false
const useMedia=()=>typeof Audio==='function'&&(mediaOverride===null?appleTouch:mediaOverride)
function musicSession(on){
 try{
  const session=navigator.audioSession
  const mode=on?'playback':'auto'
  if(session&&session.type!==mode)session.type=mode
 }catch{} // Older engines have no session selector.
}
function playable(){return d.music&&!document.hidden&&!pausedByPage&&!$('winterGate')}
function stopMusic(fade=.16,keepEffects=false){
 ++songToken;clearTimeout(watchdog)
 if(player)player.pause()
 stopWeb(fade)
 phase='off';musicFailure=false
 musicSession(keepEffects&&(d.sound||d.ambient))
 syncMusic()
}
function musicBlocked(token=songToken){
 if(token!==songToken||!playable())return
 stopMusic(0,true)
 phase='retry';musicFailure=true;syncMusic()
}
function watchStart(token,clock){
 clearTimeout(watchdog)
 let initial=clock(),checks=0
 const check=()=>{
  if(token!==songToken||!playable())return
  const now=clock()
  if(Number.isFinite(now)&&(now>initial+.015||now<initial-.1)){
   if(phase!=='playing'){phase='playing';musicFailure=false;syncMusic()}
   // Some interruptions leave a running state but freeze the playback clock.
   initial=now;checks=0
   watchdog=setTimeout(check,2500)
   return
  }
  if(++checks>=10)return musicBlocked(token)
  watchdog=setTimeout(check,350)
 }
 watchdog=setTimeout(check,300)
}
function playMedia(){
 const index=tune(),stage=index===2?0:layersFor(total()),key=index+'-'+stage
 if(scoreBus)stopWeb(0)
 if(player&&mediaKey===key&&!player.paused&&!musicFailure&&phase==='playing')return
 const token=++songToken
 clearTimeout(watchdog);phase='starting';musicFailure=false
 try{
  if(!player){
   const element=player=new Audio()
   player.loop=true
   player.preload='auto'
   try{player.volume=.25}catch{}
   player.addEventListener('pause',()=>{
    if(player===element&&useMedia()&&phase==='playing'&&player.paused&&playable())musicBlocked()
   })
  }
  if(key!==mediaKey||player.error){
   const position=mediaKey.startsWith(index+'-')?player.currentTime:0
   player.pause()
   const mp3=index===2?Thaw:stage&&typeof HarvestMusic!=='undefined'?HarvestMusic[index][stage===1?1:0]:WinterRecordings[index].main
   player.src = 'data:audio/mpeg;base64,'+mp3
   mediaKey=key
   if(position>0)try{player.currentTime=position}catch{}
  }
  // Safari requires play() in this user action, not a loadedmetadata handler.
  const playing=player.play()
  if(playing)playing.catch(()=>musicBlocked(token))
  watchStart(token,()=>player.currentTime)
 }catch{musicBlocked(token)}
 syncMusic()
}
function decodePart(data){
 const raw=atob(data),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Promise((resolve,reject)=>ctx.decodeAudioData(bytes.buffer,resolve,reject))
}
function readSong(index){
 if(!pendingSong||pendingSong.index!==index){
  const sheet=WinterRecordings[index]
  pendingSong={index,ready:Promise.all(index===2?[decodePart(Thaw)]:[decodePart(sheet.main),decodePart(sheet.trim)])}
 }
 return pendingSong.ready
}
function stopWeb(fade=.16){

 if(!scoreBus)return
 const {master,sources,at,index,period,offset}=scoreBus,t=ctx.currentTime
 nowPlaying={index,position:(offset+Math.max(0,t-at))%period}
 master.gain.cancelScheduledValues(t)
 master.gain.setTargetAtTime(0,t,Math.max(.001,fade/4))
 for(const source of sources)source.stop(t+fade+.1)
 setTimeout(()=>master.disconnect(),(fade+.15)*1000)
 scoreBus=null
}

function harvestSound(){
 if(scoreBus)scoreBus.trim.gain.setTargetAtTime(layersFor(total()),ctx.currentTime,1.4)
 if(player&&playable()&&useMedia()&&phase==='playing')playMedia()
}
async function score(wake){
 if(!ctx||!playable())return stopMusic()
 if(player&&!player.paused)player.pause()
 const index=tune()
 if(scoreBus&&index===scoreBus.index&&ctx.state==='running'&&phase==='playing'){harvestSound();return}
 const token=++songToken
 phase='starting';musicFailure=false;clearTimeout(watchdog)
 watchdog=setTimeout(()=>musicBlocked(token),9000)
 try{
  const [buffers]=await Promise.all([readSong(index),wake])
  if(token!==songToken||!playable())return
  if(ctx.state!=='running')return musicBlocked(token)
  const swapping=!!scoreBus
  if(swapping)stopWeb(.25)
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

  watchStart(token,()=>ctx.state==='running'?ctx.currentTime:NaN)
 }catch{
  if(token!==songToken)return
  pendingSong=null;musicBlocked(token)
 }
}
function pauseSound(){
 pausedByPage=true;stopMusic(0);clearInterval(ambientTimer)
}
function returnSound(){
 if(document.hidden||!pausedByPage)return
 pausedByPage=false
 if(!$('winterGate')&&(d.music||ctx))audio()
}
document.addEventListener('visibilitychange',()=>document.hidden?pauseSound():returnSound())
window.addEventListener('pagehide',pauseSound)
window.addEventListener('pageshow',returnSound)
// A locked phone may reject the automatic restart. Let the next normal tap
// recover it without turning an enabled preference off or starting two loops.
document.addEventListener('click',e=>{
 if(document.hidden||$('winterGate')||e.target.closest('.musicKey,.setting,#musicKey,#otherPlayer,#restartAudio'))return
 const needContext=d.sound||d.ambient||(d.music&&!useMedia())
 if((needContext&&(!ctx||ctx.state!=='running'))||needsTap()||
    (d.music&&useMedia()&&player&&player.paused))audio()
},true)
function needsTap(){return d.music&&(musicFailure||phase==='off')}
function musicKey(){
 return btn('<svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28"><path fill="currentColor" d="M10 6L27 3V22a5 4 0 1 1-3-3.7V10l-11 2v13a5 4 0 1 1-3-3.7Z"/><path class="slash" d="M4 3L29 29" stroke="#061b28" stroke-width="6"/><path class="slash" d="M4 3L29 29" stroke="currentColor" stroke-width="2.5"/></svg>','switchMusic()','musicKey','aria-label="'+(needsTap()?'Resume music':'Music')+'" title="Music" aria-pressed="'+(d.music&&!needsTap())+'"')
}

function playerStatus(){
 if(needsTap())return 'Music paused. Tap Restart audio.'
 if(d.music&&phase==='starting')return 'Starting music…'
 if(d.music&&phase==='playing')return useMedia()?'Using the device’s media player':'Using the game’s audio player'
 return tune()===2?'Music box, harp and celesta':d.waltz?'Pizzicato strings and sleigh bells':'Piano, guitar and celesta'
}
function syncMusic(){
 if(!document.querySelectorAll)return
 document.querySelectorAll('.musicKey').forEach(el=>{
  el.setAttribute('aria-pressed',String(d.music&&!needsTap()))
  el.title=needsTap()?'Resume music':d.music?musicTitles[tune()]+' · Turn music off':'Turn music on'
  el.setAttribute('aria-label',needsTap()?'Resume music':'Music')
 })
 const pref=$('pref-music')
 if(pref&&pref.querySelector('b')){
  pref.querySelector('b').textContent=d.music?'on':'off'
  pref.setAttribute('aria-pressed',String(d.music))
 }
 if($('songStatus'))$('songStatus').textContent=playerStatus()
 if($('musicKey')&&$('when')){
  $('musicKey').textContent=needsTap()?'Resume record':d.music?'Stop record':'Play record'
  $('when').textContent=needsTap()?'Music paused. Tap Resume record.':d.music?musicTitles[tune()]:'The record has stopped.'
 }
}
function switchMusic(){
 d.music=needsTap()||!d.music
 musicFailure=false
 audio();save()
}
// Reopen both outputs on an explicit tap if the clocks run but nothing is audible.
function restartAudio(){
 stopMusic(0)
 if(player){player.removeAttribute('src');player.load();player=null;mediaKey=''}
 if(ctx){
  try{ctx.close().catch(()=>{})}catch{}
  ctx=null;pendingSong=null
 }
 audio()
 if(d.sound)chime()
}
function otherPlayer(){
 const next=!useMedia()
 stopMusic(0);mediaOverride=next;d.music=true
 audio();save();settings()
 $('otherPlayer').focus({preventScroll:true})
}
function soundCard(){
 const title=musicTitles[tune()]
 const retry=(d.music||d.ambient||d.sound)?btn('Restart audio','restartAudio()','flat','id="restartAudio"'):''
 const alternate=d.music&&typeof Audio==='function'&&(window.AudioContext||window.webkitAudioContext)?
  btn(useMedia()?'Use game audio':'Use media player','otherPlayer()','flat','id="otherPlayer"'):''
 return '<div class="nowPlaying">'+(full('p6')?'<span class="jukebox '+(d.music?'turning':'')+'">'+construction(6,5)+'</span>':'<span class="vinyl" aria-hidden="true"><i></i></span>')+
 '<span><b>'+title+'</b><small id="songStatus" role="status">'+playerStatus()+'</small></span></div>'+(retry?'<div class="actions">'+retry+alternate+'</div>':'')
}
