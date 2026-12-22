'use strict'
// Pending stays true until the table appears. An interrupted first visit resumes on its last course.
const Courses=[
 ['supper',0,'The last basket','Two sets of footprints lead from the greenhouse to the kitchen.',[0,5,10,22,33]],
 ['slicer',0,'One thin slice','One pass along the mandoline, one thin slice of zucchini. Carrots and yellow squash are next.',[10,21,23]],
 ['ricotta',0,'One ribbon at a time','We split the wider slices lengthwise, then overlap the ends in a spiral on basil ricotta.',[5,6,7,8,9]],
 ['oven',0,'Into the oven','Two tarts in the oven. We’ll slice one for dinner and keep the other whole to share.',[21,23]],
 ['sides',2,'A pot of soup','Pumpkin and delicata cook until tender, then blend into a silky soup.',[22,24]],
 ['sides',0,'A squeeze of lemon','A squeeze of lemon brings out the sweetness of the peas and beans.',[0,1,2,3,4,13,14,20,30,33]],
 ['sides',1,'A sprig from the kitchen garden','The carrots, parsnips and potatoes are browned at the edges. There’s rosemary in the bread.',[10,11,12,25,26,27,28,29]],
 ['sides',3,'Save room for cake','Fresh figs and blood orange top the citrus cake. There’s strawberry jam and mint tea for two.',[15,16,17,18,19,31,32,34]]
]
let kitchenTimer=null,course=0,paused=false
function stopKitchen(){if(kitchenTimer!==null)clearTimeout(kitchenTimer);kitchenTimer=null}
function vapour(x,y){
 return '<span class="steam" style="left:'+x+'%;top:'+y+'%"><i></i><i></i><i></i></span>'
}
function kitchenStill(j){
 const [sheet,k,title]=Courses[j]
 const mist=j===3?vapour(51,55):j===4?vapour(46,42):''
 return '<div class="dish dish'+j+'" role="img" aria-label="'+title+'" style="background-image:var(--'+sheet+');background-position:'+(k%2?99.5:.5)+'% '+(k>1?99.5:.5)+'%">'+mist+'</div>'
}
function kitchenSound(j){
 if(!d.sound)return
 const root=[60,64,67,65,62,64,67,69,72][j]
 ;[root-12,root,root+7].forEach((n,k)=>tone(n,1.8,.21*k,.035))
}
function dinner(replay=false){
 if(total()!==250)return
 if(!d.pending&&!replay)return table()
 paused=still()||(!replay&&d.pending&&d.dinnerPaused)
 plate(replay?0:d.course||0)
}
function scheduleKitchen(){
 stopKitchen()
 if(!paused)kitchenTimer=setTimeout(()=>plate(course+1),course===7?7100:course===0?5100:4900)
}
function pauseKitchen(){
 paused=!paused
 if(d.pending){d.dinnerPaused=paused;save()}
 $('motionKey').textContent=paused?'Play':'Pause'
 scheduleKitchen()
}
function plate(j){
 if(total()!==250||j<0)return
 if(j>=Courses.length)return table()
 course=j
 if(d.pending&&d.course!==j){d.course=j;save()}
 let [, ,title,line]=Courses[j]
 page('<section class="supper"><div class="kitchen"><header class="row"><span>Steve &amp; Shari’s kitchen</span>'+musicKey()+btn('Skip to dinner','table()','flat')+'</header><div class="course show">'+kitchenStill(j)+'<div class="dishCopy" aria-live="polite"><h1>'+title+'</h1><p>'+line+'</p></div></div><div class="steps">'+Courses.map((a,b)=>'<i class="'+(b<=j?'here':'')+'"></i>').join('')+'</div><div class="actions">'+btn('Back','plate('+(j-1)+')','',j?'':'disabled')+btn(paused?'Play':'Pause','pauseKitchen()','','id="motionKey"')+btn(j===7?'Set the table':'Next','plate('+(j+1)+')','primary')+'</div></div></section>')
 kitchenSound(j)
 scheduleKitchen()
}
function table(){
 if(total()!==250)return
 if(d.pending){d.pending=false;d.course=0;d.dinnerPaused=false;save()}
 kitchenSound(8)
 page('<section class="theater feast"><div class="tableArt show" role="img" aria-label="A candlelit dinner with place cards for Steve and Shari. Their greenhouse glows through the window."><div class="outsideSnow">'+snow()+'</div>'+vapour(51,49)+'<i class="flame"></i><i class="flame rightwick"></i></div><div class="actions">'+btn('Garden','hub(2)')+musicKey()+btn('Menu','meal()')+btn('Letter','letter()','primary')+btn('Replay','dinner(true)')+'</div></section>')
}
// The same harvest can be used twice. These amounts are illustrated portions.
const menuPages=[
 [4,'Pumpkin and delicata soup','We roasted both squash until the edges browned, then blended the flesh with stock. A few toasted seeds went back on top.',[22,24]],
 [5,'Winter greens with lemon','The garden peas came out of their pods. The snaps and snow peas went in whole. Blanched beans, beets, radishes and cucumber sit on ruby chard.',[0,1,2,3,4,13,14,20,30,33]],
 [3,'The spiral tart','We cooked down the tomatoes, pepper and eggplant. The basil ricotta went over that, then the ribbons of zucchini, carrot and yellow squash.',[5,6,7,8,9,10,21,23]],
 [6,'Roast roots and herb bread','The potatoes went in first. Carrots and parsnips followed, with sage and garlic. We finished with parsley and sliced the rosemary and thyme loaf.',[10,11,12,25,26,27,28,29]],
 [7,'Citrus cake and tea','Orange zest in the batter, fresh figs and blood orange on the icing. Both strawberries simmered with wild thyme. We steeped mint and lemon balm for two cups of tea.',[15,16,17,18,19,31,32,34]]
]
function meal(index=0){
 if(total()!==250)return
 const [stillIndex,title,caption,crops]=menuPages[index]
 const links=crops.map(id=>btn(produce(id)+'<span>'+G.crops[Math.floor(id/5)][id%5]+'</span>','sourceBed('+id+','+index+')','ingredient')).join('')
 const nav='<div class="actions dishNav">'+btn('Previous','meal('+(index+4)%5+')')+'<small>'+(index+1)+' of 5</small>'+btn('Next','meal('+(index+1)%5+')')+'</div>'
 modal('From your greenhouse','<div class="menuPage"><section>'+kitchenStill(stillIndex)+'<h2>'+title+'</h2><p>'+caption+'</p>'+nav+'</section><section><h3>Where it grew</h3><div class="ingredients">'+links+'</div></section></div>')
 if($('panel').classList)$('panel').classList.add('wide')
}
function sourceBed(id,index){
 const i=Math.floor(id/5),j=id%5
 const sizes=Rooms.counts(d,i)
 modal(G.crops[i][j],'<div class="routeArt">'+Rooms.render(i,sizes)+'</div><h3>'+G.names[i]+' · Bed '+(j+1)+'</h3>'+harvestNote(i,j)+btn('Back to the menu','meal('+index+')','primary'))
 $('panel').classList.add('wide')
}

document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&kitchenTimer!==null)pauseKitchen()
})
