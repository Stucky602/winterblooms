const {cos,sin,hypot,PI}=Math
const sources=[
 [625,287,1008,123,102,[43,69,8]],
 [815,353,1201,200,105,[244,176,7]],
 [1092,389,1447,277,74,[221,94,12]]]
// The C++ solver writes 49 rows of 11 vertices for each of fifteen shavings.
// Indexed in material space, with row 0 the gripped end.
const cuts=[[0,387,92],[1,402,99],[2,362,69],[0,394,96],[1,387,91],[2,360,61],[0,399,99],[1,409,102],[2,356,71],[0,405,101],[1,413,104],[2,365,72],[0,401,100],[1,409,103],[2,367,70]]
const stock=require('./settled.json')
const N=48
const dist=(p,q)=>hypot(p.x-q.x,p.y-q.y,p.z-q.z)
function settle([kind,length,width],id){
 const [x0,y0,x1,y1,w,edge]=sources[kind],sourceLength=hypot(x1-x0,(y1-y0)/.8)
 const mesh=stock[id].map(([x,y,z])=>({x,y,z})),pts=mesh.filter((p,i)=>i%11===5)
 let arc=0;pts.forEach((p,i)=>p.dist=arc+=i?dist(p,pts[i-1]):0)
 const record={crop:['zucchini','yellow squash','carrot'][kind],source:Math.floor(sourceLength),arc:+arc.toFixed(3),target:length,span:+dist(pts[0],pts[N]).toFixed(2),width,tip:+dist(mesh[N*11],mesh[N*11+10]).toFixed(1),clearance:+(Math.min(...mesh.map(p=>p.z))-1.8).toFixed(3),peak:Math.round(Math.max(...mesh.map(p=>p.z)))}
 return {pts,mesh,record,id,kind}
}
module.exports={sources,cuts,settle,N}
