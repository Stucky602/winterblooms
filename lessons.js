// Practice has its own board state. The campaign stays untouched, including
// undo history and the previously selected seed.
const lessons=[
{"c":[1,3,0,3,0,2,0,0,0],"mask":0,"answer":[0,1,1,3,1,5,3,3,5],"score":11,"rounds":3},
{"c":[3,1,1,0,0,4,0,0,0],"mask":1,"wall":[3,6],"row":null,"pair":null,"sun":null,"answer":[0,1,2,0,0,5,5,5,5],"score":9,"rounds":2},
{"c":[1,1,0,4,0,0,0,0,3],"mask":2,"wall":null,"row":null,"pair":null,"sun":{"seeds":[8,3],"spots":[4,2]},"answer":[0,1,8,3,3,8,3,3,8],"score":9,"rounds":2},
{"c":[1,3,0,0,0,2,3,0,0],"mask":4,"wall":null,"row":6,"pair":null,"sun":null,"answer":[0,1,5,1,1,5,6,6,6],"score":9,"rounds":2},
{"c":[0,0,0,4,0,2,0,0,3],"mask":8,"wall":null,"row":null,"pair":[0,4],"sun":null,"answer":[3,3,5,3,3,5,8,8,8],"score":8,"rounds":1},
{"c":[3,0,0,0,0,4,2,0,0],"mask":3,"wall":[2,5],"row":null,"pair":null,"sun":{"seeds":[6,5],"spots":[8,3]},"answer":[0,0,0,6,5,5,6,5,5],"score":10,"rounds":2},
{"c":[4,0,2,0,0,0,0,0,3],"mask":12,"wall":null,"row":8,"pair":[1,3],"sun":null,"answer":[0,0,2,0,0,2,8,8,8],"score":8,"rounds":1},
{"c":[0,2,0,4,2,0,1,0,4,0,0,0,0,0,3,0],"mask":15,"wall":[10,11],"row":14,"pair":[9,12],"sun":{"seeds":[4,3],"spots":[11,0]},"answer":[4,1,3,3,4,1,6,3,8,8,8,3,8,14,14,14],"score":14,"rounds":2},
].map((x,i)=>({...x,id:'demo-'+i}))
let lesson=null
const tutorialName=i=>i?Garden.rules[i-1]:'Classic Bloom'
const tutorialFor=id=>id[0]==='w'?1+Number(id.split('-')[0].slice(1)):0
const notes=[
 'The seed counts as one. A 3 needs two more squares. A 1 is already in bloom.',
 'The red edge stops a stem. The 3 has to turn before the fence.',
 'Each sun seed needs one patch of light. Leave one for the other plant.',
 'The arrow marks a plant that cannot turn. Grow it in one row or one column.',
 'Both green diamonds must belong to one plant. Its stem can branch.',
 'Leave each sun seed a patch. Check the red fence before growing toward the light.',
 'The arrow plant needs a straight line. Keep the diamonds together on another plant.',
 'Try the straight plant first. Then check which seed can join both diamonds without crossing the fence.'
]
function needsPractice(id){
 const i=tutorialFor(id)
 return !d.noLessons&&!d.trained.includes(i)&&!d.drafts[id]&&!d.wins.some(v=>tutorialFor(v)===i)
}
function startPractice(i,id){
 const returnId=id||(lesson?lesson.id:board.id)
 play(returnId,true,i)
}
function leavePractice(){
 if(!lesson)return
 if(lesson.guest)return closePacket()
 const {i,id}=lesson
 if(i===tutorialFor(id)&&!d.trained.includes(i))d.trained.push(i)
 lesson=null;save();play(id,true)
}
function practiceMenu(){
 const id=lesson?lesson.id:board.id
 modal('Practice trays','<p>Try a rule on a small board. Your current tray will be here when you get back. Practice earns no harvest.</p><div class="demolist">'+lessons.map((x,i)=>btn(tutorialName(i),'startPractice('+i+')',i===tutorialFor(id)?'primary':'')).join('')+'</div>')
}
function coach(){
 const a=st.a,answer=board.answer
 const wrong=i=>a[i]!==-1&&a[i]!==answer[i]
 if(g.ids.some(wrong)){
  const tip=g.ids.find(i=>wrong(i)&&!g.tryMove(a,st.r,i))
  return tip===undefined?[-1,'That path cuts off a plant. Undo a step to try again.']:[tip,'This sprout takes space another plant needs. Tap it to lift it.']
 }
 const can=i=>a[i]===-1&&!g.tryMove(a,answer[i],i)
 const prioritise=[1,0,8,6,3,6,8,14][lesson.i]
 let i=g.ids.find(j=>can(j)&&answer[j]===st.r)
 if(i===undefined)i=g.ids.find(j=>can(j)&&answer[j]===prioritise)
 if(i===undefined)i=g.ids.find(can)
 if(i===undefined)return [-1,'Every plant has room to bloom.']
 const r=answer[i],left=remaining(r)
 if(st.r!==r)return [r,'Tap the outlined '+board.c[r]+'. It needs '+left+' more '+(left===1?'square.':'squares.')]
 if(board.sun&&board.sun.spots.includes(i))return [i,'Tap the sun patch to give this plant its light.']
 if(board.pair&&board.pair.includes(i))return [i,g.group(a,r).some(j=>board.pair.includes(j))?'Take the second diamond with this same plant.':'Take the first diamond. Keep the other one for this plant too.']
 if(board.row===r)return [i,'Grow straight into the outlined square.']
 if(board.wall&&board.wall.includes(i))return [i,'Tap the outlined soil. The red edge stops you from crossing.']
 if(lesson.i===0&&r===1&&left===1)return [i,'One more square opens this flower. Tap the outlined soil.']
 return [i,'Tap the outlined soil to grow by one square.']
}
function practiceTools(complete,error){
 if(complete)return ['<strong>Practice complete</strong><small>'+tutorialName(lesson.i)+'</small>',btn('Try again','restart()')+btn('Go to my tray','leavePractice()','primary')]
 const [target,advice]=coach()
 if(target>=0&&lesson.guide)$('tray').children[target].className+=' suggest'
 return [error||(lesson.guide?advice:st.r<0?'Choose a numbered seed.':remaining(st.r)?remaining(st.r)+' left for this plant.':'Choose another seed.'),
  btn('Undo','undo(false)','','id="undo" '+(st.past.length?'':'disabled'))+btn('Redo','undo(true)','','id="redo" '+(st.future.length?'':'disabled'))+btn('Restart','restart()')+btn(lesson.guide?'Hide guide':'Guide me','lesson.guide=!lesson.guide;paint()')]
}
