// Static, measured ribbon pile. Draw material coordinates on a depth-buffered mesh.
// A continuous skin follows both edges. The depth test resolves folds within a slice.
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('node:assert/strict')
const {cuts,settle,sources,N}=require('./pile.cjs')
const W=1536,H=1024,S=2,W2=760*S,H2=705*S,X=518,Y=315
const {hypot,sin,cos,abs,max,min}=Math
let texture,seed=55
const rand=()=>((seed=seed*16807%2147483647)/2147483647-.5)
function triangle(a,b,c,paint){
 const ax=b.x-a.x,ay=b.y-a.y,bx=c.x-a.x,by=c.y-a.y,D=ax*by-ay*bx
 if(abs(D)<1e-6)return
 for(let y=Math.ceil(min(a.y,b.y,c.y));y<=max(a.y,b.y,c.y);y++){
  for(let x=Math.ceil(min(a.x,b.x,c.x));x<=max(a.x,b.x,c.x);x++){
   let i=((x-a.x)*by-(y-a.y)*bx)/D,j=((y-a.y)*ax-(x-a.x)*ay)/D
   if(i>=-1e-6&&j>=-1e-6&&i+j<=1.000001){
    assert(x>=0&&y>=0&&x<W2&&y<H2)
    const f=k=>a[k]+i*(b[k]-a[k])+j*(c[k]-a[k])
    paint(x+y*W2,f)
   }
  }
 }
}
const front=new Float32Array(W2*H2).fill(-1)
function render({pts,mesh,record,kind,id},ctx,owners){
 const [x0,y0,x1,y1,w,edge]=sources[kind],arc=pts[N].dist
 assert(abs(arc-record.target)<.05&&arc<record.source&&record.width<=w&&record.width<167)
 const layer=createCanvas(W2,H2),l=layer.getContext('2d'),m=l.createImageData(W2,H2),depth=new Float32Array(W2*H2).fill(-1)
 function vertex(i,t){
  const j=Math.round((t+1)*5),q=(k,l)=>mesh[max(0,min(k,N))*11+max(0,min(l,10))]
  let {x,y,z}=q(i,j)
  x-=78 // Move the whole pile closer to the slicer on the unobstructed board.
  const A=q(i-1,j),B=q(i+1,j),C=q(i,j-1),D=q(i,j+1)
  const dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z
  const nx=dy*(D.z-C.z)-dz*(D.y-C.y),ny=dz*(D.x-C.x)-dx*(D.z-C.z),nz=dx*(D.y-C.y)-dy*(D.x-C.x)
  const L=hypot(nx,ny,nz),facing=(.6*ny+.8*nz)/L
  let light=(-.32*nx-.25*ny+.72*nz)/L
  if(facing<0)light=-light*.74
  return {x:(x-X)*S,y:(.8*y-.6*z-Y)*S,z,t,u:pts[i].dist/arc,light,facing}
 }
 let count=0
 function paint(idx,f){
  const z=f('z')
  if(z<=depth[idx])return
  if(depth[idx]<0)count++
  depth[idx]=z
  const u=f('u'),t=f('t'),v=abs(t),L=f('light'),face=f('facing')
  const tx=x0+(x1-x0)*u+t*(kind===2?8*(1-.6*u):16),ty=y0+(y1-y0)*u+t*(kind===2?24*(1-.6*u):31)
  let ix=(Math.round(ty)*W+Math.round(tx))*4
  const rim=kind!==2&&v>.941+.009*sin(39*u+id)
  let light=.67+.39*L+.005*sin(93*t+3*sin(8*u))+.012*cos(18*t+sin(12*u))+.052*rand()
  light=max(.39,light)+.13*max(0,1-abs(face-.48)*6)**2
  const base=[[228,222,135],[255,219,94],[255,134,22]][kind]
  for(let k=0;k<3;k++){
   let val=texture[ix+k]*.65+base[k]*.35
   if(rim)val=edge[k]*(1.04+rand()*.15)
   else if(kind!==2&&v>.82)val+=(edge[k]-val)*(v-.82)*1.35
   m.data[idx*4+k]=val*light+(k===0?14:9)*max(0,L)**4
  }
  m.data[idx*4+3]=255
 }
 let last
 for(let i=0;i<=N;i++){
  const next=Array.from({length:11},(_,k)=>vertex(i,k/5-1))
  if(i)for(let j=1;j<next.length;j++){
   triangle(last[j-1],last[j],next[j],paint);triangle(last[j-1],next[j-1],next[j],paint)
  }
  last=next
 }
 for(let i=W2*H2-1;i>=0;i--){
  if(depth[i]<0)continue
  if(front[i]>depth[i]){m.data[4*i+3]=0;continue}
  front[i]=depth[i];owners[i]=id+1
  for(let j=1;j<=4;j++){
   let q=i+j*W2
   if(front[q]>depth[i]||depth[q]>0)continue
   for(let k=0;k<3;k++)m.data[4*q+k]=m.data[4*i+k]*(.68-.032*j)
   m.data[4*q+3]=245
  }
 }
 record.projected=count
 l.putImageData(m,0,0)
 for(let [blur,dy,alpha] of [[29,24,.74],[11,9,.62],[0,0,0]]){
  ctx.shadowColor='rgba(27,9,2,'+alpha+')';ctx.shadowBlur=blur*S;ctx.shadowOffsetY=dy*S;ctx.shadowOffsetX=dy*.5*S;ctx.drawImage(layer,0,0)
 }
}
;(async()=>{
 const im=await loadImage('worktop.png')
 let out=createCanvas(W,H),g=out.getContext('2d');g.drawImage(im,0,0);texture=g.getImageData(0,0,W,H).data
 const table=createCanvas(W2,H2),ctx=table.getContext('2d'),owners=new Uint8Array(W2*H2)
 ctx.drawImage(im,-X*S,-Y*S,W*S,H*S)
 const pile=cuts.map(settle)
 pile.forEach(p=>{
   render(p,ctx,owners)
   if(process.env.RIBBON_STEPS)fs.writeFileSync(process.env.RIBBON_STEPS+"/"+p.id+".png",table.toBuffer("image/png"))
 })
 if(!process.env.UNLIT)await require('./material.cjs')(ctx,owners,W2,H2,S,pile)
 if(!process.env.UNLIT)await require("./finish.cjs")(ctx,owners,W2,H2,S)
 const counts=new Int32Array(pile.length+1)
 for(let v of owners)counts[v]++
 const records=pile.map(({record,id})=>({...record,visible:+(counts[id+1]/record.projected).toFixed(3)}))
 g.imageSmoothingQuality='high';g.drawImage(table,X,Y,W2/S,H2/S)
 fs.writeFileSync('../../masters/slicer.png',out.toBuffer('image/png'))
 fs.writeFileSync('../../qa/Ribbon-geometry.json',JSON.stringify({units:'board units, corrected for perspective',records},null,2))
 console.table(records)
})()
