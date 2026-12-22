'use strict'
// Pending stays true until the table appears. An interrupted first visit resumes on its last course.
const Courses=[
 ['basket',0,'The last basket','The last carrots are in. Time to wash off the soil and put the kettle on.',[0,5,10,22,33]],
 ['slicer',0,'One thin slice','We shave the zucchini, yellow squash and carrot lengthwise. Each pass makes one thin ribbon.',[10,21,23]],
 ['ricotta',0,'One ribbon at a time','We lay the ribbons on edge in the basil ricotta, overlapping the ends as we wind them around the center.',[5,6,7,8,9,33]],
 ['sides',3,'The spiral tart','The crust is golden. We’ll cut two slices from the first tart and save the second for tomorrow.',[21,23]],
 ['sides',0,'A pot of soup','Pumpkin and delicata cook until tender, then blend into a silky soup.',[22,24]],
 ['salad',0,'A squeeze of lemon','The beans blister in the hot wok. In go the peas and lemon butter. We spoon it all into a bowl and scatter toasted almonds on top.',[0,1,2,3,4,30]],
 ['roots',0,'Roast roots and herb bread','The carrots are caramelized at the tips. We squeeze the soft garlic onto warm herb bread.',[10,11,12,25,26,27,28,29]],
 ['sides',2,'Save room for cake','Fresh figs and blood orange top the citrus cake. There’s strawberry jam and mint tea for two.',[15,16,17,18,19,31,32,34]],
 ['sides',1,'Two little bowls','Cucumber and radish slices soak in a sweet vinegar brine. Orange zest goes on the cranberry and beet relish.',[13,14,20,31]]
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
 page('<section class="theater feast"><div class="tableArt show" role="img" aria-label="A candlelit dinner with place cards for Steve and Shari. Their greenhouse glows through the window.">'+kitchenView()+'<div class="outsideSnow">'+snow()+'</div>'+vapour(51,49)+'<i class="flame"></i><i class="flame rightwick"></i></div><div class="actions">'+btn('Garden','hub(2)')+musicKey()+btn('Menu','meal()')+btn('Letter','letter()','primary')+btn('Replay','dinner(true)')+'</div></section>')
}
// The same harvest can be used twice. These amounts are illustrated portions.
const menuPages=[
 [4,'Pumpkin and delicata soup','We roasted both squash until the edges browned, then blended the flesh with stock. A few toasted seeds went back on top.',[22,24]],
 [5,'Peas and beans in lemon butter','We blanched the beans and patted them dry. In a hot wok we seared them with the snaps and snow peas, then added the shelled peas. Off the heat we tossed everything in lemon butter. We sprinkled toasted almonds over the bowl just before serving.',[0,1,2,3,4,30]],
 [3,'The spiral tart','We squeezed the wilted chard dry and stirred it into the cooked tomatoes, pepper and eggplant. Basil ricotta came next, then ribbons of zucchini, carrot and yellow squash.',[5,6,7,8,9,10,21,23,33]],
 [6,'Roast roots and herb bread','The potatoes went in first. Carrots and parsnips followed, with sage and garlic. We finished with parsley and sliced the rosemary and thyme loaf.',[10,11,12,25,26,27,28,29]],
 [8,'Pickles and relish','We sliced the cucumber and radishes thin and chilled them in vinegar with sugar and mustard seeds. In the other bowl, diced roast beet went into cranberry relish with orange zest.',[13,14,20,31]],
 [7,'Citrus cake and tea','Orange zest in the batter, fresh figs and blood orange on the icing. Both strawberries simmered with wild thyme. We steeped mint and lemon balm for two cups of tea.',[15,16,17,18,19,31,32,34]]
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
