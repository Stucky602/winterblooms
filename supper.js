'use strict'
// Pending stays true until the table appears. An interrupted first visit resumes on its last course.
const Courses=[
 ['basket',0,'The last basket','One last trip to the kitchen. You take the basket. I’ll get the door.',[0,5,10,22,33]],
 ['slicer',0,'One thin slice','We slice the zucchini, yellow squash and carrot lengthwise on the mandoline. Each pass gives us one thin ribbon.',[10,21,23]],
 ['ricotta',0,'One ribbon at a time','We curl the first ribbon into a tight spiral and stand it in the basil ricotta. Each new ribbon overlaps the end of the last one.',[5,6,7,8,9,33]],
 ['sides',3,'The spiral tart','The crust is golden. Who wants the first slice?',[21,23]],
 ['sides',0,'A pot of soup','The squash is sweet from roasting. A handful of toasted seeds gives the soup a little crunch.',[22,24]],
 ['salad',0,'A squeeze of lemon','The beans blister in the wok. We toss in the peas and finish with lemon butter and toasted almonds.',[0,1,2,3,4,30]],
 ['roots',0,'Roast roots and herb bread','The carrots are brown at the tips. We spread soft roasted garlic on warm herb bread.',[10,11,12,25,26,27,28,29]],
 ['sides',2,'Save room for cake','One slice of cake each, a spoonful of strawberry jam and a pot of mint tea to share.',[15,16,17,18,19,31,32,34]],
 ['sides',1,'Two little bowls','Cucumber and radish pickles in one bowl, cranberry and beet relish in the other.',[13,14,20,31]]
]
// These are stable save IDs. Earlier games saved the cake as 7.
const plateOrder=[0,3,4,8,5,6,7]
function plateAt(step){
 if(step<0)return
 if(step>=plateOrder.length)return table()
 plate(plateOrder[step])
}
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
 const root=[60,64,67,65,62,69,72,76][j]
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
 if(!paused)kitchenTimer=setTimeout(()=>plateAt(plateOrder.indexOf(course)+1),course===plateOrder[plateOrder.length-1]?7100:course===0?5100:4900)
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
 // Retired prep IDs in interrupted dinners resume on the baked tart.
 if(j===1||j===2)j=3
 const step=plateOrder.indexOf(j)
 course=j
 if(d.pending&&d.course!==j){d.course=j;save()}
 let [, ,title,line]=Courses[j]
 page('<section class="supper"><div class="kitchen"><header class="row"><span>Steve &amp; Shari’s kitchen</span>'+musicKey()+btn('Skip to dinner','table()','flat')+'</header><div class="course show">'+kitchenStill(j)+'<div class="dishCopy" aria-live="polite"><h1>'+title+'</h1><p>'+line+'</p></div></div><div class="steps">'+plateOrder.map((a,b)=>'<i class="'+(b<=step?'here':'')+'"></i>').join('')+'</div><div class="actions">'+btn('Back','plateAt('+(step-1)+')','',step?'':'disabled')+btn(paused?'Play':'Pause','pauseKitchen()','','id="motionKey"')+btn(step===plateOrder.length-1?'Set the table':'Next','plateAt('+(step+1)+')','primary')+'</div></div></section>')
 kitchenSound(step)
 scheduleKitchen()
}
function table(){
 if(total()!==250)return
 if(d.pending){d.pending=false;d.course=0;d.dinnerPaused=false;save()}
 kitchenSound(plateOrder.length)
 const hint=!d.lights.trays.length&&!Object.keys(d.lights.drafts).length?
  '<p class="afterglow">Did you see that glint in the greenhouse? There’s a clue in your journal.</p>':''
 page('<section class="theater feast'+(hint?' withHint':'')+'"><div class="tableArt show" role="img" aria-label="A candlelit dinner with place cards for Steve and Shari. Their greenhouse glows through the window.'+(Cellar.earned(4)?' The bottle of apple brandy stands beside the tart.':'')+'">'+kitchenView()+'<div class="outsideSnow">'+snow()+'</div>'+vapour(51,49)+'<i class="flame"></i><i class="flame rightwick"></i>'+Cellar.bottle()+'</div><div class="actions">'+btn('Garden','hub(2)')+musicKey()+btn('Menu','meal()')+(Cellar.earned(4)?btn('A toast','Cellar.toast()'):'')+btn('Letter','letter()','primary')+btn('Replay','dinner(true)')+'</div>'+hint+'</section>')
}
// The same harvest can be used twice. These amounts are illustrated portions.
const menuPages=[
 [4,'Pumpkin and delicata soup','We roasted the pumpkin and delicata until the edges browned, then blended the squash with stock. We saved some seeds to toast for the top.',[22,24]],
 [5,'Peas and beans in lemon butter','We blanched the beans, patted them dry and seared them in a hot wok with the sugar snaps and snow peas. The shelled peas went in last. Off the heat, we tossed everything with lemon butter, spooned it into a bowl and scattered toasted almonds on top.',[0,1,2,3,4,30]],
 [3,'The spiral tart','We squeezed the wilted chard dry and stirred it into the tomato, pepper and eggplant filling. We spread basil ricotta on top to hold the ribbons of zucchini, carrot and yellow squash upright.',[5,6,7,8,9,10,21,23,33]],
 [6,'Roast roots and herb bread','The potatoes got a head start in the oven. Then we added carrots, parsnips, sage and garlic. A little chopped parsley went over the hot vegetables while we sliced the rosemary and thyme bread.',[10,11,12,25,26,27,28,29]],
 [8,'Pickles and relish','We chilled thin slices of cucumber and radish in a sweet vinegar brine with mustard seeds. For the relish, we folded diced roasted beets and orange zest into the cranberries.',[13,14,20,31]],
 [7,'Citrus cake and tea','We grated orange zest into the batter and topped the cake with figs and blood orange slices. Both kinds of strawberries went into the jam with a sprig of wild thyme. For tea, we steeped mint and lemon balm together.',[15,16,17,18,19,31,32,34]]
]
function meal(index=0){
 if(total()!==250)return
 const [stillIndex,title,caption,crops]=menuPages[index]
 const links=crops.map(id=>btn(produce(id)+'<span>'+G.crops[Math.floor(id/5)][id%5]+'</span>','sourceBed('+id+','+index+')','ingredient')).join('')
 const count=menuPages.length
 const nav='<div class="actions dishNav">'+btn('Previous','meal('+(index+count-1)%count+')')+'<small>'+(index+1)+' of '+count+'</small>'+btn('Next','meal('+(index+1)%count+')')+'</div>'
 modal('From your greenhouse','<div class="menuPage"><section>'+kitchenStill(stillIndex)+'<h2>'+title+'</h2><p>'+caption+'</p>'+(stillIndex===3?btn('How we made it','tartPrep()','primary recipeKey'):'')+nav+'</section><section><h3>Where it grew</h3><div class="ingredients">'+links+'</div></section></div>')
 if($('panel').classList)$('panel').classList.add('wide')
}
function tartPrep(step=0){
 if(total()!==250)return
 const j=step===0?1:2
 const nav=btn('Back to the tart','meal(2)')+(j===1?btn('Wind the spiral','tartPrep(1)','primary'):btn('See the ribbons','tartPrep()','primary'))
 modal('How we made it',kitchenStill(j)+'<h2>'+Courses[j][2]+'</h2><p>'+Courses[j][3]+'</p><div class="actions">'+nav+'</div>')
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
