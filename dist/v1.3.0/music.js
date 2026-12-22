// A phrase spans eight measures. Alternating answers leave space for garden sounds.
const WinterScore=(()=>{
 const chords=[
  [48,55,64,71],[43,55,59,62],[45,52,60,67],[41,53,57,64],
  [50,57,62,65],[40,52,59,67],[43,50,59,65],[47,55,62,67]
 ]
 const harmony=[0,1,2,3,4,5,3,6, 0,7,2,5,3,4,6,0, 3,5,4,2,3,0,4,6, 2,5,3,1,4,6,0,0]
 const tunes=[
 [[76,0,79],[74,0,71],[72,76,0],[69,0,0],[65,69,72],[71,0,67],[69,0,65],[67,0,0],
  [72,0,76],[74,71,0],[69,0,72],[67,0,0],[69,72,76],[77,0,74],[71,0,74],[72,0,0],
  [77,0,76],[71,0,67],[69,72,74],[76,0,72],[69,0,65],[64,67,0],[65,69,72],[71,0,0],
  [72,0,69],[67,0,71],[69,72,0],[74,0,67],[65,0,69],[71,74,0],[72,0,0],[0,0,0]],
 [[79,76,72],[71,74,79],[81,79,76],[77,0,72],[74,77,81],[79,76,71],[72,69,65],[67,0,71],
  [76,79,83],[86,83,79],[81,76,72],[71,0,67],[69,72,77],[81,77,74],[79,74,71],[72,0,0],
  [69,72,76],[79,76,71],[74,69,65],[64,0,69],[72,77,81],[79,76,72],[74,77,81],[83,0,79],
  [81,79,76],[79,76,71],[72,69,65],[67,0,71],[74,69,65],[67,71,74],[76,72,67],[72,0,0]]]
 function beat(tick,waltz,progress){
  const bar=Math.floor(tick/3)%32,i=tick%3,chord=chords[harmony[bar]],n=tunes[+waltz][bar][i],out=[]
  if(!i)out.push([chord[0],2.65,.038,0],[chord[1],2.1,.012,.035])
  if(n){
   out.push([n,i?1.48:2,i?.028:.035,0],[n+12,.48,.004,.006])
   if(waltz)out.push([n+19,.32,.002,.012])
  }
  if(i&&(waltz||progress>=30))out.push([chord[i+1],1.25,.014,.022])
  if(progress>=140&&i===2&&bar%4===1)out.push([chord[2]+12,2.3,.012,.12])
  return out
 }
 return {beat}
})()
let scoreBus=null,nextNote=0,beatIndex=0,currentTune
function stopMusic(){
 clearInterval(interval);interval=null
 if(!scoreBus)return
 const old=scoreBus,t=ctx.currentTime
 old.gain.cancelScheduledValues(t)
 old.gain.setTargetAtTime(0,t,.045)
 setTimeout(()=>old.disconnect(),400)
 scoreBus=null
}
function score(){
 if(!ctx||document.hidden||!d.music)return stopMusic()
 if(currentTune!==undefined&&currentTune!==d.waltz)beatIndex=0
 if(scoreBus&&currentTune===d.waltz)return
 stopMusic()
 currentTune=d.waltz
 scoreBus=ctx.createGain();scoreBus.connect(ctx.destination)
 nextNote=ctx.currentTime+.04
 const step=currentTune?.44:.62
 function pump(){
  if(document.hidden||ctx.state!=='running')return
  const now=ctx.currentTime
  if(nextNote<now)nextNote=now+.025
  while(nextNote<now+.22){
   for(const [note,len,gain,lag] of WinterScore.beat(beatIndex,currentTune,total()))
    playNote(note,len,nextNote-now+lag,gain,scoreBus)
   nextNote+=step;beatIndex=(beatIndex+1)%96
  }
 }
 pump();interval=setInterval(pump,80)
}
function musicKey(){
 return btn('<svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28"><path fill="currentColor" d="M10 6L27 3V22a5 4 0 1 1-3-3.7V10l-11 2v13a5 4 0 1 1-3-3.7Z"/><path class="slash" d="M4 3L29 29" stroke="#061b28" stroke-width="6"/><path class="slash" d="M4 3L29 29" stroke="currentColor" stroke-width="2.5"/></svg>','switchMusic()','musicKey','aria-label="Music" title="Music" aria-pressed="'+d.music+'"')
}
function syncMusic(){
 if(document.querySelectorAll)document.querySelectorAll('.musicKey').forEach(el=>el.setAttribute('aria-pressed',String(d.music)))
}
function switchMusic(){d.music=!d.music;audio();save()}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopMusic();clearInterval(ambientTimer)}
 else if(ctx&&!$('winterGate'))audio()
})
// A soft struck-string voice. Each attack has a short woody overtone,
// with a quieter second string that rings a few cents away from the first.
function playNote(note,len,delay,gain,bus){
 const bass=note<60
 tone(note,len,delay,gain*.76,'sine',bus)
 tone(note+.047,len*.87,delay+.01,gain*.27,'sine',bus)
 tone(note+12.01,len*.55,delay,gain*(bass?.36:.22),'sine',bus)
 tone(note+19.04,len*.39,delay+.003,gain*(bass?.15:.095),'sine',bus)
 if(!bass)tone(note+24.12,.21,delay,gain*.05,'sine',bus)
}
