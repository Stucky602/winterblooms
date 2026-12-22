// Tie the pre-rendered pieces to their source and serving angles in the normal Node test.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path')
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f))
const spec=JSON.parse(read('tools/kitchen/cuts.json'))
for(const [file,digest] of Object.entries(spec.art)){
 assert.equal(crypto.createHash('sha256').update(read(file)).digest('hex'),digest,file+' changed. Check the rim and re-render the portions before approving new art.')
}
assert.deepEqual(spec.pieces.map(p=>[p.where,p.end-p.start]),[['Board',270],['Steve',45],['Shari',45]])
for(let i=0;i<36000;i++){
 const a=i/100
 assert.equal(spec.pieces.filter(({start,end})=>start+(a-start+720)%360<end).length,1)
}
const {records}=JSON.parse(read('qa/Ribbon-geometry.json'))
for(const name of ['zucchini','yellow squash','carrot'])assert.equal(records.filter(p=>p.crop===name).length,5)
for(const p of records){
 assert(p.span<=p.arc&&p.arc<p.source&&p.width<167&&p.clearance>=0)
 if(p.crop==='carrot')assert(p.tip<p.width*.5)
}
console.log('36,000/36,000 tart angles accounted for once. 270° on the board and 45° per plate. Fifteen ribbons within the source and blade limits.')
// Integrate the actual irregular cuts as well as checking the nominal angles.
const {boundary,profiles}=require('./kitchen/knife.cjs')
const radial=8192,areas=[0,0,0]
for(let i=0;i<radial;i++){
 const t=(i+.5)/radial
 const ranges=spec.pieces.map(({start,end})=>[boundary(start,t),boundary(end,t)])
 for(let j=0;j<3;j++){
  const [a,b]=ranges[j],next=ranges[(j+1)%3][0]
  assert(b>a&&Math.abs(b-next-(j===0?360:0))<1e-8)
  areas[j]+=(b-a)*2*t/radial
 }
}
for(let i=0;i<3;i++)assert(Math.abs(areas[i]-[270,45,45][i])<1e-6)
for(const [b,[edges,...segments]] of Object.entries(profiles)){
 assert(edges.length===segments.length+1&&edges[0]===0&&edges.at(-1)>=900)
 segments.forEach(([j,lo,hi],i)=>assert(i===j&&lo<hi&&edges[i]<edges[i+1]))
}
const {settle,cuts}=require('./ribbons/pile.cjs')
assert.equal(cuts.length,15)
assert.equal(records.length,15)
const original=[[387,92],[402,99],[362,69],[394,96],[387,91],[360,61],[399,99],[409,102],[356,71],[405,101],[413,104],[365,72],[401,100],[409,103],[367,70]]
cuts.map(settle).forEach(({pts,record},i)=>{
 const [length,width]=original[i]
 for(const k of Object.keys(record))assert.equal(record[k],records[i][k])
 assert(Math.abs(pts.at(-1).dist-length)<.05&&width===record.width)
 assert(pts.every(p=>p.z>=1.8))
 // An earlier ribbon may be almost buried by later drops. Check the whole
 // silhouette too, so the extra slices visibly increase the pile.
 assert(records[i].visible>0&&records[i].visible<=1)
 assert(records[i].crop===['zucchini','yellow squash','carrot'][i%3])
 const {mesh}=settle(cuts[i],i)
 for(const v of mesh){
  const py=v.y*.8-v.z*.6
  const px=v.x-78
  assert(px>632&&px<1220&&py>455&&py<990)
 }
})
assert(records.filter(p=>p.visible>.15).length>=14)
assert(records.filter(p=>p.span<.6*p.arc).length>=12)
assert(records.reduce((s,p)=>s+p.visible*p.projected,0)>430000)
require('./ribbons/check.cjs')
console.log('8,192 radial checks. Both shared edges match the board and portions remain 75%, 12.5%, 12.5%. All fifteen strips retain their lengths and contact their support.')
const solve=require('./kitchen/pressure.cjs')
for (const a of [45,90,135]){
 const {grid,rows,depth}=solve(a)
 const max=rows.map((v,k)=>Math.max(...grid.map(z=>z[k]-v)))
 assert(max[2]>.09&&max[2]>max[3]&&max[3]>.03&&max[3]>max[4]&&max[5]===0)
 for(const [i,z] of grid.entries()) for(let k=1;k<z.length;k++){
  assert(z[k]-z[k-1]>.044)
  assert(Math.abs(depth(i/(grid.length-1),z[k])-rows[k])<.00001)
 }
}
console.log('Three knife strokes transferred pressure from vegetable to cheese to tomato, with ordered layers and a fixed pastry base.')
