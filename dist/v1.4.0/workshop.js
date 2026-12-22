'use strict'
function robinShelf(n){
 // The base and back meet at the rear seam of the shelf.
 const back='88,221 89,133 180,110 271,133 270,221'
 const base='42,261 70,259 87,222 275,222 292,259 321,261 323,288 38,288'
 const empty='<span class="pic robinTile" style="'+(n===0?'filter:sepia(.87) brightness(.85)':n===1?'clip-path:'+contour(base):n===2?'clip-path:'+contour(back):n===3?'clip-path:'+contour('35,140 84,140 181,110 274,140 320,140 322,294 34,294'):'')+'"></span>'
 const floor=n===2?'<span class="pic robinTile" style="clip-path:'+contour(base)+'"></span>':''
 const guest='<span class="pic robinTile visitor" style="clip-path:'+contour('117,248 127,227 147,213 174,184 200,164 212,158 226,159 232,167 255,170 248,181 236,185 236,210 228,228 206,244 216,269 188,279 171,264 168,248 153,242 116,253')+'"></span>'
 return '<span class="craft" data-piece="1-'+n+'">'+empty+floor+(n===5?guest:'')+'</span>'
}
function dial(h,m,n=10){
 const turn=(degrees,length,w)=>'<g transform="rotate('+degrees+' 179 168)"><path d="M179 171V'+(168-length)+'" stroke="#241624" stroke-linecap="round" stroke-width="'+w+'"/></g>'
 const marks=Array.from({length:12},(_,i)=>'<path d="M179 118v'+(i%3?3:6)+'" stroke="#794421" stroke-width="3" transform="rotate('+(30*i)+' 179 168)"/>').join('')
 return objectArt(11,'half','clip-path:circle(14.5% at 49.45% 46.4%)')+'<svg class="dial" viewBox="0 0 362 362">'+marks+turn((h%12)*30+m/2,31,8)+(n>=7?turn(m*6,40,4):'')+(n>=8?'<circle cx="179" cy="168" r="9" stroke="#2a1a07" stroke-width="4" fill="#feb42a"/>':'')+'</svg>'
}
let clockLoop=null
function stopDial(){if(clockLoop!==null)clearInterval(clockLoop);clockLoop=null}
function setClock(){
 function tick(){
  const target=$('work')
  if(!target)return stopDial()
  const now=new Date()
  if(target.dataset.minute===String(now.getMinutes()))return
  target.dataset.minute=String(now.getMinutes())
  target.innerHTML='<span class="craft">'+objectArt(11,'projects')+dial(now.getHours(),now.getMinutes())+'</span>'
  $('when').textContent=now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})
 }
 stopDial();tick();clockLoop=setInterval(tick,1000)
}
function pump(n){
 const draw=(src,pts,extra='')=>objectArt(10,src,'clip-path:'+contour(pts)+';'+extra)
 const cut=(p,s)=>draw('half',p,s)
 let html=''
 if(!n)html=objectArt(10,'projects','filter:sepia(.87) brightness(.85)')
 else{
  if(n<10)html=n===1?draw('parts','50,272 91,272 91,262 171,262 171,274 225,274 225,343 50,343'):objectArt(10,'parts')
  if(n>=3&&n<10)html+=cut('83,88 174,88 174,118 163,159 163,179 82,179')
  if(n>=4&&n<10)html+=cut('154,102 254,102 254,172 154,172')
  if(n>=7&&n<10){
   html+=draw('projects','160,231 169,210 202,197 216,196 217,208 190,216 188,228 208,236 268,238 303,229 299,214 280,206 280,196 308,204 325,222 328,252 320,291 309,315 283,328 216,328 182,311 168,282')
   if(n===7)html+=draw('projects','162,233 195,248 245,253 298,248 326,235 326,282 305,306 269,316 210,308 176,291','filter:brightness(.62) saturate(.4)')
   html+='<i class="barrelDark"></i>'
  }
  if(n===10)html+=draw('projects','78,89 179,89 179,105 350,105 350,354 42,354 42,253 87,253 87,137 76,102')
  if(n===10){
   // A still, full bucket. In the interactive view the stream is revealed on the lift.
   html+='<span class="resting strings">'+cut('194,127 223,123 254,145 258,197 212,189 208,164 194,159')+'<svg class="strings" viewBox="0 0 362 362"><path d="M209 196Q245 190 273 198L272 220 208 221Z" fill="#8e4724"/><path d="M209 196 Q242 189 272 197" stroke="#f4b77b" stroke-width="4" fill="none"/><ellipse cx="242" cy="222" rx="59" ry="13" fill="#948378"/><path d="M204 222Q229 216 274 222M219 227L258 227" fill="none" stroke="#efe1c8" stroke-width="2"/></svg></span>'
  }
  if(n===10)html+='<svg class="strings" aria-hidden="true" viewBox="0 0 362 362"><ellipse class="pumpRing" cx="238" cy="222" rx="30" ry="6" stroke="#fff3cd" stroke-width="2.2" fill="none"/></svg>'
  if(n>=5)html+='<span class="strings rod">'+cut('124,45 136,45 136,94 124,94')+'</span>'
  if(n>=6)html+='<span class="strings pivot">'+cut('6,7 154,7 154,57 121,56 115,45 104,55 104,94 84,101 59,216 7,216')+'</span>'
  if(n===9)html+='<svg class="strings" viewBox="0 0 362 362"><path d="M143 92 Q158 82 183 66L199 38" stroke="#4e91ad" fill="none" stroke-width="8"/><path d="M143 92Q158 82 183 66L199 38" fill="none" stroke="#d6f7fb" stroke-width="3"/><path d="M226 24q24 -21 34 0t-18 27" fill="none" stroke="#c46f33" stroke-width="7"/><path d="M183 50L213 6Q239 14 248 50Q224 82 197 66L202 50Z" fill="#c17034" stroke="#f6ba65" stroke-width="3"/><path d="M202 50L220 20" stroke="#773412" stroke-width="4"/></svg>'
 }
 return '<span class="craft" data-piece="10-'+n+'">'+html+'</span>'
}
function pumpAgain(){
 const target=$('work')
 if(still()){target.classList.toggle('flowing');$('when').textContent=target.classList.contains('flowing')?'The rising piston lifts water to the spout.':'The valve holds the column of water.';return}
 target.classList.remove('pumping')
 void target.offsetWidth
 target.classList.add('pumping')
 $('when').textContent='Each stroke lifts water through a one-way valve.'
 if(d.sound)for(let k=0;k<3;k++)tone(58,.32,k*.95,.025)
}
function workAction(t){
 if(t==='p6')return btn(d.music?'Stop record':'Play record','recordPlayer()','','id="musicKey"')+'<p id="when" aria-live="polite"></p>'
 if(t==='p10')return btn('Work the pump','pumpAgain()')+'<p id="when" aria-live="polite">We poured water in at the top to prime the pump.</p>'
 if(t==='p11')return btn('Set to local time','setClock()')+'<p id="when" aria-live="polite"></p>'
 return ''
}
function recordPlayer(){
 d.music=!d.music
 if(d.music)d.waltz=true
 audio();save()
 $('work').classList.toggle('turning',d.music)
 $('musicKey').textContent=d.music?'Stop record':'Play record'
 $('when').textContent=d.music?'The winter waltz is playing.':'The record has stopped.'
}
