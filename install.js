'use strict'
// This guide is a demonstration. The system's Share sheet belongs to Safari.
function showInstallLink(env=typeof navigator==='undefined'?null:navigator){
 if(!env||env.standalone||window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)return false
 return /iPhone|iPad|iPod/.test(env.userAgent)||(env.platform==='MacIntel'&&env.maxTouchPoints>1)
}
function installButton(){return btn('<i class="miniIcon" aria-hidden="true"></i> Add to Home Screen','installGuide()','guideLink')}
function installGuide(){
 modal('Add to Home Screen','<div id="iosGuide"><div id="iosStep" aria-live="polite"></div><div class="actions"><button id="iosBack" onclick="guidePage(guideAt-1)">Back</button><button class="primary" id="iosNext" onclick="guidePage(guideAt+1)">Next</button></div></div>')
 guidePage(0)
}
let guideAt=0
function guidePage(i){
 if(i===4)return hide()
 if(i<0||i>3)return
 const next=$('iosNext'),prev=$('iosBack'),fromBack=document.activeElement===prev
 guideAt=i
 $('iosStep').innerHTML=guideFrame(i)
 prev.disabled=i===0
 next.textContent=i===3?'Done':'Next'
 if(fromBack&&i===0)next.focus()
}
function guideFrame(i){
 const share='<svg width="26" height="29" viewBox="0 0 26 29" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M8 11H4Q2 11 2 14V24Q2 27 5 27H21Q24 27 24 24V14Q24 11 22 11H18M13 18V2M7 8L13 2L19 8"/></svg>'
 const icon='<i class="miniIcon"></i>',tap='<i class="tapRing"></i>'
 const labels=[
 ['Open the game in Safari','Tap Share. Look for a square with an arrow pointing up. You may need to tap the three dots first.','Start from the game link. A downloaded file won’t work here.'],
 ['Choose Add to Home Screen','Scroll down in the Share menu. On iPad, you may need to tap More or View More.','Can’t find it on iPhone? Tap Edit Actions at the bottom.'],
 ['Add Winter Blooms','Turn on Open as Web App if you see it. Then tap Add.','Look for the red greenhouse door on your Home Screen.'],
 ['Tap the greenhouse icon','Stay online until “Ready offline” appears on the title screen.','Already started in Safari? In the game’s Settings, tap Save a copy. Then open Settings in the app and tap Load a copy.']
 ][i]
 const views=[
 '<div class="safariView"><div class="miniHouse"></div><div class="bar"><span>‹</span><b>Winter Blooms</b><strong>'+share+tap+'</strong></div></div>',
 '<div class="shareView"><div>'+icon+'Winter Blooms</div><div>Copy Link</div><div class="highlight">Add to Home Screen <b>⊞</b>'+tap+'</div></div>',
 '<div class="saveView"><div><b>Home Screen</b><strong>Add'+tap+'</strong></div><div>'+icon+'Winter Blooms</div><div>Open as Web App<i class="switch"></i></div></div>',
 '<div class="launchView"><div>'+icon+tap+'Winter Blooms</div></div>'
 ]
 return '<div class="guideCount">Safari · iPhone &amp; iPad · '+(i+1)+' of 4</div><div class="glass" aria-hidden="true">'+views[i]+'</div><h3>'+labels[0]+'</h3><p>'+labels[1]+'</p><p class="guideAside">'+labels[2]+'</p>'
}
