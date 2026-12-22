// All dimensions and cameras are art direction, in metres. SW and NE corners.
const fs=require('node:fs'),assert=require('node:assert/strict')
const house=[-4,-5,5,0],glass=[-3,12,3,17],gazebo=[10.6,4,14.6,8]
const thresholds=[[0,0],[0,12],[10.6,6]],junction=[.42,6]
const cameras=[
 ['Dinner',2.35,-1.3,-14,54,14,'#a13308'],
 ['Title',3.1,4,-21,51,9.3,'#057574'],
 ['Inside',0,12.2,0,68,4.8,'#3254b3'],
 ['Morning',13.6,6,-90,106,14.1,'#8f3861'],
 ['Gazebo',5,6,90,44,6,'#503474']
]
const X=x=>262+40*x,Y=y=>800-40*y
const box=(x,y,u,v,c)=>'<rect x="'+X(x)+'" y="'+Y(v)+'" width="'+(u-x)*40+'" height="'+(v-y)*40+'" fill="'+c+'" stroke="#314434" stroke-width="1.7"/>'
const line=(x,y,u,v,c='#535138',w=3,d='')=>'<path stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'" d="M'+X(x)+' '+Y(y)+' L'+X(u)+' '+Y(v)+'"/>'
const txt=(x,y,t,s=17,c='#173634',anchor='start',weight=600)=>'<text text-anchor="'+anchor+'" font-family="DejaVu Sans" font-size="'+s+'" font-weight="'+weight+'" fill="'+c+'" x="'+x+'" y="'+y+'">'+t+'</text>'
const label=(x,y,t,c='#18382b',s=16)=>txt(X(x),Y(y),t,s,c,'middle')
const dot=(x,y,c,r=6)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1.5"/>'
let art='<svg xmlns="http://www.w3.org/2000/svg" width="1690" height="1120"><rect width="100%" height="100%" fill="#e6f0ee"/><rect x="910" width="780" height="1120" fill="#0c2732"/>'
art+=txt(42,46,'Steve &amp; Shari’s winter garden',30)+txt(42,78,'Site plan   /   metres   /   north up   /   east right',17)
art+=box(...house,'#ecd0ae')+box(...glass,'#b9d8cb')+box(...gazebo,'#ead3a4')
const trail=[[0,0],[-.35,2.4],junction,[.18,8.5],[-.28,10.3],[0,12]]
const route=trail.map(([x,y])=>X(x)+','+Y(y)).join(' ')
art+='<polyline points="'+route+'" fill="none" stroke="#ccb78c" stroke-width="42" stroke-linejoin="round"/>'+line(...junction,10.6,6,'#ccb78c',42)
art+=line(1.1,0,3.6,0,'#217587',10)+line(-.58,0,.58,0,'#ae3620',10)+line(-.78,12,.78,12,'#ae3620',10)+line(5,-3.3,5,-1.9,'#217587',9)
art+=box(-2.8,12.65,-1.5,16.4,'#75a176')+box(1.5,12.65,2.8,16.4,'#75a176')+box(-1.32,16.22,1.32,16.9,'#aa8951')
art+=dot(12.3,6,'#aa8951',24)+box(11.5,4.15,13.35,4.74,'#ac825a')+box(10,4.5,10.6,7.5,'#c49564')+box(1,-4.3,3.7,-2,'#bd8b5b')+box(-3.85,-4.8,-3.1,-.3,'#bd8b5b')
// Roof features are overlaid on the floor plan. Open sides have no railing.
art+=line(10.6,8,14.6,8,'#795425',5)+line(14.6,8,14.6,4,'#795425',5)+line(14.6,4,10.6,4,'#795425',5)
art+=line(10.28,4.5,10.28,7.5,'#815019',2)+dot(11.16,7.44,'#f7c649',18)
art+=box(-2.55,-4.3,-1.65,-3.43,'#bd7956')+line(-3.95,-2.5,4.95,-2.5,'#57462e',1.3,'4,5')
art+=label(-1.08,-2.4,'H7','#122b25',14)+box(2,16.05,2.72,16.87,'#b5a892')+dot(2.35,12.38,'#ebb688',17)
art+=line(-2.42,12.88,-2.42,14.27,'#724c2b',6)+line(-1.87,12.88,-1.87,14.27,'#724c2b',6)
art+=dot(.9,-.2,'#ec9d31',6)+box(-.6,.02,.6,.39,'#d9b692')+line(-.6,.2,.6,.2,'#966d4b',1.5)
for(const c of cameras){
 const [name,x,y,d,w,r,color]=c
 for(let a of [-.5,0,.5]){
  let t=(d+a*w)*Math.PI/180
  art+=line(x,y,x+r*Math.sin(t),y+r*Math.cos(t),color,a?1.3:2,a?'6,5':'')
 }
 art+=dot(x,y,color)
}
for(const [x,y] of [[10.6,4],[14.6,4],[10.6,8],[14.6,8]])art+=dot(x,y,'#815019',7)
art+=dot(-2.18,13.58,'#f8dc93',18)
for(const [x,y,name] of [[-2.18,13.45,'G2'],[-2.18,15.3,'G3'],[2.18,13.3,'G4'],[2.18,15.3,'G5'],[0,16.38,'G6'],[2.35,16.35,'G7'],[2.35,12.36,'G8'],[-3.45,-2.3,'H5'],[2.35,-3.4,'H4'],[4.5,-2.75,'H3'],[-2.1,-3.96,'H6'],[2.35,-.56,'H2'],[0,-.66,'H1'],[0,11.48,'G1'],[10.29,5.32,'Z1'],[12.32,5.84,'Z2'],[12.38,4.31,'Z3'],[11.15,7.31,'Z4'],[12.4,7.36,'Z5']])art+=label(x,y,name,'#122b25',14)
art+=label(-.2,17.35,'Greenhouse    6 × 5 m')+label(.5,-5.7,'House    9 × 5 m')+label(12.6,8.55,'Gazebo    4 × 4 m')
art+=label(.9,-1.44,'Dinner','#a13308')+label(3.1,3.43,'Title','#057574')+label(0,13.4,'Inside','#3254b3')+label(13.66,5.24,'Morning','#8f3861',13)+label(5.7,6.45,'Gazebo','#503474')
art+=label(11.7,16.8,'NORTH ↑',undefined,22)+label(11.7,15.94,'East →')+label(9.25,14.4,'Sightlines',undefined,21)+label(9.25,13.6,'Solid lines show camera direction.',undefined,15)+label(9.25,12.95,'Dashes mark the edges of each view.',undefined,15)
art+=dot(...junction,'#735022')+label(-1.66,5.9,'T junction')+label(-2.65,1.05,'House door')+label(-2.55,10.8,'Red door')+label(8.05,5.08,'Steps →')
art+=label(11.5,1.95,'Breakfast looks west',undefined,19)+label(11.5,1.16,'House left, glasshouse right',undefined,16)+label(11.5,.5,'Bench left, lantern right',undefined,16)+line(9,-2,14,-2)+line(9,-2.2,9,-1.8)+line(14,-2.2,14,-1.8)+label(11.5,-2.8,'5 m')
art+=txt(40,1081,'Red = threshold     Teal = window     Gold = single path with an east spur',17)
let y=52
function section(head,lines){
 art+=txt(950,y,head,24,'#ffda89');y+=35
 for(const t of lines){art+=txt(950,y,t,17,'#f2faf5','start',400);y+=28}y+=18
}
section('House   /   kitchen faces north',[
'H1   Green door, two steps and a porch lamp beside the window.',
'H2   Four columns and three rows of pretzel panes. Two candles,',
'         evergreen trim and cranberries. No porch across the path.',
'H3   Shuttered side window on the east gable, toward the gazebo.',
'H4   Two settings at the dinner table, on the window axis.',
'H5   Worktop and oven to the west. H6   Brick chimney on south slope.',
'H7   Cookie masonry, dark foundation and an east–west almond roof.'])
section('Greenhouse   /   front faces south',[
'G1   Central arched red door. Brass handle, bow and wreath.',
'         Warm glass above the arch, edible finials along a north–south ridge.',
'G2   Pea trellis, four legs. G3   Taller tomatoes behind the peas.',
'G4   Carrots rooted in soil, chard near the edge. G5   Low greens.',
'G6   Potting bench below the north panes, tray and tools.',
'G7   Stove flue on east roof. G8   Strawberries on three cords.',
'         Pretzel rafters, citrus glass, biscuit beds and a center aisle.',
'         Room maps are detailed planting views within the main garden.'])
section('Gazebo   /   open side faces west',[
'Z1   Two broad steps and an open entrance. No rail across the path.',
'Z2   Low round table. Z3   South bench, cushion, blanket and cat basket.',
'Z4   Lantern at the north post. Z5   Railings north, east and south.',
'         Four corner posts, braces and a square hip roof. No chimney.',
'         Decorations tie to the posts or hang from the front beam.',
'         From the path the bench is on the right. From inside it is on the left.'])
section('Continuity   /   all seasons',[
'One curved spine links the doors. The east spur ends at the steps.',
'The morning camera stands behind the table, facing west.',
'The gazebo stays beyond the right edge of the dinner and title views.',
'The interior looks north. No house or gazebo behind the potting bench.',
'The diagram fixes placement. Art compresses distance and depth.'])
fs.writeFileSync(__dirname+'/../qa/Garden-plan.svg',art+'</svg>')
function bearing(c,x,y){return Math.atan2(x-c[1],y-c[2])*180/Math.PI-c[3]}
for(const [i,target] of [[0,glass],[1,glass],[3,house],[3,glass]]){
 const c=cameras[i]
 const a=[target[0],target[2]].flatMap(x=>[target[1],target[3]].map(y=>bearing(c,x,y)))
 assert(a.every(b=>Math.abs(b)<=c[4]/2))
 if(i===3)assert(target===house?a.every(b=>b<0):a.every(b=>b>0))
}
for(const i of [0,1])assert(bearing(cameras[i],gazebo[0],gazebo[3])>cameras[i][4]/2)
assert.deepEqual(trail[0],thresholds[0]);assert.deepEqual(trail.at(-1),thresholds[1]);assert.equal(junction[1],thresholds[2][1])
assert(bearing(cameras[3],0,0)>bearing(cameras[3],2.35,0))
console.log('Sightlines passed. Both doors and steps connected. House left, greenhouse right at breakfast.')
// A visible face has to be on the camera side of its wall. Distances in metres.
const seen=(site,c)=>[c[2]<site[1]?'south':c[2]>site[3]?'north':'',c[1]>site[2]?'east':c[1]<site[0]?'west':''].filter(Boolean)
assert.deepEqual(seen(glass,cameras[0]),['south'])
assert(cameras[1][1]-glass[2]<.15) // grazing view of east edge
assert.deepEqual(seen(glass,cameras[3]),['south','east'])
assert.deepEqual(seen(house,cameras[3]),['north','east'])
assert.deepEqual(seen(gazebo,cameras[4]),['west'])
assert.equal(thresholds[2][0],gazebo[0])
assert.equal(thresholds[0][1],house[3])
assert.equal(thresholds[1][1],glass[1])
assert(Math.abs(bearing(cameras[0],...junction))<cameras[0][4]/2)
assert(bearing(cameras[0],...junction)<bearing(cameras[0],...thresholds[1]))
