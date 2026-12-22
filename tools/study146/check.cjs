// Broad phase bounds, followed by segment vs triangle tests on each surviving
// pair of non-neighboring faces. Tests actual final mesh, including self-folds.
const assert=require('node:assert/strict')
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
function hit(a,b,[o,p,q]){
 const d=sub(b,a),x=sub(p,o),y=sub(q,o),n=cross(d,y),det=dot(n,x)
 if(Math.abs(det)<1e-8)return false
 const t=sub(a,o),u=dot(t,n)/det
 if(u<0||u>1)return false
 const z=cross(t,x),v=dot(d,z)/det,w=dot(y,z)/det
 return v>=0&&u+v<=1&&w>1e-7&&w<.9999999
}
const tris=[]
const meshes=require('./settled.json')
for(let [id,m] of meshes.entries()){
 assert.equal(m.length,539)
 let contact=Infinity
 for(let a of m){
  assert(a.every(Number.isFinite)&&a[2]>=1.8)
  contact=Math.min(contact,a[2]-1.8)
  for(let j=0;j<id;j++)for(let b of meshes[j])if(a[2]>=b[2])contact=Math.min(contact,Math.abs(Math.hypot(...sub(a,b))-8.9))
 }
 assert(contact<.001)
 for(let i=0;i<528;i++)if(i%11<10){
  for(let vs of [[m[i],m[i+1],m[i+12]],[m[i],m[i+12],m[i+11]]]){
   const [x,y,z]=[0,1,2].map(j=>vs.map(v=>v[j]))
   tris.push({vs,id,i,x:Math.min(...x),X:Math.max(...x),y:Math.min(...y),Y:Math.max(...y),z:Math.min(...z),Z:Math.max(...z)})
  }
 }
}
tris.sort((a,b)=>a.x-b.x)
let num=0
for(let i=0;i<tris.length;i++){
 const a=tris[i]
 for(let k=i+1;k<tris.length&&tris[k].x<=a.X;k++){
  const b=tris[k]
  if(b.z>a.Z||b.Z<a.z||b.y>a.Y||b.Y<a.y||a.vs.some(v=>b.vs.includes(v)))continue
  for(let j=0;j<3;j++)if(hit(a.vs[j],a.vs[(j+1)%3],b.vs)||hit(b.vs[j],b.vs[(j+1)%3],a.vs)){if(num<8)console.log(a.id,a.i,b.id,b.i);num++;break}
 }
}
assert.equal(num,0)
console.log(tris.length+' triangles, no detected crossings in the settled pile. All six meshes touch a support.')
