'use strict'
const Garden=(()=>{
if(typeof BOARDS==="undefined")return null
const names=['The climbing wall','The sunroom','The root beds','The strawberry house','The west wing','The kitchen garden','The winter conservatory']
const rules=['Fences','Sunlight','Straight rows','Diamonds','Fences & sunlight','Rows & diamonds','All four rules']
const crops=[
 ['Snow peas','Green beans','Sugar snaps','Runner beans','Garden peas'],
 ['Cherry tomatoes','Sweet peppers','Eggplant','Basil','Golden tomatoes'],
 ['Carrots','Potatoes','Parsnips','Beets','Radishes'],
 ['Strawberries','Mint','Alpine strawberries','Wild thyme','Lemon balm'],
 ['Cucumbers','Zucchini','Pumpkins','Yellow squash','Delicata squash'],
 ['Rosemary','Parsley','Sage','Thyme','Garlic'],
 ['Lemons','Oranges','Figs','Ruby chard','Blood oranges']]
const projects=[
 ['Potting bench','Legs|Lower shelf|Countertop|Seed tray|First seedling','A green shoot has pushed through the soil. There’s just enough room on the bench for another pot.'],
 ['Robin’s nesting shelf','Floor|Walls|Roof|Perch|Radish robin','A robin hops onto the new ledge. It’s just the right size for a nest.'],
 ['Cat’s basket','Base|Braided sides|Rim|Cushion|Sleeping kitten','The kitten yawns, stretches both paws over the rim and curls up again.'],
 ['Orange suncatcher','Copper rim|Citrus slices|Fine wire|Green leaf|Hanging loop','Hold it up to the window. A little patch of amber light falls across your palm.'],
 ['Herb rack','Crossbar|Pegs|Rosemary|Thyme|Lavender','The rosemary brushes your sleeve. You can still smell it at the door.'],
 ['Seed cabinet','Frame|Drawers|Knobs|Glass jars|Mortar','One drawer stops an inch short. There’s something behind it.'],
 ['Gramophone','Case|Turntable|Tonearm|Horn|Record','There’s a waltz on the turntable. You can play it here or choose it in Settings.'],
 ['Hanging berries','Basket|Cords|Liner|Blossoms|Strawberries','A runner trails over the rim. The first berries are red all the way to their caps.'],
 ['Holiday wreath','Hoop|Rosemary|Berries|Ribbon|Red bow','You can spot that red bow from the far end of the path.'],
 ['Cast-iron stove','Hearth|Feet|Firebox|Grate|Door|Latch|Stovepipe|Chimney|Kindling|Fire','The frost melts on the nearest panes. Tiny tracks lead away from the hearth.'],
 ['Water pump','Stone footing|Cylinder|Piston|Seal|Handle|Spout|Pipe|Barrel|Primer|First water','The barrel’s in place. Give the handle a few strokes and watch the water rise.'],
 ['Garden clock','Feet|Case|Spring|Gears|Dial|Hour hand|Minute hand|Crown|Winding key|First chime','Moonlight catches the hands of the clock. You can set it to your local time.']
]
const secrets=[
 ['The robin’s nest','p1','Check the ledge in spring.','By spring, the robin has woven a cup of grass and mud. Three blue eggs lie inside.'],
 ['The lost packet','p5','Look behind the stuck drawer.','There are enough heirloom seeds here for another winter.'],
 ['The moon garden','p11','Follow the moonlight.','The white flowers open when the snow turns blue.'],
 ['The mouse pantry','p9','Follow the floury footprints.','Someone saved a little tart for each of the mice.'],
 ['First snowdrop',null,'A green tip peeks through the snow.','In the morning, the first snowdrop opens beside the east wall.']
]
const all=Object.keys(BOARDS),main=all.filter(k=>k[0]!=='s'),list=Object.values(BOARDS).flat(),lookup=Object.fromEntries(list.map(b=>[b.id,b]))
const name=t=>t[0]==='p'?projects[+t.slice(1)][0]:t[0]==='s'?secrets[+t.slice(1)][0]:names[+t.slice(1)]
const count=(d,t)=>BOARDS[t].filter(b=>d.wins.includes(b.id)).length
const full=(d,t)=>count(d,t)===BOARDS[t].length
const total=d=>d.wins.filter(id=>id[0]!=='s').length
function open(d,t){
 if(t==='p0')return true
 let i=+t.slice(1)
 if(t[0]==='p')return count(d,'p0')>0
 if(t[0]==='s')return i<4?full(d,secrets[i][1]):total(d)===250&&[0,1,2,3].every(j=>full(d,'s'+j))
 if(i<4)return true
 if(i<6)return [2*(i-4),2*(i-4)+1].every(j=>count(d,'w'+j)>=5)
 return count(d,'w4')>=5&&count(d,'w5')>=5
}
function allowed(d,b){return open(d,b.id.split('-')[0])&&(b.id!=='w6-25'||total(d)>=249)}
function next(d,t){
 const choices=[t,'p0',...main.filter(k=>k[0]==='w'),...main.filter(k=>k[0]==='p')].filter(Boolean)
 for(const which of choices){
  let found=BOARDS[which].find(b=>allowed(d,b)&&!d.wins.includes(b.id))
  if(found)return found.id
 }
 return null
}
function empty(){return {edition:1,cellar:Cellar.empty(),lights:Lights.empty(),wins:[],gifts:[null,null],trained:[],drafts:{},last:'p0-1',sound:false,music:false,ambient:false,noLessons:false,waltz:false,quiet:false,letter:false,seen:[],pending:false,course:0,dinnerPaused:false}}
function checked(raw){
 const known=id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(lookup,id)
 if(!raw||raw.edition!==1||!Array.isArray(raw.wins)||!known(raw.last)||!raw.drafts||typeof raw.drafts!=='object'||Array.isArray(raw.drafts))throw Error('Unknown garden edition')
 let d=empty()
 if(Array.isArray(raw.trained))d.trained=Bloom.range(8).filter(i=>raw.trained.includes(i))
 for(const key of Object.keys(d))if(typeof d[key]==='boolean')d[key]=raw[key]===true
 for(const id of raw.wins){
  if(!known(id)||d.wins.includes(id)||!allowed(d,lookup[id]))throw Error('Invalid harvest')
  d.wins.push(id)
 }
 if(Array.isArray(raw.gifts))d.gifts=[0,1].map(i=>known(raw.gifts[i])&&d.wins.includes(raw.gifts[i])?raw.gifts[i]:null)
 d.last=raw.last
 if(!allowed(d,lookup[d.last])||d.pending&&total(d)!==250)throw Error('Locked tray')
 d.course=d.pending&&Number.isInteger(raw.course)&&raw.course>=0&&raw.course<9?raw.course:0
 if(!d.pending)d.dinnerPaused=false
 if(Array.isArray(raw.seen))d.seen=all.filter(t=>t[0]==='s'&&raw.seen.includes(t)&&open(d,t))
 for(const [id,h] of Object.entries(raw.drafts)){
  if(!known(id)||!allowed(d,lookup[id])||!h||!Array.isArray(h.past)||!Array.isArray(h.future)||h.past.length+h.future.length>250)throw Error('Damaged history')
  const g=Bloom.setup(lookup[id])
  function copy(v){
   if(!v||!g.valid(v.a)||!(v.r===-1||g.roots.includes(v.r))||(!d.wins.includes(id)&&g.valid(v.a,true)))throw Error('Damaged tray')
   return {a:v.a.slice(),r:v.r}
  }
  d.drafts[id]={...copy(h),past:h.past.map(copy),future:h.future.map(copy)}
 }
 d.lights=Lights.checked(d,raw.lights)
 d.cellar=Cellar.checked(d,raw.cellar)
 return d
}
return {names,rules,crops,projects,secrets,all,main,list,lookup,name,count,full,total,open,allowed,next,empty,checked}
})()
