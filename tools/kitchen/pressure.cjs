// A cross section is a row of coupled columns. Displacements are fractions
// of pastry height, positive down. The base is pinned. Stronger springs in
// the pastry, much softer in the two fillings. Partial plastic set after
// the blade passes. These are art controls, not measured material constants.
const {profiles,wave,norm}=require('./knife.cjs')
const M=240,cache=new Map()
function solve(b){
 b=norm(b)
 if(cache.has(b))return cache.get(b)
 const rows=[0,.29,.57,.72,.855,1],stiff=[3.6,3.0,1.02,1.43,12]
 const edges=profiles[b][0],cols=Array.from({length:M+1},(_,i)=>{
   const t=i/M
   let k=0
   while(k<edges.length-1&&edges[k+1]<t*1000)k++
   const weight=(.53+.22*Math.sin(k*4.2+b)+.14*wave(t,b)+.14*Math.cos(t*43-b))
   return {load:Math.max(.1,weight)*(t>.918?.24:1),z:rows.slice(),v:rows.map(()=>0)}
 })
 for(let step=0;step<104;step++){
  let blade=step<76?Math.min(1,step/25):0
  for(let i=0;i<=M;i++){
   const {load,z,v}=cols[i]
   for(let j=0;j<5;j++){
    const disp=z[j]-rows[j],below=z[j+1]-rows[j+1],above=j?z[j-1]-rows[j-1]:disp
    const shear=cols[Math.max(i-1,0)].z[j]+cols[Math.min(i+1,M)].z[j]-2*z[j]
    const drag=blade*load*[.056,.045,.067,.034,0][j]
    const f=(above-disp)*(stiff[j-1]||0)+(below-disp)*stiff[j]+shear*.46+drag
    v[j]=.69*v[j]+.036*f
   }
  }
  for(let {z,v} of cols)for(let j=4;j>=0;j--){
    z[j]=Math.min(z[j+1]-.045,z[j]+v[j])
    if(step===75)z[j]=rows[j]+.86*(z[j]-rows[j])
  }
  if(step===75)for(let c of cols)c.set=c.z.slice()
 }
 const grid=cols.map(c=>c.z.map((z,j)=>z*.22+c.set[j]*.78))
 const pick=(t,j)=>{
   const u=Math.max(0,Math.min(M-1e-6,t*M)),k=Math.floor(u)
   return grid[k][j]+(grid[k+1][j]-grid[k][j])*(u-k)
 }
 function depth(t,q){
   let j=0
   while(j<4&&pick(t,j+1)<q)j++
   return rows[j]+(q-pick(t,j))*(rows[j+1]-rows[j])/(pick(t,j+1)-pick(t,j))
 }
 let result={pick,depth,grid,rows};cache.set(b,result);return result
}
module.exports=solve
